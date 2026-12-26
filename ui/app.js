// @__NO_SIDE_EFFECTS__
function ol(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Me = {}, tn = [], St = () => {
}, ki = () => !1, hs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), vs = (e) => e.startsWith("onUpdate:"), Ie = Object.assign, rl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Jo = Object.prototype.hasOwnProperty, be = (e, t) => Jo.call(e, t), ie = Array.isArray, Kt = (e) => hn(e) === "[object Map]", Ft = (e) => hn(e) === "[object Set]", Cl = (e) => hn(e) === "[object Date]", fe = (e) => typeof e == "function", Ee = (e) => typeof e == "string", Mt = (e) => typeof e == "symbol", we = (e) => e !== null && typeof e == "object", wi = (e) => (we(e) || fe(e)) && fe(e.then) && fe(e.catch), xi = Object.prototype.toString, hn = (e) => xi.call(e), Yo = (e) => hn(e).slice(8, -1), Ci = (e) => hn(e) === "[object Object]", al = (e) => Ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, xn = /* @__PURE__ */ ol(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Xo = 1e4, ms = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Xo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Zo = /-\w/g, et = /* @__PURE__ */ ms((e) => e.replace(Zo, (t) => t.slice(1).toUpperCase())), Qo = /\B([A-Z])/g, zt = /* @__PURE__ */ ms(
  (e) => e.replace(Qo, "-$1").toLowerCase()
), gs = /* @__PURE__ */ ms((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ts = /* @__PURE__ */ ms((e) => e ? `on${gs(e)}` : ""), wt = (e, t) => !Object.is(e, t), Qn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Si = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Hn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, er = (e) => {
  const t = Ee(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Sl;
const ys = () => Sl || (Sl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function $t(e) {
  if (ie(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = Ee(s) ? lr(s) : $t(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (Ee(e) || we(e))
    return e;
}
const tr = /;(?![^(]*\))/g, nr = /:([^]+)/, sr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function lr(e) {
  const t = {};
  return e.replace(sr, (n) => n.startsWith("/*") ? "" : n).split(tr).forEach((n) => {
    if (n) {
      const s = n.split(nr);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function ze(e) {
  let t = "";
  if (Ee(e))
    t = e;
  else if (ie(e))
    for (let n = 0; n < e.length; n++) {
      const s = ze(e[n]);
      s && (t += s + " ");
    }
  else if (we(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const ir = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", or = /* @__PURE__ */ ol(ir);
function $i(e) {
  return !!e || e === "";
}
function rr(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = Nt(e[l], t[l], n);
  return s;
}
function $l(e, t, n) {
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
function ar(e, t, n) {
  let s = Kt(e), l = Kt(t);
  if (s || l || (s = Ft(e), l = Ft(t), s || l))
    return s && l ? $l(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const a = be(e, r), m = be(t, r);
    if (a && !m || !a && m || !Nt(e[r], t[r], n))
      return !1;
  }
  return Tl(e) === Tl(t);
}
function Ml(e, t, n, s) {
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
  let s = Cl(e), l = Cl(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = Mt(e), l = Mt(t), s || l ? e === t : (s = ie(e), l = ie(t), s || l ? s && l ? Ml(e, t, n, rr) : !1 : (s = we(e), l = we(t), s || l ? !s || !l ? !1 : Ml(e, t, n, ar) : String(e) === String(t))));
}
function ul(e, t) {
  return e.findIndex((n) => Nt(n, t));
}
function Tl(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? hn(e) : String(e);
}
const Mi = (e) => !!(e && e.__v_isRef === !0), N = (e) => Ee(e) ? e : e == null ? "" : ie(e) || we(e) && (e.toString === xi || !fe(e.toString)) ? Mi(e) ? N(e.value) : JSON.stringify(e, Ti, 2) : String(e), Ti = (e, t) => Mi(t) ? Ti(e, t.value) : Kt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[As(s, i) + " =>"] = l, n),
    {}
  )
} : Ft(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => As(n))
} : Mt(t) ? As(t) : we(t) && !ie(t) && !Ci(t) ? String(t) : t, As = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Mt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let je;
class Ai {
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
function ur(e, t = !1) {
  je && (je.active ? je.cleanups.push(e) : e());
}
let Ae;
const Es = /* @__PURE__ */ new WeakSet();
class Li {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, je && (je.active ? je.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Es.has(this) && (Es.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Oi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Al(this), Ri(this);
    const t = Ae, n = vt;
    Ae = this, vt = !0;
    try {
      return this.fn();
    } finally {
      Ii(this), Ae = t, vt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        dl(t);
      this.deps = this.depsTail = void 0, Al(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Es.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    qs(this) && this.run();
  }
  get dirty() {
    return qs(this);
  }
}
let Pi = 0, Cn, Sn;
function Oi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Sn, Sn = e;
    return;
  }
  e.next = Cn, Cn = e;
}
function cl() {
  Pi++;
}
function fl() {
  if (--Pi > 0)
    return;
  if (Sn) {
    let t = Sn;
    for (Sn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Cn; ) {
    let t = Cn;
    for (Cn = void 0; t; ) {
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
function Ri(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ii(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), dl(s), cr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function qs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Di(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Di(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ln) || (e.globalVersion = Ln, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !qs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ae, s = vt;
  Ae = e, vt = !0;
  try {
    Ri(e);
    const l = e.fn(e._value);
    (t.version === 0 || wt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ae = n, vt = s, Ii(e), e.flags &= -3;
  }
}
function dl(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      dl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function cr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let vt = !0;
const ji = [];
function Tt() {
  ji.push(vt), vt = !1;
}
function At() {
  const e = ji.pop();
  vt = e === void 0 ? !0 : e;
}
function Al(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ae;
    Ae = void 0;
    try {
      t();
    } finally {
      Ae = n;
    }
  }
}
let Ln = 0;
class fr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class pl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ae || !vt || Ae === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ae)
      n = this.activeLink = new fr(Ae, this), Ae.deps ? (n.prevDep = Ae.depsTail, Ae.depsTail.nextDep = n, Ae.depsTail = n) : Ae.deps = Ae.depsTail = n, Fi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Ae.depsTail, n.nextDep = void 0, Ae.depsTail.nextDep = n, Ae.depsTail = n, Ae.deps === n && (Ae.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ln++, this.notify(t);
  }
  notify(t) {
    cl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      fl();
    }
  }
}
function Fi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Fi(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const zs = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ Symbol(
  ""
), Gs = /* @__PURE__ */ Symbol(
  ""
), dn = /* @__PURE__ */ Symbol(
  ""
);
function Ue(e, t, n) {
  if (vt && Ae) {
    let s = zs.get(e);
    s || zs.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new pl()), l.map = s, l.key = n), l.track();
  }
}
function Rt(e, t, n, s, l, i) {
  const o = zs.get(e);
  if (!o) {
    Ln++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (cl(), t === "clear")
    o.forEach(r);
  else {
    const a = ie(e), m = a && al(n);
    if (a && n === "length") {
      const h = Number(s);
      o.forEach((g, w) => {
        (w === "length" || w === dn || !Mt(w) && w >= h) && r(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), m && r(o.get(dn)), t) {
        case "add":
          a ? m && r(o.get("length")) : (r(o.get(nn)), Kt(e) && r(o.get(Gs)));
          break;
        case "delete":
          a || (r(o.get(nn)), Kt(e) && r(o.get(Gs)));
          break;
        case "set":
          Kt(e) && r(o.get(nn));
          break;
      }
  }
  fl();
}
function an(e) {
  const t = /* @__PURE__ */ ye(e);
  return t === e || (Ue(t, "iterate", dn), /* @__PURE__ */ rt(e)) ? t : /* @__PURE__ */ mt(e) ? /* @__PURE__ */ It(e) ? t.map((n) => Wt(at(n))) : t.map(Wt) : t.map(at);
}
function bs(e) {
  return Ue(e = /* @__PURE__ */ ye(e), "iterate", dn), e;
}
const dr = (e) => Wt(at(e));
function Ot(e) {
  return /* @__PURE__ */ mt(e) ? /* @__PURE__ */ It(e) ? dr : Wt : at;
}
const pr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ls(this, Symbol.iterator, Ot(this));
  },
  concat(...e) {
    return an(this).concat(
      ...e.map((t) => ie(t) ? an(t) : t)
    );
  },
  entries() {
    const e = Ot(this);
    return Ls(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Et(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Et(
      this,
      "filter",
      e,
      t,
      (n) => n.map(Ot(this)),
      arguments
    );
  },
  find(e, t) {
    return Et(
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
    return Et(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Et(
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
    return Et(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Et(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Ps(this, "includes", e);
  },
  indexOf(...e) {
    return Ps(this, "indexOf", e);
  },
  join(e) {
    return an(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ps(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Et(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return mn(this, "pop");
  },
  push(...e) {
    return mn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ll(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ll(this, "reduceRight", e, t);
  },
  shift() {
    return mn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Et(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return mn(this, "splice", e);
  },
  toReversed() {
    return an(this).toReversed();
  },
  toSorted(e) {
    return an(this).toSorted(e);
  },
  toSpliced(...e) {
    return an(this).toSpliced(...e);
  },
  unshift(...e) {
    return mn(this, "unshift", e);
  },
  values() {
    return Ls(this, "values", Ot(this));
  }
};
function Ls(e, t, n) {
  const s = bs(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ rt(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => El(i.next(), n), l !== Ni[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => El(i._next(), n);
  }
  return i;
}
function El(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Ni = Array.prototype;
function Et(e, t, n, s, l, i) {
  const o = bs(e), r = o !== e && !/* @__PURE__ */ rt(e), a = o[t];
  if (a !== Ni[t]) {
    const g = a.apply(e, i);
    return r ? at(g) : g;
  }
  let m = n;
  if (o !== e)
    if (r) {
      const g = Ot(e);
      m = function(w, F) {
        return n.call(this, g(w), F, e);
      };
    } else n.length > 2 && (m = function(g, w) {
      return n.call(this, g, w, e);
    });
  const h = a.call(o, m, s);
  return r && l ? l(h) : h;
}
function Ll(e, t, n, s) {
  const l = bs(e), i = l !== e && !/* @__PURE__ */ rt(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const m = Ot(e);
      r = s.length === 0, o = function(h, g, w) {
        return r && (r = !1, h = m(h)), n.call(this, h, m(g), w, e);
      };
    } else n.length > 3 && (o = function(m, h, g) {
      return n.call(this, m, h, g, e);
    });
  const a = l[t](o, ...s);
  return r ? Ot(e)(a) : a;
}
function Ps(e, t, n) {
  const s = /* @__PURE__ */ ye(e);
  Ue(s, "iterate", dn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ ml(n[0]) ? (n[0] = /* @__PURE__ */ ye(n[0]), s[t](...n)) : l;
}
function mn(e, t, n = []) {
  Tt(), cl();
  const s = (/* @__PURE__ */ ye(e))[t].apply(e, n);
  return fl(), At(), s;
}
const hr = /* @__PURE__ */ ol("__proto__,__v_isRef,__isVue"), Vi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Mt)
);
function vr(e) {
  Mt(e) || (e = String(e));
  const t = /* @__PURE__ */ ye(this);
  return Ue(t, "has", e), t.hasOwnProperty(e);
}
class Hi {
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
      return s === (l ? i ? Sr : Wi : i ? Ki : Ui).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ie(t);
    if (!l) {
      let a;
      if (o && (a = pr[n]))
        return a;
      if (n === "hasOwnProperty")
        return vr;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ve(t) ? t : s
    );
    if ((Mt(n) ? Vi.has(n) : hr(n)) || (l || Ue(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Ve(r)) {
      const a = o && al(n) ? r : r.value;
      return l && we(a) ? /* @__PURE__ */ Ys(a) : a;
    }
    return we(r) ? l ? /* @__PURE__ */ Ys(r) : /* @__PURE__ */ _s(r) : r;
  }
}
class Bi extends Hi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = ie(t) && al(n);
    if (!this._isShallow) {
      const m = /* @__PURE__ */ mt(i);
      if (!/* @__PURE__ */ rt(s) && !/* @__PURE__ */ mt(s) && (i = /* @__PURE__ */ ye(i), s = /* @__PURE__ */ ye(s)), !o && /* @__PURE__ */ Ve(i) && !/* @__PURE__ */ Ve(s))
        return m || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : be(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ve(t) ? t : l
    );
    return t === /* @__PURE__ */ ye(l) && a && (r ? wt(s, i) && Rt(t, "set", n, s) : Rt(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = be(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && Rt(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Mt(n) || !Vi.has(n)) && Ue(t, "has", n), s;
  }
  ownKeys(t) {
    return Ue(
      t,
      "iterate",
      ie(t) ? "length" : nn
    ), Reflect.ownKeys(t);
  }
}
class mr extends Hi {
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
const gr = /* @__PURE__ */ new Bi(), yr = /* @__PURE__ */ new mr(), br = /* @__PURE__ */ new Bi(!0);
const Js = (e) => e, Wn = (e) => Reflect.getPrototypeOf(e);
function _r(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ ye(l), o = Kt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, m = l[e](...s), h = n ? Js : t ? Wt : at;
    return !t && Ue(
      i,
      "iterate",
      a ? Gs : nn
    ), Ie(
      // inheriting all iterator properties
      Object.create(m),
      {
        // iterator protocol
        next() {
          const { value: g, done: w } = m.next();
          return w ? { value: g, done: w } : {
            value: r ? [h(g[0]), h(g[1])] : h(g),
            done: w
          };
        }
      }
    );
  };
}
function qn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function kr(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ ye(i), r = /* @__PURE__ */ ye(l);
      e || (wt(l, r) && Ue(o, "get", l), Ue(o, "get", r));
      const { has: a } = Wn(o), m = t ? Js : e ? Wt : at;
      if (a.call(o, l))
        return m(i.get(l));
      if (a.call(o, r))
        return m(i.get(r));
      i !== o && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Ue(/* @__PURE__ */ ye(l), "iterate", nn), l.size;
    },
    has(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ ye(i), r = /* @__PURE__ */ ye(l);
      return e || (wt(l, r) && Ue(o, "has", l), Ue(o, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ ye(r), m = t ? Js : e ? Wt : at;
      return !e && Ue(a, "iterate", nn), r.forEach((h, g) => l.call(i, m(h), m(g), o));
    }
  };
  return Ie(
    n,
    e ? {
      add: qn("add"),
      set: qn("set"),
      delete: qn("delete"),
      clear: qn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ ye(this), o = Wn(i), r = /* @__PURE__ */ ye(l), a = !t && !/* @__PURE__ */ rt(l) && !/* @__PURE__ */ mt(l) ? r : l;
        return o.has.call(i, a) || wt(l, a) && o.has.call(i, l) || wt(r, a) && o.has.call(i, r) || (i.add(a), Rt(i, "add", a, a)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ rt(i) && !/* @__PURE__ */ mt(i) && (i = /* @__PURE__ */ ye(i));
        const o = /* @__PURE__ */ ye(this), { has: r, get: a } = Wn(o);
        let m = r.call(o, l);
        m || (l = /* @__PURE__ */ ye(l), m = r.call(o, l));
        const h = a.call(o, l);
        return o.set(l, i), m ? wt(i, h) && Rt(o, "set", l, i) : Rt(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ ye(this), { has: o, get: r } = Wn(i);
        let a = o.call(i, l);
        a || (l = /* @__PURE__ */ ye(l), a = o.call(i, l)), r && r.call(i, l);
        const m = i.delete(l);
        return a && Rt(i, "delete", l, void 0), m;
      },
      clear() {
        const l = /* @__PURE__ */ ye(this), i = l.size !== 0, o = l.clear();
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
    n[l] = _r(l, e, t);
  }), n;
}
function hl(e, t) {
  const n = kr(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    be(n, l) && l in s ? n : s,
    l,
    i
  );
}
const wr = {
  get: /* @__PURE__ */ hl(!1, !1)
}, xr = {
  get: /* @__PURE__ */ hl(!1, !0)
}, Cr = {
  get: /* @__PURE__ */ hl(!0, !1)
};
const Ui = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap();
function $r(e) {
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
function _s(e) {
  return /* @__PURE__ */ mt(e) ? e : vl(
    e,
    !1,
    gr,
    wr,
    Ui
  );
}
// @__NO_SIDE_EFFECTS__
function Mr(e) {
  return vl(
    e,
    !1,
    br,
    xr,
    Ki
  );
}
// @__NO_SIDE_EFFECTS__
function Ys(e) {
  return vl(
    e,
    !0,
    yr,
    Cr,
    Wi
  );
}
function vl(e, t, n, s, l) {
  if (!we(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const o = $r(Yo(e));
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
  return /* @__PURE__ */ mt(e) ? /* @__PURE__ */ It(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function mt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ml(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ye(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ye(t) : e;
}
function Tr(e) {
  return !be(e, "__v_skip") && Object.isExtensible(e) && Si(e, "__v_skip", !0), e;
}
const at = (e) => we(e) ? /* @__PURE__ */ _s(e) : e, Wt = (e) => we(e) ? /* @__PURE__ */ Ys(e) : e;
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function q(e) {
  return qi(e, !1);
}
// @__NO_SIDE_EFFECTS__
function un(e) {
  return qi(e, !0);
}
function qi(e, t) {
  return /* @__PURE__ */ Ve(e) ? e : new Ar(e, t);
}
class Ar {
  constructor(t, n) {
    this.dep = new pl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ye(t), this._value = n ? t : at(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ rt(t) || /* @__PURE__ */ mt(t);
    t = s ? t : /* @__PURE__ */ ye(t), wt(t, n) && (this._rawValue = t, this._value = s ? t : at(t), this.dep.trigger());
  }
}
function ee(e) {
  return /* @__PURE__ */ Ve(e) ? e.value : e;
}
const Er = {
  get: (e, t, n) => t === "__v_raw" ? e : ee(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Ve(l) && !/* @__PURE__ */ Ve(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function zi(e) {
  return /* @__PURE__ */ It(e) ? e : new Proxy(e, Er);
}
class Lr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new pl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ln - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ae !== this)
      return Oi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Di(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Pr(e, t, n = !1) {
  let s, l;
  return fe(e) ? s = e : (s = e.get, l = e.set), new Lr(s, l, n);
}
const zn = {}, ns = /* @__PURE__ */ new WeakMap();
let Qt;
function Or(e, t = !1, n = Qt) {
  if (n) {
    let s = ns.get(n);
    s || ns.set(n, s = []), s.push(e);
  }
}
function Rr(e, t, n = Me) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: a, onStop: m } = n, h = (D) => l ? D : /* @__PURE__ */ rt(D) || l === !1 || l === 0 ? yt(D, 1) : yt(D);
  let g, w, F, O, j = !1, R = !1;
  if (/* @__PURE__ */ Ve(e) ? (w = () => e.value, j = /* @__PURE__ */ rt(e)) : /* @__PURE__ */ It(e) ? (w = () => h(e), j = !0) : ie(e) ? (R = !0, j = e.some((D) => /* @__PURE__ */ It(D) || /* @__PURE__ */ rt(D)), w = () => e.map((D) => {
    if (/* @__PURE__ */ Ve(D))
      return D.value;
    if (/* @__PURE__ */ It(D))
      return h(D);
    if (fe(D))
      return a ? a(D, 2) : D();
  })) : fe(e) ? t ? w = a ? () => a(e, 2) : e : w = () => {
    if (F) {
      Tt();
      try {
        F();
      } finally {
        At();
      }
    }
    const D = Qt;
    Qt = g;
    try {
      return a ? a(e, 3, [O]) : e(O);
    } finally {
      Qt = D;
    }
  } : w = St, t && l) {
    const D = w, Y = l === !0 ? 1 / 0 : l;
    w = () => yt(D(), R ? Y + 1 : Y);
  }
  const G = Ei(), P = () => {
    g.stop(), G && G.active && rl(G.effects, g);
  };
  let X = !1;
  if (i && t) {
    const D = t;
    t = (...Y) => {
      X = !0;
      try {
        return D(...Y);
      } finally {
        P();
      }
    };
  }
  let S = R ? new Array(e.length).fill(zn) : zn;
  const U = (D) => {
    if (!(X || !(g.flags & 1) || !g.dirty && !D))
      if (t) {
        const Y = g.run();
        if (D || l || j || (R ? Y.some((z, H) => wt(z, S[H])) : wt(Y, S))) {
          const z = Qt;
          Tt();
          try {
            F && F(), Qt = g;
            const H = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              S === zn ? void 0 : R && S[0] === zn ? [] : S,
              O
            ];
            S = Y, a ? a(t, 3, H) : (
              // @ts-expect-error
              t(...H)
            );
          } finally {
            Qt = z, At();
          }
        }
      } else
        g.run();
  };
  return r && r(U), g = new Li(w), g.scheduler = o ? () => o(U, !1) : U, O = (D) => Or(D, !1, g), F = g.onStop = () => {
    const D = ns.get(g);
    if (D) {
      if (a)
        a(D, 4);
      else
        for (const Y of D) Y();
      ns.delete(g);
    }
  }, m && (g.onStop = () => {
    F(), m();
  }), t ? s ? U(!0) : S = g.run() : o ? o(U.bind(null, !0), !0) : g.run(), P.pause = g.pause.bind(g), P.resume = g.resume.bind(g), P.stop = P, P;
}
function yt(e, t = 1 / 0, n) {
  if (t <= 0 || !we(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ve(e))
    yt(e.value, t, n);
  else if (ie(e))
    if (/* @__PURE__ */ It(e) && !/* @__PURE__ */ mt(e) && !/* @__PURE__ */ rt(e)) {
      const s = /* @__PURE__ */ ye(e);
      Ue(s, "iterate", dn);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        yt(/* @__PURE__ */ Ve(i) ? i : at(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        yt(e[s], t, n);
  else if (Ft(e) || Kt(e))
    e.forEach((s) => {
      yt(s, t, n);
    });
  else if (Ci(e)) {
    for (const l in e)
      yt(e[l], t, n);
    const s = /* @__PURE__ */ ye(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && yt(e[l], t, n);
  }
  return e;
}
function Bn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    ks(l, t, n);
  }
}
function dt(e, t, n, s) {
  if (fe(e)) {
    const l = Bn(e, t, n, s);
    return l && wi(l) && l.catch((i) => {
      ks(i, t, n, void 0, !0);
    }), l;
  }
  if (ie(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(dt(e[i], t, n, s));
    return l;
  }
}
function ks(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Me;
  if (t) {
    let a = t.parent;
    const m = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const g = a.ec;
      if (g && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || a.scope.active)) {
        for (let w = 0; w < g.length; w++)
          if (g[w](e, m, h) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      Tt(), Bn(o, null, 10, [
        e,
        m,
        h
      ]), At();
      return;
    }
  }
  Ir(e, n, i, s, r);
}
function Ir(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Qe = [];
let ht = -1;
const bt = [];
let Bt = null, cn = 0;
const Gi = /* @__PURE__ */ Promise.resolve();
let ss = null;
function Dt(e) {
  const t = ss || Gi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Dr(e) {
  let t = ht + 1, n = Qe.length;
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
    !(e.flags & 2) && t >= Pn(n) ? Qe.push(e) : Qe.splice(Dr(t), 0, e), e.flags |= 1, Ji();
  }
}
function Ji() {
  ss || (ss = Gi.then(Zi));
}
function jr(e) {
  if (!ie(e))
    Bt && e.id === -1 ? Bt.splice(cn + 1, 0, e) : e.flags & 1 || (bt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      bt.push(e[t]);
  Ji();
}
function Yi(e, t, n, s = ht + 1) {
  for (; s < Qe.length; s++) {
    const l = Qe[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Qe.splice(s, 1), s = e ? s - 1 : ht, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Xi(e, t, n = 0) {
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
    for (Bt = i, cn = 0; cn < Bt.length; cn++) {
      const o = Bt[cn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Bt = null, cn = 0;
  }
}
let Os = !1;
function Fr(e, t) {
  if (Os) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(bt);
  e(), Os = !0;
  try {
    Yi(void 0, t), Xi(void 0, n, t);
  } finally {
    Os = !1;
  }
}
const Pn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zi(e) {
  try {
    for (ht = 0; ht < Qe.length; ht++) {
      const t = Qe[ht];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Bn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ht < Qe.length; ht++) {
      const t = Qe[ht];
      t && (t.flags &= -2);
    }
    ht = -1, Qe.length = 0, Xi(), ss = null, (Qe.length || bt.length) && Zi();
  }
}
let it = null, Qi = null;
function ls(e) {
  const t = it;
  return it = e, Qi = e && e.type.__scopeId || null, t;
}
function Xs(e, t = it, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && as(-1);
    const i = ls(t), o = on.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let a = on.length; a > o; a--) Mo();
      ls(i), s._d && as(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ze(e, t) {
  if (it === null)
    return e;
  const n = Ms(it), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], a = i[2], m = i[3] === void 0 ? Me : i[3];
    o && (fe(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && yt(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: m
    }));
  }
  return e;
}
function Gt(e, t, n, s) {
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
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Ie({}, a, { oldValue: void 0 }));
    let m = a.dir[s];
    m && (Tt(), dt(m, n, 8, [
      e.el,
      a,
      l,
      t
    ]), At());
  }
}
function Nr(e, t) {
  if (qe) {
    let n = qe.provides;
    const s = qe.parent && qe.parent.provides;
    s === n && (n = qe.provides = Object.create(s)), n[e] = t;
  }
}
function es(e, t, n = !1) {
  const s = Lo();
  if (s || fn) {
    let l = fn ? fn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && fe(t) ? t.call(s && s.proxy) : t;
  }
}
const Vr = /* @__PURE__ */ Symbol.for("v-scx"), Hr = () => es(Vr);
function sn(e, t, n) {
  return eo(e, t, n);
}
function eo(e, t, n = Me) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Ie({}, n), a = t && s || !t && i !== "post";
  let m;
  if (Fn) {
    if (i === "sync") {
      const O = Hr();
      m = O.__watcherHandles || (O.__watcherHandles = []);
    } else if (!a) {
      const O = () => {
      };
      return O.stop = St, O.resume = St, O.pause = St, O;
    }
  }
  let h = qe, g;
  if (h && Ei() !== h.scope)
    if (h.scope.active) {
      const O = h.scope.run(() => new Ai());
      O.run(
        () => ur(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              h = null, g && (g.i = null);
            })
          )
        )
      ), r.onStop = () => O.stop();
    } else
      h = null;
  r.call = (O, j, R) => dt(O, h, j, R);
  let w = !1;
  i === "post" ? r.scheduler = (O) => {
    O.i = h, Xe(O, h && h.suspense);
  } : i !== "sync" && (w = !0, r.scheduler = (O, j) => {
    j ? O() : ws(O);
  }), r.augmentJob = (O) => {
    g = O, t && (O.flags |= 4), w && (O.flags |= 2, h && (O.id = h.uid, O.i = h));
  };
  const F = Rr(e, t, r);
  return Fn && (m ? m.push(F) : a && F()), F;
}
function Br(e, t, n) {
  const s = this.proxy, l = Ee(e) ? e.includes(".") ? to(s, e) : () => s[e] : e.bind(s, s);
  let i;
  fe(t) ? i = t : (i = t.handler, n = t);
  const o = Un(this), r = eo(l, i.bind(s), n);
  return o(), r;
}
function to(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const Ur = /* @__PURE__ */ Symbol("_vte"), xs = (e) => e.__isTeleport, lt = /* @__PURE__ */ Symbol("_leaveCb"), gn = /* @__PURE__ */ Symbol("_enterCb");
function Kr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return gl(() => {
    e.isMounted = !0;
  }), yl(() => {
    e.isUnmounting = !0;
  }), e;
}
const ct = [Function, Array], no = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: ct,
  onEnter: ct,
  onAfterEnter: ct,
  onEnterCancelled: ct,
  // leave
  onBeforeLeave: ct,
  onLeave: ct,
  onAfterLeave: ct,
  onLeaveCancelled: ct,
  // appear
  onBeforeAppear: ct,
  onAppear: ct,
  onAfterAppear: ct,
  onAppearCancelled: ct
}, Wr = {
  name: "BaseTransition",
  props: no,
  setup(e, { slots: t }) {
    const n = Lo(), s = Kr();
    return () => {
      const l = t.default && io(t.default(), !0), i = l && l.length ? so(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? te() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ ye(e), { mode: r } = o;
      if (s.isLeaving)
        return Rs(i);
      const a = is(i);
      if (!a)
        return Rs(i);
      const m = Zs(
        a,
        o,
        s,
        n
      );
      a.type !== Ge && ln(a, m);
      let h = n.subTree && is(n.subTree);
      if (h && h.type !== Ge && !en(h, a) && On(n.subTree)) {
        let g = Zs(
          h,
          o,
          s,
          n
        );
        if (ln(h, g), r === "out-in" && a.type !== Ge)
          return s.isLeaving = !0, g.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const w = () => {
                  n.job.flags & 8 || n.update();
                };
                w.i = n, ws(w);
              } else
                n.update();
            delete g.afterLeave, h = void 0;
          }, Rs(i);
        r === "in-out" && a.type !== Ge ? g.delayLeave = (w, F, O) => {
          const j = lo(
            s,
            h
          );
          j[String(h.key)] = h, w[lt] = () => {
            F(), w[lt] = void 0, delete m.delayedLeave, delete g.delayLeave, h = void 0;
          }, m.delayedLeave = () => {
            O(), delete m.delayedLeave, delete g.delayLeave, h = void 0;
          };
        } : h = void 0;
      } else h && (h = void 0);
      return i;
    };
  }
};
function so(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ge) {
        t = n;
        break;
      }
  }
  return t;
}
const qr = Wr;
function lo(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Zs(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: m,
    onEnterCancelled: h,
    onBeforeLeave: g,
    onLeave: w,
    onAfterLeave: F,
    onLeaveCancelled: O,
    onBeforeAppear: j,
    onAppear: R,
    onAfterAppear: G,
    onAppearCancelled: P
  } = t, X = String(e.key), S = lo(n, e), U = (z, H) => {
    z && dt(
      z,
      s,
      9,
      H
    );
  }, D = (z, H) => {
    const W = H[1];
    U(z, H), ie(z) ? z.every((K) => K.length <= 1) && W() : z.length <= 1 && W();
  }, Y = {
    mode: i,
    persisted: o,
    beforeEnter(z) {
      let H = r;
      if (!n.isMounted)
        if (l)
          H = j || r;
        else
          return;
      z[lt] && z[lt](
        !0
        /* cancelled */
      );
      const W = S[X];
      if (W && en(e, W)) {
        let K = W.el[lt];
        if (!K) {
          const I = On(W);
          K = I && I.el[lt];
        }
        K && K();
      }
      U(H, [z]);
    },
    enter(z) {
      if (z[lt]) {
        Y.delayedLeave && Y.delayedLeave();
        return;
      }
      let H = a, W = m, K = h;
      if (!n.isMounted)
        if (l)
          H = R || a, W = G || m, K = P || h;
        else
          return;
      let I = !1;
      z[gn] = (de) => {
        I || (I = !0, de ? U(K, [z]) : U(W, [z]), Y.delayedLeave && Y.delayedLeave(), z[gn] = void 0);
      };
      const se = z[gn].bind(null, !1);
      H ? D(H, [z, se]) : se();
    },
    leave(z, H) {
      const W = String(e.key);
      if (z[gn] && z[gn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return H();
      U(g, [z]);
      let K = !1;
      z[lt] = (se) => {
        K || (K = !0, H(), se ? U(O, [z]) : U(F, [z]), z[lt] = void 0, S[W] === e && delete S[W]);
      };
      const I = z[lt].bind(null, !1);
      S[W] = e, w ? D(w, [z, I]) : I();
    },
    clone(z) {
      const H = Zs(z, t, n, s);
      return H.afterLeave = () => {
        Y.afterLeave && Y.afterLeave();
      }, H.delayLeave = (W, K, I) => {
        Y.delayLeave ? Y.delayLeave(W, K, I) : I();
      }, H.delayedLeave = () => {
        Y.delayedLeave && Y.delayedLeave();
      }, H;
    }
  };
  return Y;
}
function Rs(e) {
  if (Cs(e))
    return e = qt(e), e.children = null, e;
}
function is(e) {
  if (!Cs(e))
    return xs(e.type) && e.children ? so(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && fe(n.default))
      return n.default();
  }
}
function ln(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    ln(
      xs(n.type) && is(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && ln(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ce && ie(e.children)) {
    const n = ho(e.children, !1);
    n && ln(n, t);
  }
}
function io(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === ce ? (o.patchFlag & 128 && l++, s = s.concat(
      io(o.children, t, r)
    )) : (t || o.type !== Ge) && s.push(r != null ? qt(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function On(e) {
  if (e.component)
    return On(e.component.subTree);
  if (e.type === ce) {
    const t = ie(e.children) && ho(e.children, !1);
    return t ? On(t) : void 0;
  }
  if (e.type !== Ge)
    return e;
}
// @__NO_SIDE_EFFECTS__
function vn(e, t) {
  return fe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ie({ name: e.name }, t, { setup: e })
  ) : e;
}
function oo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Pl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const os = /* @__PURE__ */ new WeakMap();
function $n(e, t, n, s, l = !1) {
  if (ie(e)) {
    e.forEach(
      (j, R) => $n(
        j,
        t && (ie(t) ? t[R] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (Mn(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && $n(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? Ms(s.component) : s.el, o = l ? null : i, { i: r, r: a } = e, m = t && t.r, h = r.refs === Me ? r.refs = {} : r.refs, g = r.setupState, w = /* @__PURE__ */ ye(g), F = g === Me ? ki : (j) => Pl(h, j) ? !1 : be(w, j), O = (j, R) => !(R && Pl(h, R));
  if (m != null && m !== a) {
    if (Ol(t), Ee(m))
      h[m] = null, F(m) && (g[m] = null);
    else if (/* @__PURE__ */ Ve(m)) {
      const j = t;
      O(m, j.k) && (m.value = null), j.k && (h[j.k] = null);
    }
  }
  if (fe(a))
    Bn(a, r, 12, [o, h]);
  else {
    const j = Ee(a), R = /* @__PURE__ */ Ve(a);
    if (j || R) {
      const G = () => {
        if (e.f) {
          const P = j ? F(a) ? g[a] : h[a] : O() || !e.k ? a.value : h[e.k];
          if (l)
            ie(P) && rl(P, i);
          else if (ie(P))
            P.includes(i) || P.push(i);
          else if (j)
            h[a] = [i], F(a) && (g[a] = h[a]);
          else {
            const X = [i];
            O(a, e.k) && (a.value = X), e.k && (h[e.k] = X);
          }
        } else j ? (h[a] = o, F(a) && (g[a] = o)) : R && (O(a, e.k) && (a.value = o), e.k && (h[e.k] = o));
      };
      if (o) {
        const P = () => {
          G(), os.delete(e);
        };
        P.id = -1, os.set(e, P), Xe(P, n);
      } else
        Ol(e), G();
    }
  }
}
function Ol(e) {
  const t = os.get(e);
  t && (t.flags |= 8, os.delete(e));
}
ys().requestIdleCallback;
ys().cancelIdleCallback;
const Mn = (e) => !!e.type.__asyncLoader, Cs = (e) => e.type.__isKeepAlive;
function zr(e, t) {
  ro(e, "a", t);
}
function Gr(e, t) {
  ro(e, "da", t);
}
function ro(e, t, n = qe) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Rn(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Cs(l.parent.vnode) && Jr(s, t, n, l), l = l.parent;
  }
}
function Jr(e, t, n, s) {
  const l = Rn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = Rn(
    "um",
    () => rl(s[t], l),
    n
  );
  i.flags = 16;
}
function Rn(e, t, n = qe, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      Tt();
      const r = Un(n), a = dt(t, n, e, o);
      return r(), At(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Vt = (e) => (t, n = qe) => {
  (!Fn || e === "sp") && Rn(e, (...s) => t(...s), n);
}, Yr = Vt("bm"), gl = Vt("m"), Xr = Vt(
  "bu"
), Zr = Vt("u"), yl = Vt(
  "bum"
), Qr = Vt("um"), ea = Vt(
  "sp"
), ta = Vt("rtg"), na = Vt("rtc");
function sa(e, t = qe) {
  Rn("ec", e, t);
}
const la = "components", ao = /* @__PURE__ */ Symbol.for("v-ndc");
function ia(e) {
  return Ee(e) ? oa(la, e, !1) || e : e || ao;
}
function oa(e, t, n = !0, s = !1) {
  const l = it || qe;
  if (l) {
    const i = l.type;
    {
      const r = Wa(
        i,
        !1
      );
      if (r && (r === t || r === et(t) || r === gs(et(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Rl(l[e] || i[e], t) || // global registration
      Rl(l.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Rl(e, t) {
  return e && (e[t] || e[et(t)] || e[gs(et(t))]);
}
function Ne(e, t, n, s) {
  let l;
  const i = n, o = ie(e);
  if (o || Ee(e)) {
    const r = o && /* @__PURE__ */ It(e);
    let a = !1, m = !1;
    r && (a = !/* @__PURE__ */ rt(e), m = /* @__PURE__ */ mt(e), e = bs(e)), l = new Array(e.length);
    for (let h = 0, g = e.length; h < g; h++)
      l[h] = t(
        a ? m ? Wt(at(e[h])) : at(e[h]) : e[h],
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
  else if (we(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, a) => t(r, a, void 0, i)
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let a = 0, m = r.length; a < m; a++) {
        const h = r[a];
        l[a] = t(e[h], h, a, i);
      }
    }
  else
    l = [];
  return l;
}
const Qs = (e) => e ? Po(e) ? Ms(e) : Qs(e.parent) : null, Tn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ie(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Qs(e.parent),
    $root: (e) => Qs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => co(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ws(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Br.bind(e)
  })
), Is = (e, t) => e !== Me && !e.__isScriptSetup && be(e, t), ra = {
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
        if (Is(s, t))
          return o[t] = 1, s[t];
        if (l !== Me && be(l, t))
          return o[t] = 2, l[t];
        if (be(i, t))
          return o[t] = 3, i[t];
        if (n !== Me && be(n, t))
          return o[t] = 4, n[t];
        el && (o[t] = 0);
      }
    }
    const m = Tn[t];
    let h, g;
    if (m)
      return t === "$attrs" && Ue(e.attrs, "get", ""), m(e);
    if (
      // css module (injected by vue-loader)
      (h = r.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== Me && be(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, be(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Is(l, t) ? (l[t] = n, !0) : s !== Me && be(s, t) ? (s[t] = n, !0) : be(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== Me && r[0] !== "$" && be(e, r) || Is(t, r) || be(i, r) || be(s, r) || be(Tn, r) || be(l.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : be(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Il(e) {
  return ie(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let el = !0;
function aa(e) {
  const t = co(e), n = e.proxy, s = e.ctx;
  el = !1, t.beforeCreate && Dl(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: a,
    inject: m,
    // lifecycle
    created: h,
    beforeMount: g,
    mounted: w,
    beforeUpdate: F,
    updated: O,
    activated: j,
    deactivated: R,
    beforeDestroy: G,
    beforeUnmount: P,
    destroyed: X,
    unmounted: S,
    render: U,
    renderTracked: D,
    renderTriggered: Y,
    errorCaptured: z,
    serverPrefetch: H,
    // public API
    expose: W,
    inheritAttrs: K,
    // assets
    components: I,
    directives: se,
    filters: de
  } = t;
  if (m && ua(m, s, null), o)
    for (const ue in o) {
      const le = o[ue];
      fe(le) && (s[ue] = le.bind(n));
    }
  if (l) {
    const ue = l.call(n, n);
    we(ue) && (e.data = /* @__PURE__ */ _s(ue));
  }
  if (el = !0, i)
    for (const ue in i) {
      const le = i[ue], me = fe(le) ? le.bind(n, n) : fe(le.get) ? le.get.bind(n, n) : St, $e = !fe(le) && fe(le.set) ? le.set.bind(n) : St, ge = Pe({
        get: me,
        set: $e
      });
      Object.defineProperty(s, ue, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (Ce) => ge.value = Ce
      });
    }
  if (r)
    for (const ue in r)
      uo(r[ue], s, n, ue);
  if (a) {
    const ue = fe(a) ? a.call(n) : a;
    Reflect.ownKeys(ue).forEach((le) => {
      Nr(le, ue[le]);
    });
  }
  h && Dl(h, e, "c");
  function oe(ue, le) {
    ie(le) ? le.forEach((me) => ue(me.bind(n))) : le && ue(le.bind(n));
  }
  if (oe(Yr, g), oe(gl, w), oe(Xr, F), oe(Zr, O), oe(zr, j), oe(Gr, R), oe(sa, z), oe(na, D), oe(ta, Y), oe(yl, P), oe(Qr, S), oe(ea, H), ie(W))
    if (W.length) {
      const ue = e.exposed || (e.exposed = {});
      W.forEach((le) => {
        Object.defineProperty(ue, le, {
          get: () => n[le],
          set: (me) => n[le] = me,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  U && e.render === St && (e.render = U), K != null && (e.inheritAttrs = K), I && (e.components = I), se && (e.directives = se), H && oo(e);
}
function ua(e, t, n = St) {
  ie(e) && (e = tl(e));
  for (const s in e) {
    const l = e[s];
    let i;
    we(l) ? "default" in l ? i = es(
      l.from || s,
      l.default,
      !0
    ) : i = es(l.from || s) : i = es(l), /* @__PURE__ */ Ve(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Dl(e, t, n) {
  dt(
    ie(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function uo(e, t, n, s) {
  let l = s.includes(".") ? to(n, s) : () => n[s];
  if (Ee(e)) {
    const i = t[e];
    fe(i) && sn(l, i);
  } else if (fe(e))
    sn(l, e.bind(n));
  else if (we(e))
    if (ie(e))
      e.forEach((i) => uo(i, t, n, s));
    else {
      const i = fe(e.handler) ? e.handler.bind(n) : t[e.handler];
      fe(i) && sn(l, i, e);
    }
}
function co(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (m) => rs(a, m, o, !0)
  ), rs(a, t, o)), we(t) && i.set(t, a), a;
}
function rs(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && rs(e, i, n, !0), l && l.forEach(
    (o) => rs(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = ca[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const ca = {
  data: jl,
  props: Fl,
  emits: Fl,
  // objects
  methods: kn,
  computed: kn,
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
  components: kn,
  directives: kn,
  // watch
  watch: da,
  // provide / inject
  provide: jl,
  inject: fa
};
function jl(e, t) {
  return t ? e ? function() {
    return Ie(
      fe(e) ? e.call(this, this) : e,
      fe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function fa(e, t) {
  return kn(tl(e), tl(t));
}
function tl(e) {
  if (ie(e)) {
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
function kn(e, t) {
  return e ? Ie(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Fl(e, t) {
  return e ? ie(e) && ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ie(
    /* @__PURE__ */ Object.create(null),
    Il(e),
    Il(t ?? {})
  ) : t;
}
function da(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ie(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Ye(e[s], t[s]);
  return n;
}
function fo() {
  return {
    app: null,
    config: {
      isNativeTag: ki,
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
let pa = 0;
function ha(e, t) {
  return function(s, l = null) {
    fe(s) || (s = Ie({}, s)), l != null && !we(l) && (l = null);
    const i = fo(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const m = i.app = {
      _uid: pa++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: za,
      get config() {
        return i.config;
      },
      set config(h) {
      },
      use(h, ...g) {
        return o.has(h) || (h && fe(h.install) ? (o.add(h), h.install(m, ...g)) : fe(h) && (o.add(h), h(m, ...g))), m;
      },
      mixin(h) {
        return i.mixins.includes(h) || i.mixins.push(h), m;
      },
      component(h, g) {
        return g ? (i.components[h] = g, m) : i.components[h];
      },
      directive(h, g) {
        return g ? (i.directives[h] = g, m) : i.directives[h];
      },
      mount(h, g, w) {
        if (!a) {
          const F = m._ceVNode || Z(s, l);
          return F.appContext = i, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(F, h, w), a = !0, m._container = h, h.__vue_app__ = m, Ms(F.component);
        }
      },
      onUnmount(h) {
        r.push(h);
      },
      unmount() {
        a && (dt(
          r,
          m._instance,
          16
        ), e(null, m._container), delete m._container.__vue_app__);
      },
      provide(h, g) {
        return i.provides[h] = g, m;
      },
      runWithContext(h) {
        const g = fn;
        fn = m;
        try {
          return h();
        } finally {
          fn = g;
        }
      }
    };
    return m;
  };
}
let fn = null;
const va = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${et(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function ma(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Me;
  let l = n;
  const i = t.startsWith("update:"), o = i && va(s, t.slice(7));
  o && (o.trim && (l = n.map((h) => Ee(h) ? h.trim() : h)), o.number && (l = l.map(Hn)));
  let r, a = s[r = Ts(t)] || // also try camelCase event handler (#2249)
  s[r = Ts(et(t))];
  !a && i && (a = s[r = Ts(zt(t))]), a && dt(
    a,
    e,
    6,
    l
  );
  const m = s[r + "Once"];
  if (m) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, dt(
      m,
      e,
      6,
      l
    );
  }
}
const ga = /* @__PURE__ */ new WeakMap();
function po(e, t, n = !1) {
  const s = n ? ga : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!fe(e)) {
    const a = (m) => {
      const h = po(m, t, !0);
      h && (r = !0, Ie(o, h));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (we(e) && s.set(e, null), null) : (ie(i) ? i.forEach((a) => o[a] = null) : Ie(o, i), we(e) && s.set(e, o), o);
}
function Ss(e, t) {
  return !e || !hs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), be(e, t[0].toLowerCase() + t.slice(1)) || be(e, zt(t)) || be(e, t));
}
function Nl(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: a,
    render: m,
    renderCache: h,
    props: g,
    data: w,
    setupState: F,
    ctx: O,
    inheritAttrs: j
  } = e, R = ls(e);
  let G, P;
  try {
    if (n.shapeFlag & 4) {
      const S = l || s, U = S;
      G = _t(
        m.call(
          U,
          S,
          h,
          g,
          F,
          w,
          O
        )
      ), P = r;
    } else {
      const S = t;
      G = _t(
        S.length > 1 ? S(
          g,
          { attrs: r, slots: o, emit: a }
        ) : S(
          g,
          null
        )
      ), P = t.props ? r : ya(r);
    }
  } catch (S) {
    on.length = 0, ks(S, e, 1), G = Z(Ge);
  }
  let X = G;
  if (P && j !== !1) {
    const S = Object.keys(P), { shapeFlag: U } = X;
    S.length && U & 7 && (i && S.some(vs) && (P = ba(
      P,
      i
    )), X = qt(X, P, !1, !0));
  }
  if (n.dirs && (X = qt(X, null, !1, !0), X.dirs = X.dirs ? X.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const S = xs(X.type) && is(X) || X;
    ln(S, n.transition);
  }
  return G = X, ls(R), G;
}
function ho(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (Dn(l)) {
      if (l.type !== Ge || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const ya = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || hs(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ba = (e, t) => {
  const n = {};
  for (const s in e)
    (!vs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function _a(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: a } = t, m = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Vl(s, o, m) : !!o;
    if (a & 8) {
      const h = t.dynamicProps;
      for (let g = 0; g < h.length; g++) {
        const w = h[g];
        if (vo(o, s, w) && !Ss(m, w))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Vl(s, o, m) : !0 : !!o;
  return !1;
}
function Vl(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!be(e, i) || vo(t, e, i) && !Ss(n, i))
      return !0;
  }
  return !1;
}
function vo(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && we(s) && we(l) ? !Nt(s, l) : s !== l;
}
function ka({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.suspense.vnode.el = l.el = s, e = l), l === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const mo = {}, go = () => Object.create(mo), yo = (e) => Object.getPrototypeOf(e) === mo;
function wa(e, t, n, s = !1) {
  const l = {}, i = go();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), bo(e, t, l, i);
  for (const o in e.propsOptions[0])
    o in l || (l[o] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ Mr(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function xa(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ ye(l), [a] = e.propsOptions;
  let m = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const h = e.vnode.dynamicProps;
      for (let g = 0; g < h.length; g++) {
        let w = h[g];
        if (Ss(e.emitsOptions, w))
          continue;
        const F = t[w];
        if (a)
          if (be(i, w))
            F !== i[w] && (i[w] = F, m = !0);
          else {
            const O = et(w);
            l[O] = nl(
              a,
              r,
              O,
              F,
              e,
              !1
            );
          }
        else
          F !== i[w] && (i[w] = F, m = !0);
      }
    }
  } else {
    bo(e, t, l, i) && (m = !0);
    let h;
    for (const g in r)
      (!t || // for camelCase
      !be(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((h = zt(g)) === g || !be(t, h))) && (a ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[h] !== void 0) && (l[g] = nl(
        a,
        r,
        g,
        void 0,
        e,
        !0
      )) : delete l[g]);
    if (i !== r)
      for (const g in i)
        (!t || !be(t, g)) && (delete i[g], m = !0);
  }
  m && Rt(e.attrs, "set", "");
}
function bo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (xn(a))
        continue;
      const m = t[a];
      let h;
      l && be(l, h = et(a)) ? !i || !i.includes(h) ? n[h] = m : (r || (r = {}))[h] = m : Ss(e.emitsOptions, a) || (!(a in s) || m !== s[a]) && (s[a] = m, o = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ ye(n), m = r || Me;
    for (let h = 0; h < i.length; h++) {
      const g = i[h];
      n[g] = nl(
        l,
        a,
        g,
        m[g],
        e,
        !be(m, g)
      );
    }
  }
  return o;
}
function nl(e, t, n, s, l, i) {
  const o = e[n];
  if (o != null) {
    const r = be(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && fe(a)) {
        const { propsDefaults: m } = l;
        if (n in m)
          s = m[n];
        else {
          const h = Un(l);
          s = m[n] = a.call(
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
    ] && (s === "" || s === zt(n)) && (s = !0));
  }
  return s;
}
const Ca = /* @__PURE__ */ new WeakMap();
function _o(e, t, n = !1) {
  const s = n ? Ca : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!fe(e)) {
    const h = (g) => {
      a = !0;
      const [w, F] = _o(g, t, !0);
      Ie(o, w), F && r.push(...F);
    };
    !n && t.mixins.length && t.mixins.forEach(h), e.extends && h(e.extends), e.mixins && e.mixins.forEach(h);
  }
  if (!i && !a)
    return we(e) && s.set(e, tn), tn;
  if (ie(i))
    for (let h = 0; h < i.length; h++) {
      const g = et(i[h]);
      Hl(g) && (o[g] = Me);
    }
  else if (i)
    for (const h in i) {
      const g = et(h);
      if (Hl(g)) {
        const w = i[h], F = o[g] = ie(w) || fe(w) ? { type: w } : Ie({}, w), O = F.type;
        let j = !1, R = !0;
        if (ie(O))
          for (let G = 0; G < O.length; ++G) {
            const P = O[G], X = fe(P) && P.name;
            if (X === "Boolean") {
              j = !0;
              break;
            } else X === "String" && (R = !1);
          }
        else
          j = fe(O) && O.name === "Boolean";
        F[
          0
          /* shouldCast */
        ] = j, F[
          1
          /* shouldCastTrue */
        ] = R, (j || be(F, "default")) && r.push(g);
      }
    }
  const m = [o, r];
  return we(e) && s.set(e, m), m;
}
function Hl(e) {
  return e[0] !== "$" && !xn(e);
}
const bl = (e) => e === "_" || e === "_ctx" || e === "$stable", _l = (e) => ie(e) ? e.map(_t) : [_t(e)], Sa = (e, t, n) => {
  if (t._n)
    return t;
  const s = Xs((...l) => _l(t(...l)), n);
  return s._c = !1, s;
}, ko = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (bl(l)) continue;
    const i = e[l];
    if (fe(i))
      t[l] = Sa(l, i, s);
    else if (i != null) {
      const o = _l(i);
      t[l] = () => o;
    }
  }
}, wo = (e, t) => {
  const n = _l(t);
  e.slots.default = () => n;
}, xo = (e, t, n) => {
  for (const s in t)
    (n || !bl(s)) && (e[s] = t[s]);
}, $a = (e, t, n) => {
  const s = e.slots = go();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (xo(s, t, n), n && Si(s, "_", l, !0)) : ko(t, s);
  } else t && wo(e, t);
}, Ma = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = Me;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : xo(l, t, n) : (i = !t.$stable, ko(t, l)), o = t;
  } else t && (wo(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !bl(r) && o[r] == null && delete l[r];
}, Xe = Oa;
function Ta(e) {
  return Aa(e);
}
function Aa(e, t) {
  const n = ys();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: a,
    setText: m,
    setElementText: h,
    parentNode: g,
    nextSibling: w,
    setScopeId: F = St,
    insertStaticContent: O
  } = e, j = (c, p, y, L = null, $ = null, E = null, v = void 0, b = null, f = !!p.dynamicChildren) => {
    if (c === p)
      return;
    c && !en(c, p) && (L = pe(c), Ce(c, $, E, !0), c = null), p.patchFlag === -2 && (f = !1, p.dynamicChildren = null), p.dynamicChildren && c && c.dynamicChildren && c.dynamicChildren.hasOnce && (p.dynamicChildren === tn && (p.dynamicChildren = []), p.dynamicChildren.hasOnce = !0);
    const { type: d, ref: k, shapeFlag: A } = p;
    switch (d) {
      case $s:
        R(c, p, y, L);
        break;
      case Ge:
        G(c, p, y, L);
        break;
      case En:
        c == null && P(p, y, L, v);
        break;
      case ce:
        I(
          c,
          p,
          y,
          L,
          $,
          E,
          v,
          b,
          f
        );
        break;
      default:
        A & 1 ? U(
          c,
          p,
          y,
          L,
          $,
          E,
          v,
          b,
          f
        ) : A & 6 ? se(
          c,
          p,
          y,
          L,
          $,
          E,
          v,
          b,
          f
        ) : (A & 64 || A & 128) && d.process(
          c,
          p,
          y,
          L,
          $,
          E,
          v,
          b,
          f,
          ke
        );
    }
    k != null && $ ? $n(k, c && c.ref, E, p || c, !p) : k == null && c && c.ref != null && $n(c.ref, null, E, c, !0);
  }, R = (c, p, y, L) => {
    if (c == null)
      s(
        p.el = r(p.children),
        y,
        L
      );
    else {
      const $ = p.el = c.el;
      p.children !== c.children && m($, p.children);
    }
  }, G = (c, p, y, L) => {
    c == null ? s(
      p.el = a(p.children || ""),
      y,
      L
    ) : p.el = c.el;
  }, P = (c, p, y, L) => {
    [c.el, c.anchor] = O(
      c.children,
      p,
      y,
      L,
      c.el,
      c.anchor
    );
  }, X = ({ el: c, anchor: p }, y, L) => {
    let $;
    for (; c && c !== p; )
      $ = w(c), s(c, y, L), c = $;
    s(p, y, L);
  }, S = ({ el: c, anchor: p }) => {
    let y;
    for (; c && c !== p; )
      y = w(c), l(c), c = y;
    l(p);
  }, U = (c, p, y, L, $, E, v, b, f) => {
    if (p.type === "svg" ? v = "svg" : p.type === "math" && (v = "mathml"), c == null)
      D(
        p,
        y,
        L,
        $,
        E,
        v,
        b,
        f
      );
    else {
      const d = c.el && c.el._isVueCE ? c.el : null;
      try {
        d && d._beginPatch(), H(
          c,
          p,
          $,
          E,
          v,
          b,
          f
        );
      } finally {
        d && d._endPatch();
      }
    }
  }, D = (c, p, y, L, $, E, v, b) => {
    let f, d;
    const { props: k, shapeFlag: A, transition: Q, dirs: ae } = c;
    if (f = c.el = o(
      c.type,
      E,
      k && k.is,
      k
    ), A & 8 ? h(f, c.children) : A & 16 && z(
      c.children,
      f,
      null,
      L,
      $,
      Ds(c, E),
      v,
      b
    ), ae && Gt(c, null, L, "created"), Y(f, c, c.scopeId, v, L), k) {
      for (const xe in k)
        xe !== "value" && !xn(xe) && i(f, xe, null, k[xe], E, L);
      "value" in k && i(f, "value", null, k.value, E), (d = k.onVnodeBeforeMount) && gt(d, L, c);
    }
    ae && Gt(c, null, L, "beforeMount");
    const ve = Ea($, Q);
    ve ? Q.beforeEnter(f) : Q && !Q.persisted && (f[Pa] = !0), s(f, p, y), ((d = k && k.onVnodeMounted) || ve || ae) && Xe(() => {
      d && gt(d, L, c), ve && Q.enter(f), ae && Gt(c, null, L, "mounted");
    }, $);
  }, Y = (c, p, y, L, $) => {
    if (y && F(c, y), L)
      for (let E = 0; E < L.length; E++)
        F(c, L[E]);
    if ($) {
      let E = $.subTree;
      if (p === E || $o(E.type) && (E.ssContent === p || E.ssFallback === p)) {
        const v = $.vnode;
        Y(
          c,
          v,
          v.scopeId,
          v.slotScopeIds,
          $.parent
        );
      }
    }
  }, z = (c, p, y, L, $, E, v, b, f = 0) => {
    for (let d = f; d < c.length; d++) {
      const k = c[d] = b ? kt(c[d]) : _t(c[d]);
      j(
        null,
        k,
        p,
        y,
        L,
        $,
        E,
        v,
        b
      );
    }
  }, H = (c, p, y, L, $, E, v) => {
    const b = p.el = c.el;
    let { patchFlag: f, dynamicChildren: d, dirs: k } = p;
    f |= c.patchFlag & 16;
    const A = c.props || Me, Q = p.props || Me;
    let ae;
    if (y && Jt(y, !1), (ae = Q.onVnodeBeforeUpdate) && gt(ae, y, p, c), k && Gt(p, c, y, "beforeUpdate"), y && Jt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    d && (!c.dynamicChildren || c.dynamicChildren.length !== d.length) && (f = 0, v = !1, d = null), (A.innerHTML && Q.innerHTML == null || A.textContent && Q.textContent == null) && h(b, ""), d ? W(
      c.dynamicChildren,
      d,
      b,
      y,
      L,
      Ds(p, $),
      E
    ) : v || le(
      c,
      p,
      b,
      null,
      y,
      L,
      Ds(p, $),
      E,
      !1
    ), f > 0) {
      if (f & 16)
        K(b, A, Q, y, $);
      else if (f & 2 && A.class !== Q.class && i(b, "class", null, Q.class, $), f & 4 && i(b, "style", A.style, Q.style, $), f & 8) {
        const ve = p.dynamicProps;
        for (let xe = 0; xe < ve.length; xe++) {
          const _e = ve[xe], Le = A[_e], Oe = Q[_e];
          (Oe !== Le || _e === "value") && i(b, _e, Le, Oe, $, y);
        }
      }
      f & 1 && c.children !== p.children && h(b, p.children);
    } else !v && d == null && K(b, A, Q, y, $);
    ((ae = Q.onVnodeUpdated) || k) && Xe(() => {
      ae && gt(ae, y, p, c), k && Gt(p, c, y, "updated");
    }, L);
  }, W = (c, p, y, L, $, E, v) => {
    for (let b = 0; b < p.length; b++) {
      const f = c[b], d = p[b], k = f.el || An(f), A = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        k && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (f.type === ce || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !en(f, d) || // - In the case of a component, it could contain anything.
        f.shapeFlag & 198) ? g(k) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      j(
        f,
        d,
        A,
        null,
        L,
        $,
        E,
        v,
        !0
      );
    }
  }, K = (c, p, y, L, $) => {
    if (p !== y) {
      if (p !== Me)
        for (const E in p)
          !xn(E) && !(E in y) && i(
            c,
            E,
            p[E],
            null,
            $,
            L
          );
      for (const E in y) {
        if (xn(E)) continue;
        const v = y[E], b = p[E];
        v !== b && E !== "value" && i(c, E, b, v, $, L);
      }
      "value" in y && i(c, "value", p.value, y.value, $);
    }
  }, I = (c, p, y, L, $, E, v, b, f) => {
    const d = p.el = c ? c.el : r(""), k = p.anchor = c ? c.anchor : r("");
    let { patchFlag: A, dynamicChildren: Q, slotScopeIds: ae } = p;
    ae && (b = b ? b.concat(ae) : ae), c == null ? (s(d, y, L), s(k, y, L), z(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      y,
      k,
      $,
      E,
      v,
      b,
      f
    )) : A > 0 && A & 64 && Q && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === Q.length ? (W(
      c.dynamicChildren,
      Q,
      y,
      $,
      E,
      v,
      b
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || $ && p === $.subTree) && Co(
      c,
      p,
      !0
      /* shallow */
    )) : le(
      c,
      p,
      y,
      k,
      $,
      E,
      v,
      b,
      f
    );
  }, se = (c, p, y, L, $, E, v, b, f) => {
    p.slotScopeIds = b, c == null ? p.shapeFlag & 512 ? $.ctx.activate(
      p,
      y,
      L,
      v,
      f
    ) : de(
      p,
      y,
      L,
      $,
      E,
      v,
      f
    ) : Te(c, p, f);
  }, de = (c, p, y, L, $, E, v) => {
    const b = c.component = Va(
      c,
      L,
      $
    );
    if (Cs(c) && (b.ctx.renderer = ke), Ha(b, !1, v), b.asyncDep) {
      if ($ && $.registerDep(
        b,
        oe,
        v,
        E
      ), !c.el) {
        const f = b.subTree = Z(Ge);
        G(null, f, p, y), c.placeholder = f.el;
      }
    } else
      oe(
        b,
        c,
        p,
        y,
        $,
        E,
        v
      );
  }, Te = (c, p, y) => {
    const L = p.component = c.component;
    if (_a(c, p, y))
      if (L.asyncDep && !L.asyncResolved) {
        p.el = c.el, p.placeholder = c.placeholder, ue(L, p, y);
        return;
      } else
        L.next = p, L.update();
    else
      p.el = c.el, p.placeholder = c.placeholder, L.vnode = p;
  }, oe = (c, p, y, L, $, E, v) => {
    const b = () => {
      if (c.isMounted) {
        let { next: A, bu: Q, u: ae, parent: ve, vnode: xe } = c;
        {
          const nt = So(c);
          if (nt) {
            A && (A.el = xe.el, ue(c, A, v)), nt.asyncDep.then(() => {
              const st = () => {
                c.job.flags & 8 || ($ && $.pendingBranch ? Xe(st, $) : d());
              };
              st.flags = 48, Xe(st, $);
            });
            return;
          }
        }
        let _e = A, Le;
        Jt(c, !1), A ? (A.el = xe.el, ue(c, A, v)) : A = xe, Q && Qn(Q), (Le = A.props && A.props.onVnodeBeforeUpdate) && gt(Le, ve, A, xe), Jt(c, !0);
        const Oe = Nl(c), tt = c.subTree;
        c.subTree = Oe, j(
          tt,
          Oe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            tt.el || An(tt)
          ),
          // anchor may have changed if it's in a fragment
          pe(tt),
          c,
          $,
          E
        ), A.el = Oe.el, _e === null && ka(c, Oe.el), ae && Xe(ae, $), (Le = A.props && A.props.onVnodeUpdated) && Xe(
          () => gt(Le, ve, A, xe),
          $
        );
      } else {
        let A;
        const { el: Q, props: ae } = p, { bm: ve, m: xe, parent: _e, root: Le, type: Oe } = c, tt = Mn(p);
        Jt(c, !1), ve && Qn(ve), !tt && (A = ae && ae.onVnodeBeforeMount) && gt(A, _e, p), Jt(c, !0);
        {
          Le.ce && Le.ce._hasShadowRoot() && Le.ce._injectChildStyle(
            Oe,
            c.parent ? c.parent.type : void 0
          );
          const nt = c.subTree = Nl(c);
          j(
            null,
            nt,
            y,
            L,
            c,
            $,
            E
          ), p.el = nt.el;
        }
        if (xe && Xe(xe, $), !tt && (A = ae && ae.onVnodeMounted)) {
          const nt = p;
          Xe(
            () => gt(A, _e, nt),
            $
          );
        }
        (p.shapeFlag & 256 || _e && Mn(_e.vnode) && _e.vnode.shapeFlag & 256) && c.a && Xe(c.a, $), c.isMounted = !0, p = y = L = null;
      }
    };
    c.scope.on();
    const f = c.effect = new Li(b);
    c.scope.off();
    const d = c.update = f.run.bind(f), k = c.job = f.runIfDirty.bind(f);
    k.i = c, k.id = c.uid, f.scheduler = () => ws(k), Jt(c, !0), d();
  }, ue = (c, p, y) => {
    p.component = c;
    const L = c.vnode.props;
    c.vnode = p, c.next = null, xa(c, p.props, L, y), Ma(c, p.children, y), Tt(), Yi(c), At();
  }, le = (c, p, y, L, $, E, v, b, f = !1) => {
    const d = c && c.children, k = c ? c.shapeFlag : 0, A = p.children, { patchFlag: Q, shapeFlag: ae } = p;
    if (Q > 0) {
      if (Q & 128) {
        $e(
          d,
          A,
          y,
          L,
          $,
          E,
          v,
          b,
          f
        );
        return;
      } else if (Q & 256) {
        me(
          d,
          A,
          y,
          L,
          $,
          E,
          v,
          b,
          f
        );
        return;
      }
    }
    ae & 8 ? (k & 16 && B(d, $, E), A !== d && h(y, A)) : k & 16 ? ae & 16 ? $e(
      d,
      A,
      y,
      L,
      $,
      E,
      v,
      b,
      f
    ) : B(d, $, E, !0) : (k & 8 && h(y, ""), ae & 16 && z(
      A,
      y,
      L,
      $,
      E,
      v,
      b,
      f
    ));
  }, me = (c, p, y, L, $, E, v, b, f) => {
    c = c || tn, p = p || tn;
    const d = c.length, k = p.length, A = Math.min(d, k);
    let Q;
    for (Q = 0; Q < A; Q++) {
      const ae = p[Q] = f ? kt(p[Q]) : _t(p[Q]);
      j(
        c[Q],
        ae,
        y,
        null,
        $,
        E,
        v,
        b,
        f
      );
    }
    d > k ? B(
      c,
      $,
      E,
      !0,
      !1,
      A
    ) : z(
      p,
      y,
      L,
      $,
      E,
      v,
      b,
      f,
      A
    );
  }, $e = (c, p, y, L, $, E, v, b, f) => {
    let d = 0;
    const k = p.length;
    let A = c.length - 1, Q = k - 1;
    for (; d <= A && d <= Q; ) {
      const ae = c[d], ve = p[d] = f ? kt(p[d]) : _t(p[d]);
      if (en(ae, ve))
        j(
          ae,
          ve,
          y,
          null,
          $,
          E,
          v,
          b,
          f
        );
      else
        break;
      d++;
    }
    for (; d <= A && d <= Q; ) {
      const ae = c[A], ve = p[Q] = f ? kt(p[Q]) : _t(p[Q]);
      if (en(ae, ve))
        j(
          ae,
          ve,
          y,
          null,
          $,
          E,
          v,
          b,
          f
        );
      else
        break;
      A--, Q--;
    }
    if (d > A) {
      if (d <= Q) {
        const ae = Q + 1, ve = ae < k ? p[ae].el : L;
        for (; d <= Q; )
          j(
            null,
            p[d] = f ? kt(p[d]) : _t(p[d]),
            y,
            ve,
            $,
            E,
            v,
            b,
            f
          ), d++;
      }
    } else if (d > Q)
      for (; d <= A; )
        Ce(c[d], $, E, !0), d++;
    else {
      const ae = d, ve = d, xe = /* @__PURE__ */ new Map();
      for (d = ve; d <= Q; d++) {
        const Je = p[d] = f ? kt(p[d]) : _t(p[d]);
        Je.key != null && xe.set(Je.key, d);
      }
      let _e, Le = 0;
      const Oe = Q - ve + 1;
      let tt = !1, nt = 0;
      const st = new Array(Oe);
      for (d = 0; d < Oe; d++) st[d] = 0;
      for (d = ae; d <= A; d++) {
        const Je = c[d];
        if (Le >= Oe) {
          Ce(Je, $, E, !0);
          continue;
        }
        let ut;
        if (Je.key != null)
          ut = xe.get(Je.key);
        else
          for (_e = ve; _e <= Q; _e++)
            if (st[_e - ve] === 0 && en(Je, p[_e])) {
              ut = _e;
              break;
            }
        ut === void 0 ? Ce(Je, $, E, !0) : (st[ut - ve] = d + 1, ut >= nt ? nt = ut : tt = !0, j(
          Je,
          p[ut],
          y,
          null,
          $,
          E,
          v,
          b,
          f
        ), Le++);
      }
      const Kn = tt ? La(st) : tn;
      for (_e = Kn.length - 1, d = Oe - 1; d >= 0; d--) {
        const Je = ve + d, ut = p[Je], rn = p[Je + 1], M = Je + 1 < k ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          rn.el || An(rn)
        ) : L;
        st[d] === 0 ? j(
          null,
          ut,
          y,
          M,
          $,
          E,
          v,
          b,
          f
        ) : tt && (_e < 0 || d !== Kn[_e] ? ge(ut, y, M, 2) : _e--);
      }
    }
  }, ge = (c, p, y, L, $ = null) => {
    const { el: E, type: v, transition: b, children: f, shapeFlag: d } = c;
    if (d & 6) {
      ge(c.component.subTree, p, y, L);
      return;
    }
    if (d & 128) {
      c.suspense.move(p, y, L);
      return;
    }
    if (d & 64) {
      v.move(c, p, y, ke);
      return;
    }
    if (v === ce) {
      s(E, p, y);
      for (let A = 0; A < f.length; A++)
        ge(f[A], p, y, L);
      s(c.anchor, p, y);
      return;
    }
    if (v === En) {
      X(c, p, y);
      return;
    }
    if (L !== 2 && d & 1 && b)
      if (L === 0)
        b.persisted && !E[lt] ? s(E, p, y) : (b.beforeEnter(E), s(E, p, y), Xe(() => b.enter(E), $));
      else {
        const { leave: A, delayLeave: Q, afterLeave: ae } = b, ve = () => {
          c.ctx.isUnmounted ? l(E) : s(E, p, y);
        }, xe = () => {
          const _e = E._isLeaving || !!E[lt];
          E._isLeaving && E[lt](
            !0
            /* cancelled */
          ), b.persisted && !_e ? ve() : A(E, () => {
            ve(), ae && ae();
          });
        };
        Q ? Q(E, ve, xe) : xe();
      }
    else
      s(E, p, y);
  }, Ce = (c, p, y, L = !1, $ = !1) => {
    const {
      type: E,
      props: v,
      ref: b,
      children: f,
      dynamicChildren: d,
      shapeFlag: k,
      patchFlag: A,
      dirs: Q,
      cacheIndex: ae,
      memo: ve
    } = c;
    if ((A === -2 || d && d.hasOnce) && ($ = !1), b != null && (Tt(), $n(b, null, y, c, !0), At()), ae != null && (!c.ctx || c.ctx === p) && (p.renderCache[ae] = void 0), k & 256 && p.ctx.deactivate(c))
      return;
    const xe = k & 1 && Q, _e = !Mn(c);
    let Le;
    if (_e && (Le = v && v.onVnodeBeforeUnmount) && gt(Le, p, c), k & 6)
      V(c.component, y, L);
    else {
      if (k & 128) {
        c.suspense.unmount(y, L);
        return;
      }
      xe && Gt(c, null, p, "beforeUnmount"), k & 64 ? c.type.remove(
        c,
        p,
        y,
        ke,
        L
      ) : d && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !d.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (E !== ce || A > 0 && A & 64) ? B(
        d,
        p,
        y,
        !1,
        !0
      ) : (E === ce && A & 384 || !$ && k & 16) && B(f, p, y), L && He(c);
    }
    const Oe = ve != null && ae == null;
    (_e && (Le = v && v.onVnodeUnmounted) || xe || Oe) && Xe(() => {
      Le && gt(Le, p, c), xe && Gt(c, null, p, "unmounted"), Oe && (c.el = null);
    }, y);
  }, He = (c) => {
    const { type: p, el: y, anchor: L, transition: $ } = c, E = p === ce;
    if (E && !$) {
      Ke(y, L);
      return;
    }
    if (p === En) {
      S(c), $ && !$.persisted && $.afterLeave && $.afterLeave();
      return;
    }
    const v = E ? On(c) : c, b = () => {
      E ? g(y) && Ke(y, L) : l(y), $ && !$.persisted && $.afterLeave && $.afterLeave();
    };
    if (v && v.shapeFlag & 1 && $ && !$.persisted) {
      const { leave: f, delayLeave: d } = $, k = v.el, A = () => f(k, b);
      d ? d(k, b, A) : A();
    } else
      b();
  }, Ke = (c, p) => {
    let y;
    for (; c !== p; )
      y = w(c), l(c), c = y;
    l(p);
  }, V = (c, p, y) => {
    const { bum: L, scope: $, job: E, subTree: v, um: b, m: f, a: d } = c;
    Bl(f), Bl(d), L && Qn(L), $.stop(), E ? (E.flags |= 8, Ce(v, c, p, y)) : v && (v.transition = c.vnode.transition, Ce(v, c, p, y)), b && Xe(b, p);
    const k = () => {
      c.isUnmounted = !0;
    };
    k.flags = 16, Xe(k, p);
  }, B = (c, p, y, L = !1, $ = !1, E = 0) => {
    for (let v = E; v < c.length; v++)
      Ce(c[v], p, y, L, $);
  }, pe = (c) => {
    if (c.shapeFlag & 6)
      return pe(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const p = w(c.anchor || c.el), y = p && p[Ur];
    return y ? w(y) : p;
  }, Fe = (c, p, y) => {
    const L = c && p._vnode ? void 0 : c && c.component ? c.component.uid : Na();
    Fr(() => {
      c == null ? p._vnode && Ce(p._vnode, null, null, !0) : j(
        p._vnode || null,
        c,
        p,
        null,
        null,
        null,
        y
      ), p._vnode = c;
    }, L);
  }, ke = {
    p: j,
    um: Ce,
    m: ge,
    r: He,
    mt: de,
    mc: z,
    pc: le,
    pbc: W,
    n: pe,
    o: e
  };
  return {
    render: Fe,
    hydrate: void 0,
    createApp: ha(Fe)
  };
}
function Ds({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Jt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ea(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Co(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (ie(s) && ie(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = kt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && Co(o, r)), r.type === $s && (r.patchFlag === -1 && (r = l[i] = kt(r)), r.el = o.el), r.type === En && (r = l[i] = kt(r), r.el = o.el, r.anchor = o.anchor), r.type === Ge && !r.el && (r.el = o.el);
    }
}
function La(e) {
  const t = e.slice(), n = [0];
  let s, l, i, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const m = e[s];
    if (m !== 0) {
      if (l = n[n.length - 1], e[l] < m) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < m ? i = r + 1 : o = r;
      m < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function So(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : So(t);
}
function Bl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function An(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return An(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? An(n.activeBranch) : null;
}
const $o = (e) => e.__isSuspense, Pa = /* @__PURE__ */ Symbol("_deferredEnter");
function Oa(e, t) {
  t && t.pendingBranch ? ie(e) ? t.effects.push(...e) : t.effects.push(e) : jr(e);
}
const ce = /* @__PURE__ */ Symbol.for("v-fgt"), $s = /* @__PURE__ */ Symbol.for("v-txt"), Ge = /* @__PURE__ */ Symbol.for("v-cmt"), En = /* @__PURE__ */ Symbol.for("v-stc"), on = [];
let ot = null;
function x(e = !1) {
  on.push(ot = e ? null : []);
}
function Mo() {
  on.pop(), ot = on[on.length - 1] || null;
}
let In = 1;
function as(e, t = !1) {
  In += e, e < 0 && ot && t && (ot.hasOnce = !0);
}
function To(e) {
  return e.dynamicChildren = In > 0 ? ot || tn : null, Mo(), In > 0 && ot && ot.push(e), e;
}
function C(e, t, n, s, l, i) {
  return To(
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
function xt(e, t, n, s, l) {
  return To(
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
function Dn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function en(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ao = ({ key: e }) => e ?? null, ts = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ee(e) || /* @__PURE__ */ Ve(e) || fe(e) ? { i: it, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, l = null, i = e === ce ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ao(t),
    ref: t && ts(t),
    scopeId: Qi,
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
    ctx: it
  };
  return r ? (us(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Ee(n) ? 8 : 16), In > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  ot && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && ot.push(a), a;
}
const Z = Ra;
function Ra(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === ao) && (e = Ge), Dn(e)) {
    const r = qt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && us(r, n), In > 0 && !i && ot) {
      const a = r.shapeFlag & 6 ? ot.indexOf(e) : -1;
      a > -1 ? ot[a] = r : ot.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (qa(e) && (e = e.__vccOpts), t) {
    t = Ia(t);
    let { class: r, style: a } = t;
    r && !Ee(r) && (t.class = ze(r)), we(a) && (/* @__PURE__ */ ml(a) && !ie(a) && (a = Ie({}, a)), t.style = $t(a));
  }
  const o = Ee(e) ? 1 : $o(e) ? 128 : xs(e) ? 64 : we(e) ? 4 : fe(e) ? 2 : 0;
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
function Ia(e) {
  return e ? /* @__PURE__ */ ml(e) ? Ie({}, e) : yo(e) ? Ie({}, e[Ro] || e) : e : null;
}
function qt(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: a } = e, m = t ? ja(l || {}, t) : l, h = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: m,
    key: m && Ao(m),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? ie(i) ? i.concat(ts(t)) : [i, ts(t)] : ts(t)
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
    patchFlag: t && e.type !== ce ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && qt(e.ssContent),
    ssFallback: e.ssFallback && qt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && ln(
    h,
    a.clone(h)
  ), h;
}
function re(e = " ", t = 0) {
  return Z($s, null, e, t);
}
function Da(e, t) {
  const n = Z(En, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (x(), xt(Ge, null, e)) : Z(Ge, null, e);
}
function _t(e) {
  return e == null || typeof e == "boolean" ? Z(Ge) : ie(e) ? Z(
    ce,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Dn(e) ? kt(e) : Z($s, null, String(e));
}
function kt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : qt(e);
}
function us(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ie(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), us(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !yo(t) ? t._ctx = it : l === 3 && it && (it.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (fe(t)) {
    if (s & 65) {
      us(e, { default: t });
      return;
    }
    t = { default: t, _ctx: it }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [re(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ja(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = ze([t.class, s.class]));
      else if (l === "style")
        t.style = $t([t.style, s.style]);
      else if (hs(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(ie(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !vs(l) && (t[l] = o);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function gt(e, t, n, s = null) {
  dt(e, t, 7, [
    n,
    s
  ]);
}
const Fa = /* @__PURE__ */ fo();
let Eo = 0;
function Na() {
  return Eo;
}
function Va(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Fa, i = {
    uid: Eo++,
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
    scope: new Ai(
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
    propsOptions: _o(s, l),
    emitsOptions: po(s, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Me,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Me,
    data: Me,
    props: Me,
    attrs: Me,
    slots: Me,
    refs: Me,
    setupState: Me,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ma.bind(null, i), e.ce && e.ce(i), i;
}
let qe = null;
const Lo = () => qe || it;
let cs, jn;
{
  const e = ys(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((o) => o(i)) : l[0](i);
    };
  };
  cs = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => qe = n
  ), jn = t(
    "__VUE_SSR_SETTERS__",
    (n) => Fn = n
  );
}
const Un = (e) => {
  const t = qe;
  return cs(e), e.scope.on(), () => {
    e.scope.off(), cs(t);
  };
}, Ul = () => {
  qe && qe.scope.off(), cs(null);
};
function Po(e) {
  return e.vnode.shapeFlag & 4;
}
let Fn = !1;
function Ha(e, t = !1, n = !1) {
  t && jn(t);
  const { props: s, children: l } = e.vnode, i = Po(e);
  wa(e, s, i, t), $a(e, l, n || t);
  const o = i ? Ba(e, t) : void 0;
  return t && jn(!1), o;
}
function Ba(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ra);
  const { setup: s } = n;
  if (s) {
    Tt();
    const l = e.setupContext = s.length > 1 ? Ka(e) : null, i = Un(e), o = Bn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = wi(o);
    if (At(), i(), (r || e.sp) && !Mn(e) && oo(e), r) {
      if (o.then(Ul, Ul), t)
        return o.then((a) => {
          jn(!0);
          try {
            Kl(e, a, t);
          } finally {
            jn(!1);
          }
        }).catch((a) => {
          ks(a, e, 0, void 0, !0), e.ssrRender = (m, h) => h("<!---->");
        });
      e.asyncDep = o;
    } else
      Kl(e, o);
  } else
    Oo(e);
}
function Kl(e, t, n) {
  fe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : we(t) && (e.setupState = zi(t)), Oo(e);
}
function Oo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || St);
  {
    const l = Un(e);
    Tt();
    try {
      aa(e);
    } finally {
      At(), l();
    }
  }
}
const Ro = /* @__PURE__ */ Symbol(), Ua = {
  get(e, t) {
    return Ue(e, "get", ""), t === Ro ? e : e[t];
  }
};
function Ka(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ua),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ms(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(zi(Tr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Tn)
        return Tn[n](e);
    },
    has(t, n) {
      return n in t || n in Tn;
    }
  })) : e.proxy;
}
function Wa(e, t = !0) {
  return fe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function qa(e) {
  return fe(e) && "__vccOpts" in e;
}
const Pe = (e, t) => /* @__PURE__ */ Pr(e, t, Fn);
function fs(e, t, n) {
  try {
    as(-1);
    const s = arguments.length;
    return s === 2 ? we(t) && !ie(t) ? Dn(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Dn(n) && (n = [n]), Z(e, t, n));
  } finally {
    as(1);
  }
}
const za = "3.5.48";
let sl;
const Wl = typeof window < "u" && window.trustedTypes;
if (Wl)
  try {
    sl = /* @__PURE__ */ Wl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Io = sl ? (e) => sl.createHTML(e) : (e) => e, Ga = "http://www.w3.org/2000/svg", Ja = "http://www.w3.org/1998/Math/MathML", Pt = typeof document < "u" ? document : null, ql = Pt && /* @__PURE__ */ Pt.createElement("template"), Ya = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? Pt.createElementNS(Ga, e) : t === "mathml" ? Pt.createElementNS(Ja, e) : n ? Pt.createElement(e, { is: n }) : Pt.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => Pt.createTextNode(e),
  createComment: (e) => Pt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Pt.querySelector(e),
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
      ql.innerHTML = Io(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = ql.content;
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
}, Ht = "transition", yn = "animation", Nn = /* @__PURE__ */ Symbol("_vtc"), Do = {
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
}, Xa = /* @__PURE__ */ Ie(
  {},
  no,
  Do
), Za = (e) => (e.displayName = "Transition", e.props = Xa, e), zl = /* @__PURE__ */ Za(
  (e, { slots: t }) => fs(qr, Qa(e), t)
), Yt = (e, t = []) => {
  ie(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Gl = (e) => e ? ie(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Qa(e) {
  const t = {};
  for (const I in e)
    I in Do || (t[I] = e[I]);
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
    appearActiveClass: m = o,
    appearToClass: h = r,
    leaveFromClass: g = `${n}-leave-from`,
    leaveActiveClass: w = `${n}-leave-active`,
    leaveToClass: F = `${n}-leave-to`
  } = e, O = eu(l), j = O && O[0], R = O && O[1], {
    onBeforeEnter: G,
    onEnter: P,
    onEnterCancelled: X,
    onLeave: S,
    onLeaveCancelled: U,
    onBeforeAppear: D = G,
    onAppear: Y = P,
    onAppearCancelled: z = X
  } = t, H = (I, se, de, Te) => {
    I._enterResolve = void 0, I._enterCancelled = Te, Xt(I, se ? h : r), Xt(I, se ? m : o), de && de();
  }, W = (I, se) => {
    I._leaveResolve = void 0, I._isLeaving = !1, Xt(I, g), Xt(I, F), Xt(I, w), se && se();
  }, K = (I) => (se, de) => {
    const Te = I ? Y : P, oe = () => {
      se._enterResolve === oe && H(se, I, de);
    };
    se._enterResolve = oe, Yt(Te, [se, oe]), Jl(() => {
      Xt(se, I ? a : i), se._enterResolve === oe && (Lt(se, I ? h : r), Gl(Te) || Yl(se, s, j, oe));
    });
  };
  return Ie(t, {
    onBeforeEnter(I) {
      Yt(G, [I]), Lt(I, i), Lt(I, o);
    },
    onBeforeAppear(I) {
      Yt(D, [I]), Lt(I, a), Lt(I, m);
    },
    onEnter: K(!1),
    onAppear: K(!0),
    onLeave(I, se) {
      I._isLeaving = !0;
      const de = () => {
        I._leaveResolve === de && W(I, se);
      };
      I._leaveResolve = de, Lt(I, g), I._enterCancelled ? (Lt(I, w), Ql(I)) : (Ql(I), Lt(I, w)), Jl(() => {
        I._leaveResolve === de && (Xt(I, g), Lt(I, F), Gl(S) || Yl(I, s, R, de));
      }), Yt(S, [I, de]);
    },
    onEnterCancelled(I) {
      H(I, !1, void 0, !0), Yt(X, [I]);
    },
    onAppearCancelled(I) {
      H(I, !0, void 0, !0), Yt(z, [I]);
    },
    onLeaveCancelled(I) {
      W(I), Yt(U, [I]);
    }
  });
}
function eu(e) {
  if (e == null)
    return null;
  if (we(e))
    return [js(e.enter), js(e.leave)];
  {
    const t = js(e);
    return [t, t];
  }
}
function js(e) {
  return er(e);
}
function Lt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Nn] || (e[Nn] = /* @__PURE__ */ new Set())).add(t);
}
function Xt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Nn];
  n && (n.delete(t), n.size || (e[Nn] = void 0));
}
function Jl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let tu = 0;
function Yl(e, t, n, s) {
  const l = e._endId = ++tu, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: a } = nu(e, t);
  if (!o)
    return s();
  const m = o + "end";
  let h = 0;
  const g = () => {
    e.removeEventListener(m, w), i();
  }, w = (F) => {
    F.target === e && ++h >= a && g();
  };
  setTimeout(() => {
    h < a && g();
  }, r + 1), e.addEventListener(m, w);
}
function nu(e, t) {
  const n = window.getComputedStyle(e), s = (O) => (n[O] || "").split(", "), l = s(`${Ht}Delay`), i = s(`${Ht}Duration`), o = Xl(l, i), r = s(`${yn}Delay`), a = s(`${yn}Duration`), m = Xl(r, a);
  let h = null, g = 0, w = 0;
  t === Ht ? o > 0 && (h = Ht, g = o, w = i.length) : t === yn ? m > 0 && (h = yn, g = m, w = a.length) : (g = Math.max(o, m), h = g > 0 ? o > m ? Ht : yn : null, w = h ? h === Ht ? i.length : a.length : 0);
  const F = h === Ht && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ht}Property`).toString()
  );
  return {
    type: h,
    timeout: g,
    propCount: w,
    hasTransform: F
  };
}
function Xl(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Zl(n) + Zl(e[s])));
}
function Zl(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Ql(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function su(e, t, n) {
  const s = e[Nn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ds = /* @__PURE__ */ Symbol("_vod"), jo = /* @__PURE__ */ Symbol("_vsh"), lu = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ds] = iu(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : bn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), bn(e, !0), s.enter(e)) : s.leave(e, () => {
      bn(e, !1);
    }) : bn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    bn(e, t);
  }
};
function bn(e, t) {
  e.style.display = t ? e[ds] : "none", e[jo] = !t;
}
let Gn;
function iu(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (Fo(Gn || (Gn = document.createElement("div")), null, s), n = Gn.style.display, Gn.style.cssText = ""), n === "none" ? "" : n;
}
const ou = /* @__PURE__ */ Symbol(""), ru = /(?:^|;)\s*display\s*:/;
function Fo(e, t, n) {
  const s = e.style, l = Ee(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (Ee(t))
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
      r != null ? uu(
        e,
        o,
        !Ee(t) && t ? t[o] : void 0,
        r
      ) || wn(s, o, r) : wn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[ou];
      o && (n += ";" + o), s.cssText = n, i = ru.test(n);
    }
  } else t && e.removeAttribute("style");
  ds in e && ((!l || t !== n) && (e[ds] = i ? s.display : ""), e[jo] && (s.display = "none"));
}
const Jn = /\s*!important$/;
function wn(e, t, n) {
  if (ie(n))
    n.forEach((s) => wn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Jn.test(n) ? e.setProperty(t, n.replace(Jn, ""), "important") : e.setProperty(t, n);
  else {
    const s = au(e, t);
    Jn.test(n) ? e.setProperty(
      zt(s),
      n.replace(Jn, ""),
      "important"
    ) : e[s] = n;
  }
}
const ei = ["Webkit", "Moz", "ms"], Fs = {};
function au(e, t) {
  const n = Fs[t];
  if (n)
    return n;
  let s = et(t);
  if (s !== "filter" && s in e)
    return Fs[t] = s;
  s = gs(s);
  for (let l = 0; l < ei.length; l++) {
    const i = ei[l] + s;
    if (i in e)
      return Fs[t] = i;
  }
  return t;
}
function uu(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ee(s) && n === s;
}
const ti = "http://www.w3.org/1999/xlink";
function ni(e, t, n, s, l, i = or(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ti, t.slice(6, t.length)) : e.setAttributeNS(ti, t, n) : n == null || i && !$i(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Mt(n) ? String(n) : n
  );
}
function si(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Io(n) : n);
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
    r === "boolean" ? n = $i(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
function cu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const li = /* @__PURE__ */ Symbol("_vei");
function fu(e, t, n, s, l = null) {
  const i = e[li] || (e[li] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = hu(t);
    if (s) {
      const m = i[t] = gu(
        s,
        l
      );
      Ut(e, r, m, a);
    } else o && (cu(e, r, o, a), i[t] = void 0);
  }
}
const du = /(Once|Passive|Capture)$/, pu = /^on:?(?:Once|Passive|Capture)$/;
function hu(e) {
  let t, n;
  for (; (n = e.match(du)) && !pu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let Ns = 0;
const vu = /* @__PURE__ */ Promise.resolve(), mu = () => Ns || (vu.then(() => Ns = 0), Ns = Date.now());
function gu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (ie(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const m = o[a];
        m && dt(
          m,
          t,
          5,
          r
        );
      }
    } else
      dt(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = mu(), n;
}
const ii = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, yu = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? su(e, s, o) : t === "style" ? Fo(e, n, s) : hs(t) ? vs(t) || fu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : bu(e, t, s, o)) ? (si(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ni(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (_u(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ee(s))) ? si(e, et(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ni(e, t, s, o));
};
function bu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ii(t) && fe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return ii(t) && Ee(n) ? !1 : t in e;
}
function _u(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = et(t);
  return Array.isArray(n) ? n.some((l) => et(l) === s) : Object.keys(n).some((l) => et(l) === s);
}
const pn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ie(t) ? (n) => Qn(t, n) : t;
};
function ku(e) {
  e.target.composing = !0;
}
function oi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ct = /* @__PURE__ */ Symbol("_assign"), Yn = /* @__PURE__ */ Symbol("_initialValue");
function Vs(e, t, n) {
  return t && (e = e.trim()), n && (e = Hn(e)), e;
}
const ft = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Yn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Yn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Ct] = pn(l);
    const i = s || l.props && l.props.type === "number";
    Ut(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Ct](Vs(e.value, n, i));
    }), (n || i) && Ut(e, "change", () => {
      e.value = Vs(e.value, n, i);
    }), t || (Ut(e, "compositionstart", ku), Ut(e, "compositionend", oi), Ut(e, "change", oi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Yn];
    delete e[Yn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Ct](Vs(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[Ct] = pn(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Hn(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const m = e.getRootNode();
    (m instanceof Document || m instanceof ShadowRoot) && m.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a);
  }
}, wu = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ct] = pn(n), Ut(e, "change", () => {
      const s = e._modelValue, l = Vn(e), i = e.checked, o = e[Ct];
      if (ie(s)) {
        const r = ul(s, l), a = r !== -1;
        if (i && !a)
          o(s.concat(l));
        else if (!i && a) {
          const m = [...s];
          m.splice(r, 1), o(m);
        }
      } else if (Ft(s)) {
        const r = new Set(s);
        i ? r.add(l) : r.delete(l), o(r);
      } else
        o(No(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ri,
  beforeUpdate(e, t, n) {
    e[Ct] = pn(n), ri(e, t, n);
  }
};
function ri(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (ie(t))
    l = ul(t, s.props.value) > -1;
  else if (Ft(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = Nt(t, No(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const xu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, Ut(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? Hn(Vn(a)) : Vn(a)
      ), i = e.multiple, o = i ? Ft(e._modelValue) ? new Set(l) : l : l[0], r = e._pendingValue = [
        i,
        i ? ie(o) ? l.slice() : l : o
      ];
      try {
        e[Ct](o);
      } finally {
        Dt(() => {
          e._pendingValue === r && (e._pendingValue = void 0);
        });
      }
    }), e[Ct] = pn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    ai(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Ct] = pn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !Cu(t, s[1], s[0])) && ai(e, t, n);
  }
};
function Cu(e, t, n) {
  if (!n || ie(e)) return Nt(e, t);
  if (Ft(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function ai(e, t, n = !1) {
  const s = e.multiple, l = ie(t);
  if (!(s && !l && !Ft(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], a = Vn(r);
      if (s)
        if (l) {
          const m = typeof a;
          m === "string" || m === "number" ? r.selected = t.some((h) => String(h) === String(a)) : r.selected = ul(t, a) > -1;
        } else
          r.selected = t.has(a) || n && typeof a == "string" && t.has(Hn(a));
      else if (Nt(Vn(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Vn(e) {
  return "_value" in e ? e._value : e.value;
}
function No(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Su = ["ctrl", "shift", "alt", "meta"], $u = {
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
  exact: (e, t) => Su.some((n) => e[`${n}Key`] && !t.includes(n))
}, We = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = $u[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Mu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Xn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = zt(o.key);
    if (t.some(
      (a) => a === r || Mu[a] === r
    ))
      return e(o);
  });
}, Tu = /* @__PURE__ */ Ie({ patchProp: yu }, Ya);
let ui;
function Au() {
  return ui || (ui = Ta(Tu));
}
const Eu = ((...e) => {
  const t = Au().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Pu(s);
    if (!l) return;
    const i = t._component;
    !fe(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, Lu(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function Lu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Pu(e) {
  return Ee(e) ? document.querySelector(e) : e;
}
const ci = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ou = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Ru = (e) => {
  const t = Ou(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Iu = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Zn = {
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
const Du = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: a }) => fs(
  "svg",
  {
    ...Zn,
    width: e || Zn.width,
    height: e || Zn.height,
    stroke: s || Zn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Iu(
      "lucide",
      ...i ? [`lucide-${ci(Ru(i))}-icon`, `lucide-${ci(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((m) => fs(...m)), ...a.default ? [a.default()] : []]
);
const he = (e, t) => (n, { slots: s }) => fs(
  Du,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const ju = he("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Hs = he("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const ll = he("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Fu = he("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Vo = he("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const il = he("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const ps = he("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const fi = he("eye-off", [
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
const Ho = he("file-box", [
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
const kl = he("folder-open", [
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
const Bo = he("image-plus", [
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
const Ku = he("layers", [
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
const di = he("library-big", [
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
const pi = he("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Wu = he("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const qu = he("minimize-2", [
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
const Bs = he("plus", [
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
const Uo = he("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Ko = he("terminal", [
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
}, dc = { key: 0 }, pc = { key: 1 }, hc = { class: "tools" }, vc = ["href"], mc = ["href"], gc = { class: "row" }, yc = { class: "row" }, bc = ["src"], _c = ["value"], kc = ["value"], wc = { class: "row" }, xc = { role: "alert" }, Cc = ["disabled"], Sc = /* @__PURE__ */ vn({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ q(), s = /* @__PURE__ */ q(!1), l = /* @__PURE__ */ q(""), i = /* @__PURE__ */ q(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Pe(() => o[t.firm.type || ""] || ""), m = Pe(() => Object.entries(t.firm.links || {}).filter(([, j]) => /^https?:\/\//i.test(j))), h = Pe(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = Pe(() => t.firm.aliases?.filter((j) => j !== t.title).join("  ·  "));
    function w() {
      const j = n.value.querySelector("form");
      j.reset(), j.elements.namedItem("desc").value = t.firm.desc || "", j.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = h.value, l.value = "", n.value.showModal();
    }
    async function F(j) {
      const R = j.target.files?.[0];
      if (!R) return;
      if (R.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const G = new FileReader();
      G.onload = () => {
        i.value = String(G.result), l.value = "";
      }, G.readAsDataURL(R);
    }
    async function O(j) {
      const R = new FormData(j.target), G = { desc: R.get("desc"), homepage: R.get("homepage") };
      i.value !== h.value && (G.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: P, revision: X } = t.firm, S = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: P, expected: X, patch: G }) });
        if (!S.ok) throw Error((await S.json()).error);
        location.reload();
      } catch (P) {
        l.value = String(P), s.value = !1;
      }
    }
    return (j, R) => (x(), C(ce, null, [
      u("section", oc, [
        e.background ? (x(), C("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, rc)) : te("", !0),
        u("div", ac, [
          h.value ? (x(), C("img", {
            key: 0,
            src: h.value,
            alt: ""
          }, null, 8, uc)) : (x(), C(ce, { key: 1 }, [
            re(N(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        u("div", null, [
          u("div", cc, [
            u("span", null, [
              R[2] || (R[2] = u("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (x(), C("span", fc, N(a.value), 1)) : te("", !0)
            ]),
            e.firm.revision ? (x(), C("button", {
              key: 0,
              class: "editFirm",
              onClick: w
            }, [
              Z(ee(Gu), { size: 14 }),
              R[3] || (R[3] = re(" 编辑资料", -1))
            ])) : te("", !0)
          ]),
          g.value ? (x(), C("small", dc, N(g.value), 1)) : te("", !0),
          e.firm.desc ? (x(), C("p", pc, N(e.firm.desc), 1)) : te("", !0),
          u("div", hc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (x(), C("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              R[4] || (R[4] = re("官网 ", -1)),
              Z(ee(ll), { size: 14 })
            ], 8, vc)) : te("", !0),
            (x(!0), C(ce, null, Ne(m.value.filter(([, G]) => G !== e.firm.homepage), ([G, P]) => (x(), C("a", {
              key: G,
              href: P,
              target: "_blank",
              rel: "noreferrer"
            }, [
              re(N(r[G] || G) + " ", 1),
              Z(ee(ll), { size: 14 })
            ], 8, mc))), 128))
          ])
        ])
      ]),
      u("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        u("form", {
          onSubmit: We(O, ["prevent"])
        }, [
          u("div", gc, [
            u("h2", null, N(e.title), 1),
            u("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: R[0] || (R[0] = (G) => n.value?.close())
            }, [
              Z(ee(jt))
            ])
          ]),
          u("div", yc, [
            i.value ? (x(), C("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, bc)) : te("", !0),
            u("label", null, [
              R[5] || (R[5] = re("厂商标志", -1)),
              u("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: F
              }, null, 32)
            ]),
            i.value ? (x(), C("button", {
              key: 1,
              type: "button",
              onClick: R[1] || (R[1] = (G) => i.value = "")
            }, "移除")) : te("", !0)
          ]),
          u("label", null, [
            R[6] || (R[6] = re("厂商简介", -1)),
            u("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, _c)
          ]),
          u("label", null, [
            R[7] || (R[7] = re("官网", -1)),
            u("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, kc)
          ]),
          u("div", wc, [
            u("output", xc, N(l.value), 1),
            u("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, Cc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), $c = ["src"], Mc = ["src", "alt"], Tc = {
  key: 2,
  class: "immersivePlaceholder"
}, Ac = ["inert"], Ec = { class: "immersiveActions" }, Lc = ["aria-label", "title", "aria-pressed"], Pc = ["inert", "disabled"], Oc = ["inert", "disabled"], Rc = ["inert"], Ic = { key: 0 }, Dc = ["inert"], jc = ["disabled"], Fc = ["disabled"], Nc = ["inert"], Vc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Hc = /* @__PURE__ */ vn({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(0), i = /* @__PURE__ */ q(1), o = /* @__PURE__ */ q(!1), r = /* @__PURE__ */ q(!1), a = /* @__PURE__ */ q(!1), m = /* @__PURE__ */ q("1600px"), h = /* @__PURE__ */ q(!0), g = /* @__PURE__ */ q(!1), w = /* @__PURE__ */ q(localStorage.getItem("gamevault-immersive-muted") === "true"), F = Pe(() => n.items[l.value]), O = (V) => n.original && V.original || V.title, j = Pe(() => {
      if (!F.value) return "";
      const V = F.value.original;
      return V && V !== O(F.value) ? V : F.value.dev || "";
    }), R = (V) => V.art || V.cover || "", G = (V) => String(V).padStart(2, "0"), P = Pe(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let X, S = null, U = !1, D = 0;
    const Y = globalThis;
    function z() {
      g.value || (h.value = !0, clearTimeout(X), X = setTimeout(() => {
        h.value = !1;
      }, 3200));
    }
    function H() {
      g.value = h.value, h.value = !g.value, g.value ? clearTimeout(X) : z();
    }
    function W() {
      if (w.value || document.hidden) return null;
      try {
        const V = Y.__gvAudio;
        (!V || V.state === "closed") && (Y.__gvAudio = new AudioContext());
        const B = Y.__gvAudio;
        return B.state === "suspended" && B.resume(), B;
      } catch {
        return null;
      }
    }
    function K(V, B, pe, Fe = 0) {
      const ke = W();
      if (!ke) return;
      const _ = ke.currentTime + Fe, c = ke.createOscillator(), p = ke.createGain();
      c.type = "sine", c.frequency.setValueAtTime(V, _), p.gain.setValueAtTime(1e-4, _), p.gain.exponentialRampToValueAtTime(pe, _ + 0.018), p.gain.exponentialRampToValueAtTime(1e-4, _ + B), c.connect(p).connect(ke.destination), c.start(_), c.stop(_ + B + 0.02);
    }
    function I() {
      const V = W();
      if (!V) return;
      const B = Math.floor(V.sampleRate * 0.16), pe = V.createBuffer(1, B, V.sampleRate), Fe = pe.getChannelData(0);
      for (let y = 0; y < B; y++) Fe[y] = (Math.random() * 2 - 1) * (1 - y / B);
      const ke = V.createBufferSource(), _ = V.createBiquadFilter(), c = V.createGain(), p = V.currentTime;
      ke.buffer = pe, _.type = "bandpass", _.Q.value = 0.7, _.frequency.setValueAtTime(i.value > 0 ? 520 : 760, p), _.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, p + 0.15), c.gain.setValueAtTime(1e-4, p), c.gain.exponentialRampToValueAtTime(0.018, p + 0.025), c.gain.exponentialRampToValueAtTime(1e-4, p + 0.16), ke.connect(_).connect(c).connect(V.destination), ke.start(p), K(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function se() {
      w.value = !w.value, localStorage.setItem("gamevault-immersive-muted", String(w.value)), w.value || K(330, 0.16, 0.018), z();
    }
    function de(V) {
      if (!F.value || V.getAttribute("src") !== R(F.value)) return;
      const B = V.naturalWidth / V.naturalHeight, pe = innerWidth / innerHeight;
      r.value = V.naturalWidth >= 1280 && V.naturalHeight >= 720 && B > 1.35 && B < 2.25 && Math.abs(B - pe) < 0.55, r.value || (m.value = V.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, V.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function Te(V) {
      !F.value || V.getAttribute("src") !== R(F.value) || (a.value = !0, r.value = !1, o.value = !0);
    }
    function oe(V) {
      const B = Math.min(n.items.length - 1, Math.max(0, l.value + V));
      B !== l.value && (i.value = V > 0 ? 1 : -1, o.value = !1, a.value = !1, l.value = B, I(), z());
    }
    function ue(V) {
      V.button === 0 && (S = { x: V.clientX, y: V.clientY }), z();
    }
    function le(V) {
      if (!S) return;
      const B = V.clientX - S.x, pe = V.clientY - S.y;
      U = Math.abs(B) > 55 && Math.abs(B) > Math.abs(pe), U && oe(B < 0 ? 1 : -1), S = null;
    }
    function me() {
      if (U) {
        U = !1;
        return;
      }
      H();
    }
    function $e(V) {
      const B = Math.abs(V.deltaX) > Math.abs(V.deltaY) ? V.deltaX : V.deltaY;
      Math.abs(B) < 3 || performance.now() - D < 380 || (D = performance.now(), oe(B > 0 ? 1 : -1), z());
    }
    function ge() {
      F.value && (location.hash = F.value.url);
    }
    function Ce(V) {
      const B = V.key.toLowerCase();
      if (B === "h") {
        V.preventDefault(), H();
        return;
      }
      if (B === "m") {
        V.preventDefault(), se();
        return;
      }
      if (V.key === "Enter" && !V.target.closest("button")) {
        V.preventDefault(), ge();
        return;
      }
      z();
    }
    async function He() {
      l.value = 0, i.value = 1, o.value = !1, a.value = !1, g.value = !1, h.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Dt();
      const V = s.value?.querySelector(".immersiveArt");
      V?.complete && V.naturalWidth && de(V), z(), K(220, 0.24, 0.012), K(330, 0.28, 9e-3, 0.055);
    }
    function Ke() {
      clearTimeout(X), g.value = !1, h.value = !0;
      const V = Y.__gvAudio;
      V?.state === "running" && V.suspend();
    }
    return sn(() => n.items, () => {
      l.value = 0, s.value?.close();
    }), sn(l, async () => {
      await Dt(), requestAnimationFrame(() => {
        (!F.value || !R(F.value)) && (o.value = !0);
      });
    }), yl(() => {
      clearTimeout(X);
      const V = Y.__gvAudio;
      V?.state === "running" && V.suspend();
    }), t({ open: He }), (V, B) => (x(), C("dialog", {
      class: ze(["shelf immersive", { interfaceHidden: !h.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: $t({ "--contain-width": m.value }),
      "aria-label": "全屏浏览",
      onWheel: We($e, ["prevent"]),
      onKeydown: [
        B[7] || (B[7] = Xn(We((pe) => oe(-1), ["prevent"]), ["left"])),
        B[8] || (B[8] = Xn(We((pe) => oe(1), ["prevent"]), ["right"])),
        B[9] || (B[9] = Xn(We((pe) => oe(-e.items.length), ["prevent"]), ["home"])),
        B[10] || (B[10] = Xn(We((pe) => oe(e.items.length), ["prevent"]), ["end"])),
        Ce
      ],
      onPointermove: z,
      onPointerdown: ue,
      onPointerup: le,
      onPointercancel: B[11] || (B[11] = (pe) => /* @__PURE__ */ Ve(S) ? S.value = null : S = null),
      onClose: Ke
    }, [
      F.value ? (x(), C(ce, { key: 0 }, [
        u("div", {
          class: "immersiveWorld",
          onClick: me
        }, [
          Z(zl, { name: P.value }, {
            default: Xs(() => [
              (x(), C("div", {
                class: "immersiveScene",
                key: F.value.url
              }, [
                R(F.value) && !a.value ? (x(), C("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: R(F.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, $c)) : te("", !0),
                R(F.value) && !a.value ? (x(), C("img", {
                  key: 1,
                  class: ze(["immersiveArt", { loaded: o.value }]),
                  src: R(F.value),
                  alt: O(F.value),
                  draggable: "false",
                  onLoad: B[0] || (B[0] = (pe) => de(pe.target)),
                  onError: B[1] || (B[1] = (pe) => Te(pe.target))
                }, null, 42, Mc)) : (x(), C("div", Tc, N(O(F.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        B[17] || (B[17] = u("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        B[18] || (B[18] = u("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        u("header", {
          class: "immersiveTop chrome",
          inert: !h.value
        }, [
          u("div", Ec, [
            u("button", {
              class: "soundButton",
              "aria-label": w.value ? "开启音效" : "静音",
              title: w.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": w.value,
              onClick: We(se, ["stop"])
            }, [
              w.value ? (x(), xt(ee(sc), { key: 0 })) : (x(), xt(ee(nc), { key: 1 }))
            ], 8, Lc),
            u("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: B[2] || (B[2] = (pe) => s.value?.close())
            }, [
              B[12] || (B[12] = re("返回收藏", -1)),
              Z(ee(jt))
            ])
          ])
        ], 8, Ac),
        u("button", {
          class: "edgeStep previous chrome",
          inert: !h.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: B[3] || (B[3] = We((pe) => oe(-1), ["stop"]))
        }, [
          Z(ee(il))
        ], 8, Pc),
        u("button", {
          class: "edgeStep next chrome",
          inert: !h.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: B[4] || (B[4] = We((pe) => oe(1), ["stop"]))
        }, [
          Z(ee(ps))
        ], 8, Oc),
        Z(zl, {
          name: P.value,
          mode: "out-in"
        }, {
          default: Xs(() => [
            (x(), C("section", {
              class: "immersiveCaption chrome",
              key: F.value.url,
              inert: !h.value,
              "aria-live": "polite"
            }, [
              u("h1", null, N(O(F.value)), 1),
              j.value ? (x(), C("p", Ic, N(j.value), 1)) : te("", !0),
              u("button", {
                class: "enterWork",
                onClick: ge
              }, [
                B[13] || (B[13] = u("i", null, null, -1)),
                B[14] || (B[14] = u("span", null, "查看详情", -1)),
                Z(ee(ll))
              ])
            ], 8, Rc))
          ]),
          _: 1
        }, 8, ["name"]),
        u("aside", {
          class: "immersiveChapter chrome",
          inert: !h.value
        }, [
          u("div", null, [
            u("strong", null, N(G(l.value + 1)), 1),
            u("span", null, "/ " + N(G(e.items.length)), 1)
          ]),
          u("footer", null, [
            u("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: B[5] || (B[5] = (pe) => oe(-1))
            }, [
              Z(ee(il))
            ], 8, jc),
            u("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: B[6] || (B[6] = (pe) => oe(1))
            }, [
              Z(ee(ps))
            ], 8, Fc)
          ])
        ], 8, Dc),
        u("footer", {
          class: "immersiveFooter chrome",
          inert: !h.value
        }, [
          B[15] || (B[15] = u("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          u("div", Vc, [
            u("i", {
              style: $t({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          B[16] || (B[16] = u("div", { class: "immersiveHints" }, [
            u("span", null, [
              u("kbd", null, "H"),
              re("隐藏界面")
            ]),
            u("span", null, [
              u("kbd", null, "M"),
              re("静音")
            ]),
            u("span", null, [
              u("kbd", null, "Esc"),
              re("返回")
            ])
          ], -1))
        ], 8, Nc)
      ], 64)) : te("", !0)
    ], 38));
  }
}), Bc = { class: "viewerTop" }, Uc = { "aria-live": "polite" }, Kc = ["disabled"], Wc = { key: 1 }, qc = ["disabled"], zc = { class: "viewerBody" }, Gc = { key: 0 }, Jc = ["src", "alt"], Yc = ["aria-current", "onClick"], Xc = ["src", "alt"], Zc = /* @__PURE__ */ vn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ q(), s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q(), o = /* @__PURE__ */ un([]), r = /* @__PURE__ */ q(0), a = /* @__PURE__ */ q(""), m = /* @__PURE__ */ q(!1), h = Pe(() => o.value[r.value]), g = /* @__PURE__ */ q(1), w = /* @__PURE__ */ q(0), F = /* @__PURE__ */ q(0);
    let O, j;
    function R() {
      g.value = 1, w.value = 0, F.value = 0, j = void 0;
    }
    function G(H, W) {
      const K = l.value, I = s.value;
      if (!K || !I) return;
      const se = (de, Te) => Math.sign(de) * Math.min(Math.abs(de), Math.max(0, Te / 2));
      w.value = se(H, K.clientWidth * g.value - I.clientWidth), F.value = se(W, K.clientHeight * g.value - I.clientHeight);
    }
    function P(H, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const K = s.value.getBoundingClientRect(), I = W ? W.clientX - K.left - K.width / 2 : 0, se = W ? W.clientY - K.top - K.height / 2 : 0, de = g.value;
      g.value = Math.max(1, Math.min(5, de + H)), G(I + (w.value - I) * g.value / de, se + (F.value - se) * g.value / de);
    }
    function X(H) {
      H.button || g.value === 1 || (s.value?.setPointerCapture(H.pointerId), j = { id: H.pointerId, x: H.clientX - w.value, y: H.clientY - F.value });
    }
    function S() {
      j = void 0;
    }
    function U(H) {
      j?.id === H.pointerId && G(H.clientX - j.x, H.clientY - j.y);
    }
    async function D(H) {
      o.value.length && (r.value = (H + o.value.length) % o.value.length, R(), m.value = !1, O(r.value), await Dt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function Y(H, W, K, I) {
      a.value = H, o.value = W, O = I, D(K), n.value?.showModal();
    }
    function z(H) {
      if (H.key === "ArrowLeft") D(r.value - 1);
      else if (H.key === "ArrowRight") D(r.value + 1);
      else if (H.key === "+" || H.key === "=") P(0.5);
      else if (H.key === "-") P(-0.5);
      else if (H.key === "0") R();
      else return;
      H.preventDefault();
    }
    return t({ open: Y }), (H, W) => (x(), C("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: We(z, ["stop"]),
      onClose: W[8] || (W[8] = (K) => o.value = [])
    }, [
      u("div", Bc, [
        u("strong", null, N(a.value), 1),
        u("small", Uc, N(h.value?.label) + "　" + N(r.value + 1) + " / " + N(o.value.length), 1),
        u("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: W[0] || (W[0] = (K) => P(-0.5))
        }, [
          Z(ee(ic))
        ], 8, Kc),
        u("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: R
        }, [
          g.value === 1 ? (x(), xt(ee(Xu), { key: 0 })) : (x(), C("span", Wc, N(g.value) + "×", 1))
        ]),
        u("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: W[1] || (W[1] = (K) => P(0.5))
        }, [
          Z(ee(lc))
        ], 8, qc),
        u("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (K) => n.value?.close())
        }, [
          Z(ee(jt))
        ])
      ]),
      u("div", zc, [
        o.value.length > 1 ? (x(), C("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (K) => D(r.value - 1))
        }, [
          Z(ee(il))
        ])) : te("", !0),
        u("div", {
          ref_key: "stage",
          ref: s,
          class: ze(["stage", { magnified: g.value > 1 }]),
          onWheel: W[5] || (W[5] = We((K) => P(K.deltaY < 0 ? 0.5 : -0.5, K), ["prevent"])),
          onDblclick: W[6] || (W[6] = (K) => g.value === 1 ? P(1, K) : R()),
          onPointerdown: X,
          onPointermove: U,
          onLostpointercapture: S
        }, [
          m.value ? (x(), C("p", Gc, "图片无法加载")) : h.value ? (x(), C("img", {
            ref_key: "image",
            ref: l,
            key: h.value.url,
            src: h.value.url,
            alt: h.value.label,
            draggable: "false",
            style: $t({ transform: "translate(" + w.value + "px," + F.value + "px) scale(" + g.value + ")" }),
            onError: W[4] || (W[4] = (K) => m.value = !0)
          }, null, 44, Jc)) : te("", !0)
        ], 34),
        o.value.length > 1 ? (x(), C("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (K) => D(r.value + 1))
        }, [
          Z(ee(ps))
        ])) : te("", !0)
      ]),
      o.value.length > 1 ? (x(), C("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (x(!0), C(ce, null, Ne(o.value, (K, I) => (x(), C("button", {
          key: I,
          "aria-current": r.value === I,
          onClick: (se) => D(I)
        }, [
          u("img", {
            src: K.thumb,
            alt: K.label,
            loading: "lazy"
          }, null, 8, Xc)
        ], 8, Yc))), 128))
      ], 512)) : te("", !0)
    ], 544));
  }
}), Qc = { class: "impHead" }, ef = { key: 0 }, tf = { key: 1 }, nf = { key: 2 }, sf = { key: 3 }, lf = { key: 4 }, of = { key: 5 }, rf = ["disabled"], af = { class: "impBody" }, uf = { class: "impChoices" }, cf = { class: "impIcon" }, ff = { class: "impIcon" }, df = { class: "impIcon" }, pf = {
  key: 0,
  class: "impError",
  role: "alert"
}, hf = { class: "impProgress" }, vf = { class: "impProgressTop" }, mf = { class: "impBar" }, gf = {
  key: 0,
  class: "impCurrentName"
}, yf = { class: "impRows" }, bf = { class: "impRowMain" }, _f = {
  key: 0,
  class: "impBadge"
}, kf = {
  key: 1,
  class: "impBadge warn"
}, wf = { class: "impSummary" }, xf = { key: 0 }, Cf = { key: 1 }, Sf = {
  key: 2,
  class: "impCheck"
}, $f = { class: "impRows" }, Mf = ["onUpdate:modelValue", "aria-label"], Tf = { class: "impRowMain" }, Af = { class: "impPath" }, Ef = {
  key: 0,
  class: "impError"
}, Lf = { class: "impFoot" }, Pf = ["disabled"], Of = ["disabled"], Rf = { class: "impProgress" }, If = { class: "impProgressTop" }, Df = { class: "impBar" }, jf = { class: "impGameMeta" }, Ff = { class: "impForm" }, Nf = { class: "impCover" }, Vf = { class: "impPreview" }, Hf = ["src"], Bf = { class: "impFields" }, Uf = { class: "wide" }, Kf = { class: "wide" }, Wf = {
  key: 0,
  class: "impError",
  role: "alert"
}, qf = { class: "impFoot" }, zf = ["disabled"], Gf = ["disabled"], Jf = ["disabled"], Yf = { class: "impProgress" }, Xf = { class: "impProgressTop" }, Zf = { class: "impBar" }, Qf = { class: "impLead" }, ed = { class: "impDone" }, td = { class: "impDoneIcon" }, nd = { key: 0 }, sd = { key: 1 }, ld = /* @__PURE__ */ vn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q("choose"), o = /* @__PURE__ */ q("batch"), r = /* @__PURE__ */ q(""), a = /* @__PURE__ */ q([]), m = /* @__PURE__ */ q(0), h = /* @__PURE__ */ q(""), g = /* @__PURE__ */ q(""), w = /* @__PURE__ */ q(!1), F = /* @__PURE__ */ q(0), O = /* @__PURE__ */ q(0), j = /* @__PURE__ */ q(0), R = /* @__PURE__ */ q(!1), G = /* @__PURE__ */ q(""), P = /* @__PURE__ */ q(0), X = /* @__PURE__ */ q(0), S = /* @__PURE__ */ q("");
    let U = 0;
    const D = /* @__PURE__ */ _s({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), Y = /* @__PURE__ */ q(null), z = Pe(() => a.value.filter((f) => f.state === "ready")), H = Pe(() => a.value.filter((f) => f.state === "ready" && f.included)), W = Pe(() => a.value.filter((f) => f.state === "ready" && f.included)), K = Pe(() => W.value[P.value]), I = Pe(() => a.value.filter((f) => f.state === "existing").length), se = Pe(() => a.value.filter((f) => f.state === "error").length), de = Pe(() => a.value.length ? Math.round(m.value / a.value.length * 100) : 0), Te = Pe(() => H.value.length ? Math.round(X.value / H.value.length * 100) : 0);
    function oe() {
      U++, i.value = "choose", o.value = "batch", r.value = "", a.value = [], m.value = 0, h.value = "", g.value = "", w.value = !1, F.value = 0, O.value = 0, j.value = 0, R.value = !1, G.value = "", P.value = 0, X.value = 0, S.value = "", p();
    }
    function ue() {
      oe(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function le(f, d) {
      const k = await fetch("/api/import/" + f, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }), A = await k.json().catch(() => ({ error: "请求失败" }));
      if (!k.ok) throw Error(A.error || "请求失败");
      return A;
    }
    const me = (f) => [...new Set(f.split(/[\n,，、]/).map((d) => d.trim()).filter(Boolean))];
    async function $e(f) {
      if (n.desktop) {
        g.value = "";
        try {
          const d = await le("pick", { mode: f });
          if (!d.path) return;
          if (f === "root") {
            const k = await le("scan", { folder: d.path });
            if (!k.items.length) {
              g.value = k.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = k.root, a.value = k.items.map((A) => ({
              path: A.path,
              folder: A.folder,
              name: A.name,
              title_cn: A.title_cn,
              title_jp: A.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: A.id,
              registered: A.registered,
              state: A.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", a.value = [{
              path: d.path,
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
          await ge();
        } catch (d) {
          g.value = d.message || String(d);
        }
      }
    }
    async function ge() {
      i.value = "probing", m.value = 0, h.value = "", g.value = "";
      const f = ++U, d = a.value;
      for (let k = 0; k < d.length; k++) {
        if (f !== U) return;
        const A = d[k];
        if (A.state === "existing") {
          m.value = k + 1;
          continue;
        }
        h.value = A.name || A.path;
        try {
          const Q = await le("probe", { path: A.path });
          if (f !== U) return;
          Object.assign(A, Q), A.state = Q.registered ? "existing" : "ready", A.included = !Q.registered && (!!Q.exe || o.value === "single");
        } catch (Q) {
          if (f !== U) return;
          A.state = "error", A.error = Q.message, A.included = !1;
        }
        m.value = k + 1;
      }
      f === U && (h.value = "", o.value === "single" && d[0]?.state === "ready" ? Ke() : i.value = "detected");
    }
    function Ce() {
      U++, i.value = "choose", a.value = [], m.value = 0, h.value = "";
    }
    function He(f) {
      z.value.forEach((d) => d.included = f);
    }
    function Ke() {
      W.value.length && (P.value = 0, V(), S.value = "", i.value = "review");
    }
    function V() {
      const f = K.value;
      f && (D.title_cn = f.title_cn || f.name, D.title_jp = f.title_jp || "", D.dev = "", D.release = "", D.genres = "", D.desc = "", S.value = "", p());
    }
    function B() {
      if (P.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      P.value++, V();
    }
    function pe() {
      w.value || (O.value++, B());
    }
    function Fe() {
      const f = { title_cn: D.title_cn.trim() };
      D.title_jp.trim() && (f.title_jp = D.title_jp.trim()), D.dev.trim() && (f.dev = D.dev.trim()), D.release.trim() && (f.release = D.release.trim()), D.desc.trim() && (f.desc = D.desc.trim());
      const d = me(D.genres);
      return d.length && (f.genres = d), f;
    }
    async function ke() {
      const f = K.value;
      if (!(!f || w.value)) {
        if (!D.title_cn.trim()) {
          S.value = "请填写收藏标题";
          return;
        }
        w.value = !0, S.value = "";
        try {
          const d = await le("confirm", {
            path: f.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Fe(),
            cover: Y.value?.base64 || null
          });
          F.value++, R.value = !0, G.value = d.id, w.value = !1, B();
        } catch (d) {
          S.value = d.message || "导入失败", w.value = !1;
        }
      }
    }
    async function _() {
      const f = H.value;
      if (!f.length) return;
      i.value = "importing", X.value = 0, S.value = "", w.value = !0;
      let d = "";
      for (const k of f) {
        try {
          const A = await le("confirm", { path: k.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          F.value++, R.value = !0, d || (d = A.id);
        } catch {
          j.value++;
        }
        X.value++;
      }
      w.value = !1, G.value = d, i.value = "done";
    }
    function c(f) {
      const d = f.target, k = d.files?.[0];
      if (!k) return;
      if (k.size > 8 * 1024 * 1024) {
        S.value = "封面请小于 8 MB", d.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(k.type)) {
        S.value = "请选择 PNG、JPEG 或 WebP 图片", d.value = "";
        return;
      }
      const A = new FileReader();
      A.onerror = () => {
        S.value = "读取封面失败";
      }, A.onload = () => {
        const Q = String(A.result);
        Y.value = { base64: Q.split(",")[1], url: Q, name: k.name }, S.value = "";
      }, A.readAsDataURL(k), d.value = "";
    }
    function p() {
      Y.value = null, l.value && (l.value.value = "");
    }
    function y() {
      if (w.value) return;
      const f = R.value;
      oe(), R.value = f;
    }
    function L() {
      R.value ? (F.value === 1 && G.value && (location.hash = "#/game/" + encodeURIComponent(G.value)), location.reload()) : s.value?.close();
    }
    function $() {
      R.value && location.reload();
    }
    function E(f) {
      f.target !== s.value || w.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function v(f) {
      return f >= 1024 ? (f / 1024).toFixed(1) + " GB" : f.toFixed(f >= 100 ? 0 : 1) + " MB";
    }
    function b(f) {
      return f.folder || f.path;
    }
    return t({ open: ue }), (f, d) => (x(), C("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: $,
      onClick: E
    }, [
      u("div", Qc, [
        u("div", null, [
          d[14] || (d[14] = u("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (x(), C("small", ef, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (x(), C("small", tf, "选择要加入收藏的作品")) : i.value === "review" ? (x(), C("small", nf, "确认作品资料，可只填标题")) : i.value === "importing" ? (x(), C("small", sf, "正在写入收藏")) : i.value === "done" ? (x(), C("small", lf, "导入完成")) : (x(), C("small", of, "目录只读，资料保存在 GameVault"))
        ]),
        u("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: w.value,
          onClick: d[0] || (d[0] = (k) => s.value?.close())
        }, [
          Z(ee(jt))
        ], 8, rf)
      ]),
      u("div", af, [
        i.value === "choose" ? (x(), C(ce, { key: 0 }, [
          d[18] || (d[18] = u("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          u("div", uf, [
            u("button", {
              type: "button",
              class: "impChoice primary",
              onClick: d[1] || (d[1] = (k) => $e("root"))
            }, [
              u("span", cf, [
                Z(ee(Nu))
              ]),
              d[15] || (d[15] = u("span", null, [
                u("strong", null, "批量导入"),
                u("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              Z(ee(Hs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: d[2] || (d[2] = (k) => $e("folder"))
            }, [
              u("span", ff, [
                Z(ee(kl))
              ]),
              d[16] || (d[16] = u("span", null, [
                u("strong", null, "选择单个游戏文件夹"),
                u("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              Z(ee(Hs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: d[3] || (d[3] = (k) => $e("exe"))
            }, [
              u("span", df, [
                Z(ee(Ho))
              ]),
              d[17] || (d[17] = u("span", null, [
                u("strong", null, "选择 exe 可执行文件"),
                u("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              Z(ee(Hs))
            ])
          ]),
          g.value ? (x(), C("p", pf, N(g.value), 1)) : te("", !0)
        ], 64)) : i.value === "probing" ? (x(), C(ce, { key: 1 }, [
          u("div", hf, [
            u("div", vf, [
              u("span", null, "正在识别" + N(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              u("b", null, N(m.value) + " / " + N(a.value.length), 1)
            ]),
            u("div", mf, [
              u("i", {
                style: $t({ width: de.value + "%" })
              }, null, 4)
            ]),
            h.value ? (x(), C("p", gf, [
              Z(ee(pi), { class: "spin" }),
              u("span", null, N(h.value), 1)
            ])) : te("", !0)
          ]),
          u("div", yf, [
            (x(!0), C(ce, null, Ne(a.value, (k) => (x(), C("div", {
              key: k.path,
              class: ze(["impRow", k.state])
            }, [
              u("div", bf, [
                u("strong", null, N(k.name || k.path), 1),
                u("small", null, N(k.state === "pending" ? "等待识别" : k.state === "existing" ? "已在收藏" : k.state === "error" ? "识别失败" : (k.exe_name || "未找到主程序") + (k.size_mb ? " · " + v(k.size_mb) : "")), 1)
              ]),
              k.state === "existing" ? (x(), C("span", _f, "已有")) : k.state === "error" ? (x(), C("span", kf, "失败")) : te("", !0)
            ], 2))), 128))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: Ce
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (x(), C(ce, { key: 2 }, [
          u("div", wf, [
            u("span", null, [
              u("b", null, N(a.value.length), 1),
              d[19] || (d[19] = re(" 个文件夹", -1))
            ]),
            u("span", null, [
              u("b", null, N(z.value.length), 1),
              d[20] || (d[20] = re(" 部待确认", -1))
            ]),
            I.value ? (x(), C("span", xf, [
              u("b", null, N(I.value), 1),
              d[21] || (d[21] = re(" 部已在收藏", -1))
            ])) : te("", !0),
            se.value ? (x(), C("span", Cf, [
              u("b", null, N(se.value), 1),
              d[22] || (d[22] = re(" 个失败", -1))
            ])) : te("", !0),
            o.value === "batch" && z.value.length ? (x(), C("span", Sf, [
              u("button", {
                type: "button",
                onClick: d[4] || (d[4] = (k) => He(!0))
              }, "全选"),
              u("button", {
                type: "button",
                onClick: d[5] || (d[5] = (k) => He(!1))
              }, "全不选")
            ])) : te("", !0)
          ]),
          u("div", $f, [
            (x(!0), C(ce, null, Ne(a.value, (k) => (x(), C("label", {
              key: k.path,
              class: ze(["impRow", [k.state, { picked: k.included }]])
            }, [
              k.state === "ready" ? Ze((x(), C("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (A) => k.included = A,
                "aria-label": "选择 " + k.name
              }, null, 8, Mf)), [
                [wu, k.included]
              ]) : (x(), C("span", {
                key: 1,
                class: ze(["impBadge", { warn: k.state === "error" }])
              }, N(k.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              u("div", Tf, [
                u("strong", null, N(k.title_cn || k.name), 1),
                u("small", null, N(k.title_jp ? k.title_jp + " · " : "") + N(k.exe_name || (k.state === "error" ? k.error : "未找到主程序")) + N(k.size_mb ? " · " + v(k.size_mb) : ""), 1),
                u("small", Af, N(b(k)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (x(), C("p", Ef, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : te("", !0),
          u("div", Lf, [
            u("button", {
              type: "button",
              onClick: y
            }, "重新选择"),
            d[23] || (d[23] = u("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (x(), C("button", {
              key: 0,
              type: "button",
              disabled: !H.value.length,
              onClick: _
            }, "全部直接导入（" + N(H.value.length) + "）", 9, Pf)) : te("", !0),
            u("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: Ke
            }, "逐个确认导入（" + N(W.value.length) + "）", 9, Of)
          ])
        ], 64)) : i.value === "review" && K.value ? (x(), C(ce, { key: 3 }, [
          u("div", Rf, [
            u("div", If, [
              d[24] || (d[24] = u("span", null, "逐个确认", -1)),
              u("b", null, N(P.value + 1) + " / " + N(W.value.length), 1)
            ]),
            u("div", Df, [
              u("i", {
                style: $t({ width: Math.round(P.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          u("div", jf, [
            u("strong", null, N(K.value.name), 1),
            u("small", null, N(b(K.value)), 1),
            u("small", null, N(K.value.exe_name ? "主程序 " + K.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + N(K.value.size_mb ? " · " + v(K.value.size_mb) : ""), 1)
          ]),
          u("div", Ff, [
            u("div", Nf, [
              u("div", Vf, [
                Y.value ? (x(), C("img", {
                  key: 0,
                  src: Y.value.url,
                  alt: "封面预览"
                }, null, 8, Hf)) : (x(), C(ce, { key: 1 }, [
                  Z(ee(Bo)),
                  d[25] || (d[25] = u("span", null, "可选封面", -1))
                ], 64))
              ]),
              u("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: d[6] || (d[6] = (k) => l.value?.click())
              }, N(Y.value ? "更换封面" : "选择封面"), 1),
              Y.value ? (x(), C("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: p
              }, "移除")) : te("", !0),
              u("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: c
              }, null, 544),
              d[26] || (d[26] = u("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            u("div", Bf, [
              u("label", null, [
                d[27] || (d[27] = re("收藏标题", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[7] || (d[7] = (k) => D.title_cn = k),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ft, D.title_cn]
                ])
              ]),
              u("label", null, [
                d[28] || (d[28] = re("原文名", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[8] || (d[8] = (k) => D.title_jp = k),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ft, D.title_jp]
                ])
              ]),
              u("label", null, [
                d[29] || (d[29] = re("开发商", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[9] || (d[9] = (k) => D.dev = k),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ft, D.dev]
                ])
              ]),
              u("label", null, [
                d[30] || (d[30] = re("发售日期", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[10] || (d[10] = (k) => D.release = k),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ft, D.release]
                ])
              ]),
              u("label", Uf, [
                d[31] || (d[31] = re("类型", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (k) => D.genres = k),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ft, D.genres]
                ])
              ]),
              u("label", Kf, [
                d[32] || (d[32] = re("作品简介", -1)),
                Ze(u("textarea", {
                  "onUpdate:modelValue": d[12] || (d[12] = (k) => D.desc = k),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ft, D.desc]
                ])
              ])
            ])
          ]),
          S.value ? (x(), C("p", Wf, N(S.value), 1)) : te("", !0),
          u("div", qf, [
            u("button", {
              type: "button",
              disabled: w.value,
              onClick: pe
            }, "跳过这部", 8, zf),
            d[33] || (d[33] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "impGhost",
              disabled: w.value,
              onClick: d[13] || (d[13] = (k) => i.value = "detected")
            }, "返回列表", 8, Gf),
            u("button", {
              type: "button",
              class: "accent",
              disabled: w.value,
              onClick: ke
            }, N(w.value ? "导入中…" : "确认并导入"), 9, Jf)
          ])
        ], 64)) : i.value === "importing" ? (x(), C(ce, { key: 4 }, [
          u("div", Yf, [
            u("div", Xf, [
              d[34] || (d[34] = u("span", null, "正在导入收藏", -1)),
              u("b", null, N(X.value) + " / " + N(H.value.length), 1)
            ]),
            u("div", Zf, [
              u("i", {
                style: $t({ width: Te.value + "%" })
              }, null, 4)
            ])
          ]),
          u("p", Qf, [
            Z(ee(pi), { class: "spin" }),
            d[35] || (d[35] = re(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (x(), C(ce, { key: 5 }, [
          u("div", ed, [
            u("span", td, [
              Z(ee(Vo))
            ]),
            u("h3", null, "已导入 " + N(F.value) + " 部作品", 1),
            O.value || j.value ? (x(), C("p", nd, "跳过 " + N(O.value) + " 部" + N(j.value ? "，失败 " + j.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (x(), C("p", sd, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: y
            }, "继续导入"),
            d[36] || (d[36] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "accent",
              onClick: L
            }, "完成")
          ])
        ], 64)) : te("", !0)
      ])
    ], 544));
  }
}), id = { class: "termHead" }, od = { class: "termWindowActions" }, rd = ["aria-label", "title"], ad = { class: "termStatus" }, ud = { class: "termLive" }, cd = ["title"], fd = { class: "termScope" }, dd = ["title"], pd = ["disabled"], hd = ["disabled"], vd = ["disabled"], md = ["disabled"], gd = {
  key: 0,
  class: "termBoot"
}, yd = {
  key: 1,
  class: "termSetup"
}, bd = {
  key: 2,
  class: "termError"
}, _d = {
  key: 0,
  class: "termNotice"
}, kd = {
  key: 1,
  class: "imageCandidates",
  open: ""
}, wd = { class: "candidateGrid" }, xd = ["href"], Cd = ["src"], Sd = ["href"], $d = ["href"], Md = {
  key: 2,
  class: "termNotice"
}, Td = {
  key: 3,
  class: "termProgress"
}, Ad = {
  key: 4,
  class: "termTrace"
}, Ed = { key: 0 }, Ld = { class: "termGlyph" }, Pd = { class: "termDetail" }, Od = {
  key: 5,
  class: "termConfirm",
  role: "alert"
}, Rd = { key: 0 }, Id = ["disabled"], Dd = ["disabled"], jd = {
  key: 6,
  class: "termError",
  role: "alert"
}, Fd = {
  key: 7,
  class: "termDone"
}, Nd = ["disabled", "onClick"], Vd = ["disabled", "onClick"], Hd = { key: 2 }, Bd = {
  key: 3,
  class: "termHelp"
}, Ud = {
  key: 4,
  class: "termNotice"
}, Kd = {
  key: 5,
  class: "termError",
  role: "alert"
}, Wd = { class: "termComposer" }, qd = {
  key: 0,
  class: "termMenu",
  role: "listbox",
  "aria-label": "命令"
}, zd = ["aria-selected", "onClick"], Gd = { key: 0 }, Jd = {
  key: 1,
  class: "pictureTag"
}, Yd = { class: "termInput" }, Xd = ["disabled"], Zd = ["disabled", "title"], Qd = { class: "termHints" }, ep = ["disabled"], tp = ["disabled"], np = /* @__PURE__ */ vn({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ q(), o = /* @__PURE__ */ q(), r = /* @__PURE__ */ q(), a = /* @__PURE__ */ q(""), m = /* @__PURE__ */ q(null), h = /* @__PURE__ */ q();
    function g(M) {
      if (!(!M || c.value || P.value)) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(M.type) || M.size > 6e6) {
          S.value = "请选择不超过 6 MB 的 PNG、JPEG 或 WebP 图片。", E();
          return;
        }
        m.value = M, S.value = "", U.value = "", r.value?.focus();
      }
    }
    function w(M) {
      const T = M.clipboardData?.files[0];
      T && (M.preventDefault(), g(T));
    }
    function F(M) {
      return new Promise((T, J) => {
        const ne = new FileReader();
        ne.onload = () => T(String(ne.result).split(",")[1]), ne.onerror = () => J(Error("无法读取图片")), ne.readAsDataURL(M);
      });
    }
    function O(M) {
      return M.steps.filter((T) => T.name === "image_search").flatMap((T) => (T.result?.candidates || []).filter((ne) => /^https?:\/\//i.test(ne.source) && /^https?:\/\//i.test(ne.image))).slice(0, 8);
    }
    const j = /* @__PURE__ */ q([]), R = /* @__PURE__ */ q({ configured: !1, has_key: !1, base_url: "", model: "" }), G = /* @__PURE__ */ q(null), P = /* @__PURE__ */ q(!1), X = /* @__PURE__ */ q(!1), S = /* @__PURE__ */ q(""), U = /* @__PURE__ */ q(""), D = /* @__PURE__ */ q(!1), Y = /* @__PURE__ */ q(!1), z = /* @__PURE__ */ q(0), H = /* @__PURE__ */ q(""), W = /* @__PURE__ */ q([]);
    let K = 0, I = null, se = "";
    const de = {
      "/scan": "只读识别所选目录或 EXE",
      "/import": "导入所选作品",
      "/missing": "查看收藏缺少哪些资料",
      "/new": "开始新对话",
      "/clear": "清屏，保留上下文",
      "/undo": "撤销最近任务的改动",
      "/model": "查看当前模型",
      "/help": "查看快捷键与命令"
    }, Te = Object.keys(de), oe = /* @__PURE__ */ q(0), ue = /* @__PURE__ */ q(!1), le = /* @__PURE__ */ q(Math.min(23, Math.max(13, Number(localStorage.terminalFont) || 16))), me = Pe(() => {
      const M = a.value.trim();
      return !ue.value && M.startsWith("/") && !Te.includes(M) ? Te.filter((T) => T.startsWith(M)) : [];
    });
    sn(a, () => {
      oe.value = 0, ue.value = !1;
    }, { flush: "sync" });
    function $e(M) {
      a.value = M, r.value?.focus();
    }
    function ge() {
      le.value = 16, localStorage.terminalFont = "16";
    }
    function Ce(M) {
      if (!M.isComposing) {
        if (M.key === "Escape" && me.value.length) {
          M.preventDefault(), M.stopPropagation(), ue.value = !0;
          return;
        }
        !M.ctrlKey && !M.metaKey || (["=", "+", "-", "0"].includes(M.key) && (M.preventDefault(), M.stopPropagation(), le.value = M.key === "0" ? 16 : Math.max(13, Math.min(23, le.value + (M.key === "-" ? -1 : 1))), localStorage.terminalFont = String(le.value)), M.key.toLowerCase() === "c" && c.value && !window.getSelection()?.toString() && (M.preventDefault(), M.stopPropagation(), ve()));
      }
    }
    const He = {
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
    function Ke(M) {
      const T = M.steps.at(-1);
      if (!T) return "正在准备回复…";
      const J = [...M.steps].reverse().find((De) => De.status === "success");
      let ne = "";
      if (J) {
        const De = J.result;
        if (J.name === "web_search" && Array.isArray(De)) ne = "找到 " + De.length + " 条网页线索";
        else if (J.name === "web_fetch" && De?.title) ne = (De.notice ? "读到页面标题" : "已阅读") + "《" + String(De.title).slice(0, 54) + "》";
        else if (J.name === "import_scan" && typeof De?.total == "number") ne = "发现 " + De.total + " 个游戏目录";
        else if (J.name === "vault_missing") ne = "已检查收藏资料";
        else if (J.name === "import_probe") ne = De?.exe_name ? "找到主程序 " + De.exe_name : "暂未识别出主程序";
        else if (J.name === "import_confirm" && Array.isArray(De?.ids)) ne = "已导入 " + De.ids.length + " 部作品";
        else if (J.name === "vault_card" && De?.dry_run) ne = "已生成名片预览，尚未保存";
        else if (J.name === "find_game" && Array.isArray(De)) {
          const wl = De.filter((xl) => xl && !xl.error).length;
          ne = wl ? "找到 " + wl + " 个候选作品" : "暂时没有匹配的作品";
        }
      }
      const Be = T.status === "running" ? He[T.name] || "正在处理" + T.label : T.status === "error" ? "这一步没成功，正在检查原因" : "正在整理结果";
      return ne ? ne + "，" + Be : Be;
    }
    const V = /* @__PURE__ */ q(localStorage.aiTerminalSession || crypto.randomUUID());
    localStorage.aiTerminalSession = V.value;
    try {
      G.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      G.value = null;
    }
    try {
      W.value = JSON.parse(localStorage.aiTerminalHistory || "[]");
    } catch {
      W.value = [];
    }
    K = W.value.length;
    const B = Pe(() => j.value.at(-1) || null), pe = Pe(() => j.value.slice(z.value));
    function Fe() {
      return "aiTerminalJobs:" + V.value;
    }
    function ke() {
      try {
        const M = JSON.parse(localStorage.getItem(Fe()) || "[]");
        return Array.isArray(M) ? M.filter((T) => T && typeof T.id == "string").map((T) => ["queued", "running", "needs_confirmation"].includes(T.status) ? { ...T, status: "stopped", error: "应用已重启，任务已中断", confirmation: null } : T) : [];
      } catch {
        return [];
      }
    }
    function _() {
      try {
        localStorage.setItem(Fe(), JSON.stringify(pe.value.slice(-12)));
      } catch {
      }
    }
    sn(() => !P.value && !["queued", "running", "needs_confirmation"].includes(B.value?.status || ""), (M) => {
      M && i.value?.open && Dt(() => r.value?.focus({ preventScroll: !0 }));
    });
    const c = Pe(() => !!B.value && ["queued", "running", "needs_confirmation"].includes(B.value.status)), p = Pe(() => G.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[G.value.kind] + " · " + G.value.path : "当前收藏");
    async function y(M, T) {
      const J = await fetch("/api/assistant/" + M, T === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(T)
      }), ne = await J.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!J.ok) throw Error(ne.error || "助手请求失败");
      return ne;
    }
    async function L() {
      try {
        R.value = await y("status");
      } catch (M) {
        S.value = M.message;
      }
    }
    async function $() {
      try {
        let M = [];
        try {
          M = (await y("session?id=" + encodeURIComponent(V.value))).jobs || [];
        } catch {
        }
        const J = [...ke().filter((Be) => !M.some((De) => De.id === Be.id)), ...M].sort((Be, De) => String(Be.created_at || "").localeCompare(String(De.created_at || "")));
        j.value = J.slice(-12);
        const ne = H.value;
        z.value = ne ? j.value.findIndex((Be) => Be.id === ne) + 1 : 0, B.value && ["queued", "running", "needs_confirmation"].includes(B.value.status) && b(B.value.id), _(), await E();
      } catch (M) {
        S.value = M.message;
      }
    }
    async function E() {
      await Dt(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function v(M) {
      const T = j.value.findIndex((J) => J.id === M.id);
      T < 0 ? j.value.push(M) : j.value[T] = M, _();
    }
    async function b(M) {
      I && clearTimeout(I), se = M;
      try {
        const T = await y("job?id=" + encodeURIComponent(M));
        if (se !== M) return;
        const J = o.value, ne = !J || J.scrollHeight - J.scrollTop - J.clientHeight < 72;
        v(T), ne && await E(), ["queued", "running", "needs_confirmation"].includes(T.status) ? I = setTimeout(() => b(M), 600) : (T.changed.length && (Y.value = !0), i.value?.open && (document.activeElement === document.body || document.activeElement === i.value) && r.value?.focus());
      } catch (T) {
        se === M && (S.value = T.message);
      }
    }
    async function f() {
      S.value = "", U.value = "", i.value?.open || i.value?.showModal(), await Promise.all([L(), $()]), r.value?.focus();
    }
    function d() {
      H.value = B.value?.id || "", z.value = j.value.length, D.value = !1, U.value = "屏幕已清空；会话上下文仍保留。";
    }
    function k(M) {
      const T = G.value ? `${G.value.path}（${G.value.kind}）` : "";
      return M === "/import" ? `请导入当前作用域中的作品：${T}。先识别，再按受限流程导入，最后报告资料缺口。` : M === "/scan" ? `请只读扫描并识别当前作用域：${T}，先告诉我发现了什么，不要导入。` : M === "/missing" ? "请检查当前收藏的资料、封面和关联数据缺口，给出简洁报告。" : "";
    }
    async function A(M) {
      if (M === "/new") {
        Q();
        return;
      }
      if (M === "/clear") {
        d();
        return;
      }
      if (M === "/help") {
        D.value = !D.value, await E();
        return;
      }
      if (M === "/model") {
        U.value = R.value.configured ? `当前模型：${R.value.model} · ${R.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (M === "/undo") {
        await Le();
        return;
      }
      if (M.startsWith("/")) {
        if (!Te.includes(M)) {
          U.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(M) && !G.value) {
          U.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!R.value.configured) {
        U.value = "请先完成模型配置。";
        return;
      }
      const T = k(M) || M;
      P.value = !0, S.value = "", U.value = "", D.value = !1;
      try {
        const J = m.value ? await F(m.value) : void 0, ne = await y("run", { message: T, session_id: V.value, scope: G.value, image: J });
        m.value = null, await $(), await b(ne);
      } catch (J) {
        S.value = J.message;
      } finally {
        P.value = !1;
      }
    }
    function Q() {
      c.value || P.value || (m.value = null, localStorage.removeItem(Fe()), se = "", a.value = "", W.value = [], K = 0, localStorage.removeItem("aiTerminalHistory"), V.value = crypto.randomUUID(), localStorage.aiTerminalSession = V.value, j.value = [], H.value = "", z.value = 0, U.value = "已开始新会话", S.value = "", D.value = !1, r.value?.focus());
    }
    async function ae() {
      const M = a.value.trim() || (m.value ? "请识别这张截图中的游戏，给出线索，不要写入。" : "");
      if (!(!M || P.value || c.value)) {
        if (me.value.length) {
          $e(me.value[oe.value]);
          return;
        }
        W.value = [...W.value.filter((T) => T !== M), M].slice(-50), localStorage.aiTerminalHistory = JSON.stringify(W.value), K = W.value.length, a.value = "", await A(M), c.value || await E();
      }
    }
    async function ve() {
      if (B.value) {
        P.value = !0, S.value = "";
        try {
          v(await y("stop", { id: B.value.id })), U.value = "已请求停止；当前网络请求结束后生效。";
        } catch (M) {
          S.value = M.message;
        } finally {
          P.value = !1;
        }
      }
    }
    async function xe(M) {
      if (!c.value) {
        P.value = !0, S.value = "";
        try {
          const T = await y("retry", { id: M.id });
          await $(), await b(T);
        } catch (T) {
          S.value = T.message;
        } finally {
          P.value = !1;
        }
      }
    }
    async function _e(M) {
      if (B.value) {
        P.value = !0, S.value = "";
        try {
          v(await y("confirm", { id: B.value.id, approved: M })), b(B.value.id);
        } catch (T) {
          S.value = T.message;
        } finally {
          P.value = !1;
        }
      }
    }
    async function Le(M = B.value) {
      if (!c.value) {
        if (!M || !M.changed.length) {
          U.value = "这次任务没有可撤销的改动。";
          return;
        }
        if (window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
          P.value = !0, S.value = "";
          try {
            await y("undo", { id: M.id }), Y.value = !0, await $(), U.value = "本次任务的已记录改动已撤销。";
          } catch (T) {
            S.value = T.message;
          } finally {
            P.value = !1;
          }
        }
      }
    }
    async function Oe(M) {
      if (!(!s.desktop || c.value)) {
        S.value = "", U.value = "";
        try {
          const T = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: M }) }), J = await T.json();
          if (!T.ok) throw Error(J.error || "目录选择失败");
          if (!J.path) return;
          G.value = { path: J.path, kind: M }, localStorage.aiTerminalScope = JSON.stringify(G.value), U.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (T) {
          S.value = T.message;
        }
      }
    }
    function tt() {
      G.value = null, localStorage.removeItem("aiTerminalScope"), U.value = "作用域已切换为当前收藏。";
    }
    function nt() {
      i.value?.close(), l("configure");
    }
    function st() {
      i.value?.close();
    }
    function Kn() {
      m.value = null, Y.value && location.reload();
    }
    function Je(M) {
      M.target === i.value && st();
    }
    function ut(M) {
      if (!M.isComposing) {
        if (me.value.length && !M.shiftKey) {
          if (["ArrowDown", "ArrowUp"].includes(M.key)) {
            M.preventDefault(), oe.value = (oe.value + (M.key === "ArrowDown" ? 1 : -1) + me.value.length) % me.value.length, Dt(() => i.value?.querySelector(".termMenu .chosen")?.scrollIntoView({ block: "nearest" }));
            return;
          }
          if (M.key === "Tab" || M.key === "Enter") {
            M.preventDefault(), $e(me.value[oe.value]);
            return;
          }
        }
        if (M.ctrlKey && M.key.toLowerCase() === "c") {
          if (r.value?.selectionStart !== r.value?.selectionEnd || window.getSelection()?.toString()) return;
          M.preventDefault(), c.value ? ve() : a.value && (a.value = "");
          return;
        }
        if (M.ctrlKey && M.key.toLowerCase() === "l") {
          M.preventDefault(), a.value = "", d();
          return;
        }
        if (M.key === "Enter" && !M.shiftKey) {
          M.preventDefault(), ae();
          return;
        }
        if (M.key !== "Tab" && !a.value.includes(`
`)) {
          if (M.key === "ArrowUp" && !M.shiftKey) {
            M.preventDefault(), K = Math.max(0, K - 1), a.value = W.value[K] || "";
            return;
          }
          M.key === "ArrowDown" && !M.shiftKey && (M.preventDefault(), K = Math.min(W.value.length, K + 1), a.value = W.value[K] || "");
        }
      }
    }
    function rn(M) {
      return M == null || M === "" ? "—" : typeof M == "string" ? M : JSON.stringify(M, null, 2);
    }
    return t({ open: f }), (M, T) => (x(), C("dialog", {
      ref_key: "dialog",
      ref: i,
      class: ze(["assistant terminalPanel", { expanded: X.value }]),
      onDragover: T[11] || (T[11] = We(() => {
      }, ["prevent"])),
      onDrop: T[12] || (T[12] = We((J) => g(J.dataTransfer?.files[0]), ["prevent"])),
      style: $t({ "--term-size": le.value + "px" }),
      onKeydownCapture: Ce,
      "aria-label": "AI 收藏任务终端",
      onClose: Kn,
      onCancel: We(st, ["prevent"]),
      onClick: Je
    }, [
      u("header", id, [
        u("div", null, [
          u("h2", null, [
            Z(ee(Ko)),
            T[13] || (T[13] = re("GAMEVAULT ", -1)),
            T[14] || (T[14] = u("span", null, "/ AGENT", -1))
          ]),
          T[15] || (T[15] = u("small", null, "输入 / 查看命令 · Ctrl 加减键调整字号", -1))
        ]),
        u("div", od, [
          u("button", {
            class: "termFont",
            title: "重置字号 Ctrl+0",
            onClick: ge
          }, N(le.value) + "px", 1),
          u("button", {
            type: "button",
            "aria-label": X.value ? "退出全屏" : "全屏终端",
            title: X.value ? "退出全屏" : "全屏终端",
            onClick: T[0] || (T[0] = (J) => X.value = !X.value)
          }, [
            X.value ? (x(), xt(ee(qu), { key: 0 })) : (x(), xt(ee(Wu), { key: 1 }))
          ], 8, rd),
          u("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: st
          }, [
            Z(ee(jt))
          ])
        ])
      ]),
      u("div", ad, [
        u("span", ud, [
          T[16] || (T[16] = u("i", null, null, -1)),
          re(N(R.value.model || "未配置模型"), 1)
        ]),
        u("span", null, N(e.count) + " 项收藏", 1),
        u("span", {
          class: "termRuntime",
          title: R.value.runtime?.name + " " + (R.value.runtime?.version || "")
        }, "/new 新对话", 8, cd)
      ]),
      u("div", fd, [
        u("div", null, [
          T[17] || (T[17] = u("small", null, "SCOPE", -1)),
          u("span", { title: p.value }, N(p.value), 9, dd)
        ]),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          title: "选择单个游戏目录",
          onClick: T[1] || (T[1] = (J) => Oe("folder"))
        }, [
          Z(ee(kl)),
          T[18] || (T[18] = re("选择目录", -1))
        ], 8, pd),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: T[2] || (T[2] = (J) => Oe("root"))
        }, "批量根目录", 8, hd),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          onClick: T[3] || (T[3] = (J) => Oe("exe"))
        }, [
          Z(ee(Ho)),
          T[19] || (T[19] = re("选择 EXE", -1))
        ], 8, vd),
        G.value ? (x(), C("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          disabled: c.value,
          title: "清除目录作用域",
          onClick: tt
        }, [
          Z(ee(jt))
        ], 8, md)) : te("", !0)
      ]),
      u("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        !pe.value.length && R.value.configured && !U.value ? (x(), C("div", gd, [...T[20] || (T[20] = [
          u("span", null, "想找哪部游戏？", -1),
          u("span", null, "可以直接描述你记得的线索，或选个目录让我看看。", -1)
        ])])) : te("", !0),
        R.value.configured ? te("", !0) : (x(), C("div", yd, [
          T[22] || (T[22] = u("p", null, [
            u("span", null, "!"),
            re(" 先连接一个模型")
          ], -1)),
          T[23] || (T[23] = u("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。", -1)),
          u("button", {
            type: "button",
            onClick: nt
          }, [
            T[21] || (T[21] = re("打开模型设置", -1)),
            Z(ee(ps))
          ])
        ])),
        R.value.runtime && !R.value.runtime.available ? (x(), C("div", bd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : te("", !0),
        (x(!0), C(ce, null, Ne(pe.value, (J) => (x(), C(ce, {
          key: J.id
        }, [
          (x(!0), C(ce, null, Ne(J.messages.filter((ne) => ne.role === "user"), (ne, Be) => (x(), C("div", {
            key: "u" + Be,
            class: "termUser"
          }, [
            T[24] || (T[24] = u("span", null, "›", -1)),
            u("pre", null, N(ne.content), 1)
          ]))), 128)),
          J.has_image ? (x(), C("p", _d, "附图 · 原图未保存在对话中")) : te("", !0),
          O(J).length ? (x(), C("details", kd, [
            u("summary", null, N(O(J).length) + " 张候选图片 · 点击图片查看出处", 1),
            u("div", wd, [
              (x(!0), C(ce, null, Ne(O(J), (ne, Be) => (x(), C("figure", {
                key: Be,
                class: "candidateCard"
              }, [
                u("a", {
                  href: ne.source,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, [
                  u("img", {
                    src: "/api/assistant/image?url=" + encodeURIComponent(ne.image),
                    loading: "lazy",
                    referrerpolicy: "no-referrer",
                    alt: ""
                  }, null, 8, Cd)
                ], 8, xd),
                u("figcaption", null, [
                  u("a", {
                    href: ne.source,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, N(ne.title || "来源页") + " ↗", 9, Sd),
                  u("a", {
                    href: ne.image,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, "原图 ↗", 8, $d)
                ])
              ]))), 128))
            ])
          ])) : te("", !0),
          J.compacted ? (x(), C("p", Md, "对话较长，已保留最近几轮的问答节选。")) : te("", !0),
          ["queued", "running"].includes(J.status) ? (x(), C("p", Td, N(Ke(J)), 1)) : te("", !0),
          J.steps.length ? (x(), C("details", Ad, [
            u("summary", null, [
              re(N(J.steps.length) + " 步操作", 1),
              J.steps.some((ne) => ne.status === "error") ? (x(), C("span", Ed, " · " + N(J.steps.filter((ne) => ne.status === "error").length) + " 步未成功", 1)) : te("", !0)
            ]),
            (x(!0), C(ce, null, Ne(J.steps, (ne, Be) => (x(), C("details", {
              key: J.id + "s" + Be,
              class: ze(["termStep", ne.status])
            }, [
              u("summary", null, [
                u("span", Ld, N(ne.status === "success" ? "✓" : ne.status === "error" ? "✗" : ne.status === "waiting" ? "!" : "●"), 1),
                u("b", null, N(ne.label), 1),
                u("small", null, N(ne.summary), 1)
              ]),
              u("div", Pd, [
                T[25] || (T[25] = u("label", null, "工具", -1)),
                u("pre", null, N(ne.name), 1),
                T[26] || (T[26] = u("label", null, "调用参数", -1)),
                u("pre", null, N(rn(ne.arguments)), 1),
                T[27] || (T[27] = u("label", null, "返回结果", -1)),
                u("pre", null, N(rn(ne.result)), 1)
              ])
            ], 2))), 128))
          ])) : te("", !0),
          J.status === "needs_confirmation" && J.confirmation ? (x(), C("div", Od, [
            T[28] || (T[28] = u("strong", null, "需要确认 [Y/n]", -1)),
            u("p", null, N(J.confirmation.summary), 1),
            J.confirmation.details?.service ? (x(), C("pre", Rd, N(rn(J.confirmation.details)), 1)) : te("", !0),
            u("div", null, [
              u("button", {
                type: "button",
                disabled: P.value,
                onClick: T[4] || (T[4] = (ne) => _e(!0))
              }, "Y / 批准", 8, Id),
              u("button", {
                type: "button",
                disabled: P.value,
                onClick: T[5] || (T[5] = (ne) => _e(!1))
              }, "n / 拒绝", 8, Dd)
            ])
          ])) : te("", !0),
          (x(!0), C(ce, null, Ne(J.messages.filter((ne) => ne.role === "assistant"), (ne, Be) => (x(), C("div", {
            key: "a" + Be,
            class: "termAnswer"
          }, [
            T[29] || (T[29] = u("span", null, "✓", -1)),
            u("pre", null, N(ne.content), 1)
          ]))), 128)),
          J.error ? (x(), C("p", jd, "✗ " + N(J.error), 1)) : te("", !0),
          ["completed", "error", "stopped"].includes(J.status) && (J.changed.length || J.status !== "completed") ? (x(), C("div", Fd, [
            J.status !== "completed" && !J.has_image ? (x(), C("button", {
              key: 0,
              type: "button",
              disabled: P.value,
              onClick: (ne) => xe(J)
            }, [
              Z(ee(Yu)),
              T[30] || (T[30] = re("重试", -1))
            ], 8, Nd)) : te("", !0),
            J.changed.length ? (x(), C("button", {
              key: 1,
              type: "button",
              disabled: P.value,
              onClick: (ne) => Le(J)
            }, [
              Z(ee(tc)),
              T[31] || (T[31] = re("撤销本次任务", -1))
            ], 8, Vd)) : te("", !0),
            J.changed.length ? (x(), C("span", Hd, N(J.changed.length) + " 项变更已记录", 1)) : te("", !0)
          ])) : te("", !0)
        ], 64))), 128)),
        D.value ? (x(), C("div", Bd, [
          (x(!0), C(ce, null, Ne(ee(Te), (J) => (x(), C("p", { key: J }, [
            re(N(J), 1),
            u("span", null, N(de[J]), 1)
          ]))), 128)),
          T[32] || (T[32] = u("p", null, [
            re("Ctrl+L"),
            u("span", null, "清屏"),
            re("　Ctrl+0"),
            u("span", null, "重置字号")
          ], -1))
        ])) : te("", !0),
        U.value ? (x(), C("p", Ud, N(U.value), 1)) : te("", !0),
        S.value ? (x(), C("p", Kd, "✗ " + N(S.value), 1)) : te("", !0)
      ], 512),
      u("div", Wd, [
        me.value.length ? (x(), C("div", qd, [
          (x(!0), C(ce, null, Ne(me.value, (J, ne) => (x(), C("button", {
            key: J,
            type: "button",
            role: "option",
            "aria-selected": ne === oe.value,
            class: ze({ chosen: ne === oe.value }),
            onMousedown: T[6] || (T[6] = We(() => {
            }, ["prevent"])),
            onClick: (Be) => $e(J)
          }, [
            u("b", null, N(J), 1),
            u("span", null, N(de[J]), 1),
            oe.value === ne ? (x(), C("small", Gd, "Tab")) : te("", !0)
          ], 42, zd))), 128))
        ])) : te("", !0),
        m.value ? (x(), C("div", Jd, [
          u("span", null, N(m.value.name) + " · 由当前模型识别", 1),
          u("button", {
            type: "button",
            "aria-label": "移除截图",
            onClick: T[7] || (T[7] = (J) => m.value = null)
          }, [
            Z(ee(jt))
          ])
        ])) : te("", !0),
        u("input", {
          ref_key: "picker",
          ref: h,
          type: "file",
          accept: "image/jpeg,image/png,image/webp",
          hidden: "",
          onChange: T[8] || (T[8] = (J) => {
            g(h.value?.files?.[0]), h.value && (h.value.value = "");
          })
        }, null, 544),
        u("div", Yd, [
          T[33] || (T[33] = u("span", null, "›", -1)),
          Ze(u("textarea", {
            onPaste: w,
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": T[9] || (T[9] = (J) => a.value = J),
            rows: "1",
            maxlength: "12000",
            disabled: !R.value.configured || c.value || P.value,
            "aria-label": "任务终端输入",
            placeholder: "直接提问，或输入 / 选择命令",
            onKeydown: ut
          }, null, 40, Xd), [
            [ft, a.value]
          ]),
          R.value.configured ? (x(), C("button", {
            key: 0,
            class: "attachShot",
            type: "button",
            disabled: c.value || P.value,
            title: R.value.vision_model ? "附加截图，也可粘贴" : "设置截图识别",
            "aria-label": "附加截图",
            onClick: T[10] || (T[10] = (J) => R.value.vision_model ? h.value?.click() : nt())
          }, [
            Z(ee(Bo))
          ], 8, Zd)) : te("", !0)
        ]),
        u("div", Qd, [
          u("span", null, N(c.value ? "Ctrl+C 停止" : me.value.length ? "↑↓ 选择 · Tab 补全 · Esc 收起" : "Enter 发送 · Shift+Enter 换行 · ↑↓ 历史"), 1),
          c.value ? (x(), C("button", {
            key: 0,
            type: "button",
            disabled: P.value,
            onClick: ve
          }, [
            Z(ee(Uo)),
            T[34] || (T[34] = re("停止", -1))
          ], 8, ep)) : (x(), C("button", {
            key: 1,
            type: "button",
            disabled: !a.value.trim() && !m.value || P.value || !R.value.configured,
            onClick: ae
          }, [
            T[35] || (T[35] = re("发送", -1)),
            Z(ee(Vo))
          ], 8, tp))
        ]),
        T[36] || (T[36] = u("small", null, "对话和工具结果会发送给所选模型。游戏目录只读。", -1))
      ])
    ], 38));
  }
}), Wo = matchMedia("(prefers-reduced-motion: reduce)"), qo = () => !Wo.matches && !document.documentElement.classList.contains("masked"), Us = /* @__PURE__ */ new WeakMap();
function sp(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Us.has(e)) return Us.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), m = Math.max(...a), h = (m - Math.min(...a)) * s[r + 3];
    m < 45 || !h || (i += h, a.forEach((g, w) => l[w] += h * g));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Us.set(e, o), o;
}
function lp(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!qo() || i.pointerType === "touch") return l();
    const o = i.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return l();
    if (n !== r) {
      l(), n = r;
      const a = sp(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), m = (w) => Math.min(1, Math.max(0, w)), h = m((i.clientX - a.left) / a.width), g = m((i.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), r.style.setProperty("--tiltY", (h - 0.5) * 6 + "deg"), r.style.setProperty("--spot", h * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), Wo.addEventListener("change", l);
}
let _n;
function hi(e, t, n = !1) {
  const s = !!_n;
  if (_n?.(), s || !qo() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const a = l.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const m = l.naturalWidth / l.naturalHeight, h = (S) => Math.min(S.width, S.height * m), g = h(a) / h(o);
  if (!Number.isFinite(g) || !g) return;
  const w = a.left + a.width / 2 - o.left - o.width / 2, F = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const S = l.cloneNode();
    S.alt = "", S.loading = "eager", i.after(S), i.decode().then(() => S.remove(), () => S.remove());
  }
  const O = (i.naturalWidth ? i : l).cloneNode();
  O.decoding = "sync", O.className = "flyingCover", O.alt = "", O.loading = "eager", Object.assign(O.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(O);
  const j = [{ transform: "translate(" + w + "px," + F + "px) scale(" + g + ")" }, { transform: "none" }], R = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, G = O.animate(n ? j.reverse() : j, R);
  r.classList.add("landing");
  const P = n ? l : i.parentElement;
  P.style.visibility = "hidden";
  function X() {
    _n === X && (_n = null, P.style.removeProperty("visibility"), O.remove(), r.classList.remove("landing"), window.removeEventListener("resize", X), t.removeEventListener("scroll", X), t.removeEventListener("close", X));
  }
  _n = X, window.addEventListener("resize", X), n || (t.addEventListener("scroll", X), t.addEventListener("close", X)), G.finished.then(X, X);
}
const vi = (e) => document.getElementById(e), zo = {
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
}, Go = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), mi = [...Go], gi = Object.keys(zo).filter((e) => !Go.has(e)), yi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, bi = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), ip = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], _i = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function op({ api: e, esc: t, series: n, meta: s, studios: l, href: i }) {
  const o = vi("editor");
  function r(a = null) {
    const m = { ...a, aliases: a?.own_aliases || [], developers: a?.developers || [a?.dev || ""], publishers: a?.publishers || [a?.publisher || ""] }, h = (S, U) => '<option value="">未指定</option>' + S.map(([D, Y]) => '<option value="' + t(D) + '" ' + (D === U ? "selected" : "") + ">" + t(Y) + "</option>").join(""), g = (S, U) => S === "series_id" ? '<select name="series_id">' + h(n.map((D) => [D.id, D.name || D.id]), U) + "</select>" : S === "lookup_id" ? '<select name="lookup_id">' + h(s.lookup_ids.map((D) => [D, D]), U) + "</select>" : bi.has(S) || ["desc", "notes"].includes(S) ? '<textarea rows="' + (S === "desc" ? 4 : 2) + '" name="' + S + '">' + t(Array.isArray(U) ? U.join(`
`) : U) + "</textarea>" : '<input name="' + S + '" value="' + t(U) + '" ' + (S === "title_cn" ? "required" : "") + ">", w = (S) => '<div><label for="edit-' + S + '">' + zo[S] + "</label>" + g(S, m[S]).replace(" name=", ' id="edit-' + S + '" name=') + "</div>", F = a?.assets?.cover ? "/img?id=" + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(a.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (a ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + mi.map(w).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + gi.map(w).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(yi).map(([S, U]) => "<label>" + U + '<input type="url" name="url-' + S + '" value="' + t(a?.links?.[S]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const O = o.querySelector("form"), j = O.elements.cover, R = O.querySelector(".preview"), G = O.querySelector(".revert");
    function P(S) {
      if (R.textContent = "暂无封面", !S) return;
      const U = new Image();
      U.alt = "封面预览", U.src = S, R.replaceChildren(U);
    }
    P(F), G.onclick = () => {
      j.value = "", G.hidden = !0, O.querySelector("output").textContent = "", P(F);
    }, j.onchange = async () => {
      const S = j.files[0];
      if (!S) return G.click();
      try {
        const U = await _i(S);
        if (j.files[0] !== S) return;
        P("data:" + S.type + ";base64," + U), G.hidden = !1, O.querySelector("output").textContent = "";
      } catch (U) {
        G.click(), O.querySelector("output").textContent = U.message;
      }
    };
    const X = new FormData(O);
    O.onsubmit = async (S) => {
      S.preventDefault();
      const U = O.querySelector(".accent");
      U.disabled = !0;
      const D = new FormData(O), Y = {};
      try {
        for (const K of [...mi, ...gi]) {
          const I = D.get(K).trim();
          I !== X.get(K).trim() && (Y[K] = bi.has(K) ? ip(I) : I);
        }
        if ("developers" in Y) {
          Y.dev = Y.developers.join(", "), Y.studio_id = null;
          const K = Y.developers[0], I = l.filter((se) => !se.id.startsWith("name-") && K && [se.id, se.name_cn, se.name_jp, ...se.aliases || []].includes(K));
          I.length === 1 && (Y.studio_id = I[0].id);
        }
        "publishers" in Y && (Y.publisher = Y.publishers.join(", "));
        for (const K of Object.keys(yi)) {
          const I = "url-" + K;
          X.get(I) !== D.get(I) && ((Y.links ??= {})[K] = D.get(I).trim());
        }
        const z = D.get("cover"), H = await e("card", {
          action: a ? "edit" : "create",
          id: a?.id,
          expected: a?.revision,
          patch: Y,
          cover: z.size ? await _i(z) : null
        }), W = new URL(location.href);
        W.hash = i("game", H.id), W.href === location.href || history.replaceState(null, "", W), location.reload();
      } catch (z) {
        O.querySelector("output").textContent = z.message, U.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return vi("addCard").onclick = () => r(), r;
}
const Ks = new URLSearchParams(location.search).has("desktop"), Re = (e) => document.getElementById(e), Ws = encodeURIComponent, Se = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), pt = (e, t) => (e || []).map(t).join(""), rp = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${Se(e)}">${Se(t)} ↗</a>` : "";
async function Zt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function ap(e) {
  let [t, n, s, l, i] = await Promise.all("cards studios series groups meta".split(" ").map((_) => Zt(_)));
  const o = (_) => new Map(_.map((c) => [c.id, c])), r = o(t), a = o(n), m = (_) => _.name_cn || _.name || _.name_jp || _.title_cn || _.id, h = (_) => a.get(_.studio_id), g = (_) => h(_) ? m(h(_)) : _.dev, w = (_, c) => "#/" + _ + "/" + Ws(c), F = op({ api: Zt, esc: Se, series: s, meta: i, studios: n, href: w }), O = (_, c, p) => "/" + (p ? "thumb" : "img") + "?id=" + Ws(_.id) + "&f=" + Ws(c), j = (_, c = !0) => _?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${Se(m(_))}" src="${O(_, c ? _.thumbs.cover : _.assets.cover, c)}">` : "", R = Re("search"), G = Re("grid"), P = Re("detail"), X = Re("options");
  let S = "", U = "", D = "#/", Y = [], z = 0, H;
  lp(G);
  const W = i.facets, K = n.filter((_) => !_.id.startsWith("name-")), I = { 状态: ["收藏中", "全部", "待确认"], 语言: W.langs, 平台: W.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: W.genres, 厂商: K.map((_) => _.id) };
  X.innerHTML = pt(Object.entries(I), ([_, c]) => `<h3>${_}</h3>` + pt(c, (p, y) => `<label><input type="${["状态", "评分"].includes(_) ? "radio" : "checkbox"}" name="${_}" value="${Se(p)}" ${_ === "状态" && !y ? "checked" : ""}>${Se(_ === "厂商" ? m(a.get(p)) + " · " + a.get(p).card_count : p)}</label>`));
  const se = [...X.querySelectorAll("input")], de = (_) => _.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), Te = (_) => de(JSON.stringify(_)).includes(de(R.value)), oe = se[0];
  Re("refresh").onclick = () => location.reload();
  function ue() {
    se.forEach((_) => _.checked = _ === oe), R.value = "", Re("sort").selectedIndex = 0, le();
  }
  function le() {
    const _ = { studios: K, series: U ? null : s, groups: l }[S], c = o({ studio: n, series: s, group: l }[S] || []).get(U);
    if (e.firm.value = S === "studio" ? c : null, e.page.value = { route: S, title: c ? m(c) : { studios: "厂商", series: "系列", groups: "分组" }[S] || "我的收藏", list: !!_, homepage: /^https?:\/\//i.test(c?.homepage) ? c.homepage : "" }, _) {
      e.items.value = _.filter((v) => Te(v)).map((v) => {
        const b = v.works || v.ids;
        return {
          id: v.id,
          title: m(v),
          url: w({ studios: "studio", series: "series", groups: "group" }[S], v.id),
          count: b.length,
          color: v.color,
          homepage: /^https?:\/\//i.test(v.homepage) ? v.homepage : null,
          roles: v.roles ? "开发 " + (v.roles.developer?.length || 0) + " · 发行 " + (v.roles.publisher?.length || 0) : v.type,
          pictures: b.map((f) => r.get(f)).filter((f) => f?.assets?.cover).slice(0, 4).map((f) => O(f, f.thumbs.cover, !0))
        };
      });
      return;
    }
    const p = se.filter((v) => v.checked && v !== se[0]);
    e.filters.value = p.map((v) => ({ index: se.indexOf(v), label: v.parentNode.textContent }));
    const y = (v, b) => p.some((f) => f.name === v && f.value === b), L = (v, b) => !p.some((f) => f.name === v) || p.some((f) => f.name === v && b?.includes(f.value));
    Y = t.filter((v) => !v.archived && (!U || (c?.works || c?.ids || []).includes(v.id)) && (y("状态", "全部") || (y("状态", "待确认") ? !["verified", "ignored"].includes(v.status) : v.status !== "ignored")) && (!v.duplicate_of || y("其他", "显示重复副本")) && Te([v.id, v.title_cn, v.title_jp, v.aliases, v.dev, h(v)?.aliases, g(v), v.genres, v.publisher, v.developers, v.publishers, v.notes, v.lookup, v.clues, v.links_norm]) && L("厂商", v.companies?.map((b) => b.id) || [v.studio_id]) && L("语言", v.langs) && L("平台", v.platforms_norm) && L("类型", v.genres) && (!y("其他", "有 DLC") || v.dlcs?.length) && (!y("其他", "可更新") || v.update_available) && (!y("其他", "有本地副本") || v.copies.some((b) => b.folder_ok)) && (!y("其他", "已分组") || l.some((b) => b.ids.includes(v.id))) && (v.rating || 0) >= (y("评分", "≥4") ? 4 : y("评分", "≥3") ? 3 : 0));
    const $ = [null, (v, b) => b.rating - v.rating, (v, b) => String(b.release || "").localeCompare(v.release || ""), (v, b) => m(v).localeCompare(m(b), "zh"), (v, b) => String(b.updated).localeCompare(v.updated), (v, b) => b.size_mb - v.size_mb][Re("sort").selectedIndex];
    $ && Y.sort($);
    const E = (v, b = g(v)) => ({
      id: v.id,
      url: w("game", v.id),
      title: m(v),
      original: v.title_jp,
      dev: b,
      cover: v.assets?.cover ? O(v, v.thumbs.cover, !0) : null,
      art: v.assets?.cover ? O(v, v.assets.cover, !1) : null
    });
    e.collection.value = t.filter((v) => !v.archived && !v.duplicate_of && v.status !== "ignored").map((v) => E(v)), e.empty.value = !t.length, e.items.value = Y.map((v) => E(v, S === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([b]) => c?.roles?.[b]?.includes(v.id)).map(([, b]) => b).join(" · ") : g(v)));
  }
  function me(_) {
    const c = H.assets?.shots || [];
    c.length && (z = (_ + c.length) % c.length, Re("shot").innerHTML = `<img alt="截图 ${z + 1}" src="${O(H, c[z])}">`, Re("shotPosition").textContent = z + 1 + " / " + c.length, [...Re("film").children].forEach((p, y) => p.classList.toggle("active", y === z)), Re("film").scrollLeft = Re("film").children[z].offsetLeft - Re("film").children[0].offsetLeft);
  }
  function $e() {
    Re("members").innerHTML = pt(l, (_) => `<label><input type="checkbox" data-group="${Se(_.id)}" ${_.ids.includes(H.id) ? "checked" : ""}>${Se(_.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function ge(_, c, p) {
    const y = _.companies?.filter((L) => L.role === c && a.has(L.id)) || [];
    return y.length ? '<div class="company">' + p + "　" + pt(y, (L) => L.id.startsWith("name-") ? `<span>${Se(m(a.get(L.id)))}</span>` : `<a href="${w("studio", L.id)}">${a.get(L.id).logo ? `<img alt="" src="data:image/png;base64,${Se(a.get(L.id).logo)}">` : ""}${Se(m(a.get(L.id)))}</a>`) + "</div>" : "";
  }
  function Ce(_) {
    try {
      const c = new URL(_).hostname.replace(/^www[.]/, ""), [p, y, L] = c === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : c === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : c.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [c, "↗", "web"];
      return /^https?:/.test(_) ? `<a class="platform ${L}" title="${Se(c)}" href="${Se(_)}" target="_blank" rel="noopener noreferrer"><b>${y}</b>${p}</a>` : "";
    } catch {
      return "";
    }
  }
  function He(_) {
    const c = pt([...new Set(Object.values(_.links_norm || {}))], Ce);
    return c ? '<h3>作品出处</h3><div class="tools">' + c + "</div>" : "";
  }
  function Ke(_) {
    const { assets: c, thumbs: p } = H, y = c.cover ? 1 : 0, L = (E, v, b) => ({ url: O(H, E), thumb: O(H, v, !0), label: b }), $ = (c.shots || []).map((E, v) => L(E, p.shots[v], "截图 " + (v + 1)));
    y && $.unshift(L(c.cover, p.cover, "封面")), $.length && e.viewer.open(m(H), $, _ ? 0 : z + y, (E) => {
      E >= y && me(E - y);
    });
  }
  let V;
  function B(_) {
    const c = !P.open;
    c && (V = { y: scrollY, link: [...G.querySelectorAll(".game")].find((v) => v.hash === location.hash) });
    const p = Y.indexOf(_);
    H = _;
    const y = t.filter((v) => v !== _ && (v.duplicate_of || v.id) === (_.duplicate_of || _.id)), L = _.archived ? -1 : _.copies.findIndex((v) => v.exe_ok), $ = _.series_id ? t.filter((v) => v.id !== _.id && v.series_id === _.series_id && !v.archived && !v.duplicate_of && v.status !== "ignored") : [], E = j(_, !1);
    P.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${p >= 0 && Y.length > 1 ? p + 1 + " / " + Y.length : ""}</span><button id="editCard">编辑资料</button>
    ${Ks || _.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Ks && !_.archived ? '<button id="bind">关联目录</button>' : ""}
    ${_.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${Y.includes(_) && Y.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${E ? "" : "noCover"}"><div class="haze" aria-hidden="true">${E}</div>
    ${E ? '<button class="art" aria-label="放大封面">' + E + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${Se([_.release, _.rating != null ? "★ " + _.rating : "", _.sales != null ? "销量 " + _.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${Se(m(_))}</h1><p>${_.title_jp !== m(_) ? Se(_.title_jp) : ""}</p>
    ${ge(_, "developer", "开发商")}${ge(_, "publisher", "发行商")}
    ${_.series_id ? `<a href="${w("series", _.series_id)}">查看系列 →</a>` : ""}
    <p>${pt([..._.langs || [], ..._.genres || []], (v) => '<span class="tag">' + Se(v) + "</span>")}</p>
    <div class="tools">${L >= 0 ? `<button class="accent" data-run="launch" data-i="${L}">▶　启动游戏</button>` : ""}
    ${_.copies.some((v) => v.folder_ok) ? `<button data-run="folder" data-i="${_.copies.findIndex((v) => v.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${_.desc ? "<h3>作品简介</h3><p>" + Se(_.desc) + "</p>" : ""}
  ${_.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${pt(_.thumbs.shots, (v, b) => `<button data-slide="${b}"><img loading="lazy" alt="第 ${b + 1} 张" src="${O(_, v, !0)}"></button>`)}</div>` : ""}
  <p>${Se(_.notes)}</p>
  ${_.dlcs?.length ? "<h3>DLC · " + _.dlcs.length + "</h3>" : ""}
  ${pt(_.dlcs, (v) => `<p>${v.local ? "本地已有" : v.local === !1 ? "本地未收录" : "未知"} · ${rp(v.link, v.title) || Se(v.title)}</p>`)}</div>
  <div>${He(_)}
  ${$.length ? "<h3>同系列收藏</h3>" + pt($, (v) => `<a class="sibling" href="${w("game", v.id)}">${j(v)}<span>${Se(m(v))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${_.copies.length ? `<details><summary>本地副本 · ${_.copies.length}　${Se(_.version_local)}</summary>
  <p>最新 ${Se(_.version_latest || "未知")} · ${_.update_available == null ? "更新未知" : _.update_available ? "可更新" : "无更新"}</p>
  ${pt(_.copies, (v, b) => `<article><p>${Se(v.path)}<br>${Se(v.exe || "未指定主程序")} · ${Se(v.size_mb ?? "—")} MB · ${Se(v.version || "版本未知")}</p>
  <button data-run="launch" data-i="${b}" ${v.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${b}" ${v.folder_ok ? "" : "disabled"}>打开目录</button><p>${v.folder_ok ? v.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${y.length ? "<h3>同作品其他副本</h3>" + pt(y, (v) => `<a href="${w("game", v.id)}">${Se(v.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(P), $e(), P.showModal(), me(0), P.scrollTop = 0, c && hi(V?.link, P);
  }
  function pe() {
    const [_ = "", c = ""] = location.hash.slice(2).split("/");
    if (_ === "archive") {
      location.replace("#/");
      return;
    }
    const p = decodeURIComponent(c);
    if (_ === "game" && r.has(p)) {
      G.children.length || le(), Re("zoom").close(), B(r.get(p));
      return;
    }
    Re("zoom").close(), P.close(), (S !== _ || U !== p) && (R.value = "", se.forEach((y) => y.checked = y === oe), window.scrollTo(0, 0)), S = _, U = p, D = location.hash || "#/", le();
  }
  P.onclose = () => {
    P.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", D), V && location.hash === D && (V.link?.focus({ preventScroll: !0 }), window.scrollTo(0, V.y)), V = null);
  }, P.addEventListener("click", (_) => {
    _.target.closest('a[href^="#/"]') && !_.target.closest("a").hash.startsWith("#/game/") && ue();
  });
  function Fe() {
    hi(V?.link, P, !0), P.close();
  }
  P.addEventListener("cancel", (_) => {
    _.preventDefault(), Fe();
  }), document.querySelectorAll("dialog").forEach((_) => _.addEventListener("click", (c) => {
    c.target === _ && (_ === P ? Fe() : _.close());
  })), window.onhashchange = pe, R.oninput = le, Re("sort").onchange = X.onchange = le, Re("filter").onclick = () => Re("sheet").showModal();
  async function ke(_) {
    l = await Zt("groups", _), P.open && $e(), le();
  }
  document.onchange = async (_) => {
    const c = _.target;
    if (c.type === "color" && await ke({ action: "set_color", id: c.parentNode.dataset.id, color: c.value }), c.dataset.group) try {
      await ke({ action: c.checked ? "add_game" : "remove_game", id: c.dataset.group, card_id: H.id });
    } finally {
      $e();
    }
  }, document.onclick = async (_) => {
    const c = _.target.closest("button");
    if (!c) return;
    const p = c.dataset;
    if ("close" in p && (c.closest("dialog") === P ? Fe() : c.closest("dialog").close()), "reset" in p && ue(), "index" in p && (se[p.index].checked = !1, se.some((y) => y.name === "状态" && y.checked) || (se[0].checked = !0), le()), p.next && location.replace(w("game", Y[(Y.indexOf(H) + Number(p.next) + Y.length) % Y.length].id)), c.id === "editCard" && F(H), c.id === "bind" && (await Zt("bind", { id: H.id })).changed && location.reload(), p.card === "undo" && (await Zt("card", { action: p.card, id: H.id, expected: H.revision }), location.reload()), (c.id === "shot" || c.classList.contains("art")) && Ke(c.id !== "shot"), p.slide && me(+p.slide), !(p.run === "launch" && H.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + H.copies[+p.i].exe)) && (p.run && await Zt("launch", { id: H.id, index: +p.i, action: p.run }), p.op)) {
      const y = p.op, L = c.parentNode.dataset.id || "";
      if (y === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await ke({ action: y, id: L });
        return;
      }
      const $ = prompt("分组名称")?.trim();
      if (!$) return;
      await ke({ action: y, id: L, name: $ }), P.open && y === "create" && await ke({ action: "add_game", id: l.at(-1).id, card_id: H.id });
    }
  }, document.onkeydown = (_) => {
    P.open && !Re("zoom").open && !Re("editor").open && ["ArrowLeft", "ArrowRight"].includes(_.key) && (_.preventDefault(), me(z + (_.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (_.key === "/" && document.activeElement !== R && (_.preventDefault(), R.focus()), _.key === "Escape" && (R.value = "", le()));
  }, pe(), Ks && await Zt("ready", {});
}
const up = {
  key: 1,
  id: "frame",
  class: "frame"
}, cp = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, fp = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, dp = {
  "data-win": "close",
  "aria-label": "关闭"
}, pp = { "aria-label": "主导航" }, hp = ["href", "aria-label", "title"], vp = { class: "heading" }, mp = { class: "titleLine" }, gp = {
  key: 0,
  class: "count"
}, yp = { class: "search" }, bp = { class: "controls" }, _p = {
  class: "sort",
  title: "排序"
}, kp = ["aria-pressed"], wp = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, xp = { id: "addCard" }, Cp = { id: "refresh" }, Sp = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, $p = {
  key: 1,
  id: "chips"
}, Mp = ["data-index"], Tp = {
  key: 2,
  role: "alert"
}, Ap = ["href"], Ep = {
  key: 0,
  class: "strip"
}, Lp = ["src"], Pp = ["href"], Op = ["data-id"], Rp = ["value"], Ip = ["href", "title"], Dp = { class: "box" }, jp = {
  class: "wash",
  "aria-hidden": "true"
}, Fp = ["src"], Np = ["src"], Vp = {
  key: 1,
  class: "placeholder"
}, Hp = { class: "gameTitle" }, Bp = { key: 0 }, Up = {
  key: 2,
  class: "welcome"
}, Kp = {
  key: 1,
  "data-op": "create"
}, Wp = {
  key: 2,
  "data-reset": ""
}, qp = { class: "row prefsHead" }, zp = ["aria-checked"], Gp = ["aria-checked"], Jp = { class: "aiSettings" }, Yp = ["value"], Xp = ["placeholder"], Zp = ["placeholder"], Qp = { class: "aiModelRow" }, eh = { id: "aiModelOptions" }, th = ["value"], nh = ["disabled"], sh = { key: 0 }, lh = { class: "optionalAI" }, ih = { class: "row" }, oh = ["disabled"], rh = ["disabled"], ah = ["disabled"], uh = { role: "status" }, ch = { class: "help" }, fh = { class: "row" }, dh = ["disabled"], ph = { role: "status" }, hh = ["value"], vh = /* @__PURE__ */ vn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ q(), n = /* @__PURE__ */ un(), s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q(), o = /* @__PURE__ */ un({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ un([]), a = /* @__PURE__ */ un([]), m = /* @__PURE__ */ un([]), h = [["", "收藏", di], ["studios", "厂商", Fu], ["series", "系列", Ku], ["groups", "分组", Vu]], g = { studio: "studios", group: "groups" }, w = Pe(() => g[o.value.route] ?? o.value.route), F = /* @__PURE__ */ q(!1), O = /* @__PURE__ */ q(!1), j = /* @__PURE__ */ q(""), R = /* @__PURE__ */ q(), G = /* @__PURE__ */ q(!1), P = /* @__PURE__ */ q(!1), X = new URLSearchParams(location.search).has("desktop"), S = (b) => document.getElementById(b);
    async function U(b) {
      const f = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: b }) });
      if (!f.ok) throw Error("窗口操作失败");
      return f.json();
    }
    function D(b) {
      if (G.value) {
        const f = S("frame").cloneNode(!0);
        f.removeAttribute("id"), b.prepend(f);
      }
    }
    function Y(b) {
      P.value = b, document.documentElement.classList.toggle("masked", b);
    }
    const z = /* @__PURE__ */ q(localStorage.originalTitle === "true");
    async function H() {
      const b = !z.value;
      G.value ? await U(b ? "original" : "translated") : localStorage.originalTitle = String(b), z.value = b;
    }
    const W = /* @__PURE__ */ q(localStorage.compactDisplay === "true"), K = /* @__PURE__ */ q(""), I = /* @__PURE__ */ q(""), se = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], de = /* @__PURE__ */ q({ mcp_url: "", mcp_tools: "" }), Te = /* @__PURE__ */ q(!1), oe = /* @__PURE__ */ q(!1), ue = /* @__PURE__ */ q(""), le = /* @__PURE__ */ q(""), me = /* @__PURE__ */ q("deepseek"), $e = /* @__PURE__ */ q(""), ge = /* @__PURE__ */ q(""), Ce = /* @__PURE__ */ q(!1), He = /* @__PURE__ */ q(!1), Ke = /* @__PURE__ */ q(!1), V = /* @__PURE__ */ q([]);
    function B(b) {
      return se.find((f) => f.id === b)?.base || "";
    }
    function pe(b, f) {
      const d = (b || "").toLowerCase(), k = (f || "").toLowerCase();
      return d.includes("deepseek.com") ? "deepseek" : d.includes("openai.com") ? "openai" : d.includes("openrouter.ai") ? "openrouter" : k.startsWith("deepseek/") ? "deepseek" : k.startsWith("openai/") ? "openai" : k.startsWith("openrouter/") ? "openrouter" : b ? "custom" : "deepseek";
    }
    function Fe() {
      ue.value = B(me.value), V.value = [], ge.value = "";
    }
    async function ke() {
      try {
        const b = await fetch("/api/assistant/status");
        if (!b.ok) throw Error();
        const f = await b.json();
        de.value = { mcp_url: f.mcp_url || "", mcp_tools: f.mcp_tools || "" }, Te.value = !!f.configured, oe.value = !!f.has_key, ue.value = f.base_url || "", le.value = f.model || "", !ue.value && !le.value && !oe.value ? (me.value = "deepseek", ue.value = B("deepseek")) : me.value = pe(ue.value, le.value);
      } catch {
        Te.value = !1;
      }
    }
    async function _() {
      Ke.value = !0, ge.value = "正在读取模型列表…";
      try {
        const b = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ue.value, api_key: $e.value }) }), f = await b.json();
        if (!b.ok) throw Error(f.error || "读取模型失败");
        V.value = Array.isArray(f.models) ? f.models : [], ge.value = V.value.length ? `已读取 ${V.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
      } catch (b) {
        ge.value = b.message;
      } finally {
        Ke.value = !1;
      }
    }
    async function c() {
      if (!le.value.trim()) {
        ge.value = "请先选择或填写模型";
        return;
      }
      He.value = !0, ge.value = "正在测试连接…";
      try {
        const b = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ue.value, model: le.value, api_key: $e.value }) }), f = await b.json();
        if (!b.ok) throw Error(f.error || "测试失败");
        ge.value = "连接成功，模型可用";
      } catch (b) {
        ge.value = b.message;
      } finally {
        He.value = !1;
      }
    }
    async function p() {
      Ce.value = !0, ge.value = "";
      try {
        const b = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...de.value, base_url: ue.value, model: le.value, api_key: $e.value }) }), f = await b.json();
        if (!b.ok) throw Error(f.error || "保存失败");
        await ke(), $e.value = "", Te.value = !!f.configured, oe.value = !!f.has_key, ge.value = f.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (b) {
        ge.value = b.message;
      } finally {
        Ce.value = !1;
      }
    }
    async function y() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        Ce.value = !0, ge.value = "";
        try {
          const b = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), f = await b.json();
          if (!b.ok) throw Error(f.error || "停用失败");
          await ke(), $e.value = "", Te.value = !1, oe.value = !1, V.value = [], me.value = "deepseek", ue.value = B("deepseek"), le.value = "", ge.value = "已停用并清除 Key";
        } catch (b) {
          ge.value = b.message;
        } finally {
          Ce.value = !1;
        }
      }
    }
    async function L(b) {
      G.value ? await U(b ? "compact" : "standard") : localStorage.compactDisplay = String(b), W.value = b;
    }
    async function $() {
      I.value = "", ge.value = "", $e.value = "", V.value = [], await ke(), R.value?.showModal(), R.value.scrollTop = 0;
      try {
        const b = await fetch("/api/mcp-config");
        if (!b.ok) throw Error();
        K.value = JSON.stringify(await b.json(), null, 2);
      } catch {
        I.value = "配置读取失败，请查看 README";
      }
    }
    async function E() {
      try {
        await navigator.clipboard.writeText(K.value), I.value = "已复制";
      } catch {
        R.value?.querySelector("textarea")?.select(), I.value = "请按 Ctrl+C 复制";
      }
    }
    async function v() {
      const b = !P.value;
      G.value ? await U(b ? "hide" : "show") : localStorage.setItem("privateDisplay", String(b)), Y(b);
    }
    return gl(async () => {
      try {
        if (ke(), X)
          try {
            const A = await U("init");
            G.value = !0, W.value = !!A.compact, z.value = !!A.original, document.documentElement.classList.add("desktop"), Y(A.private);
          } catch {
            Y(localStorage.privateDisplay === "true");
          }
        else Y(localStorage.privateDisplay === "true");
        const b = (A) => A.target instanceof Element && !!A.target.closest(".drag");
        let f = null, d = !1;
        document.addEventListener("mousedown", (A) => {
          if (!(A.button !== 0 || !b(A))) {
            if (A.detail >= 2) {
              f = null, U("maximize");
              return;
            }
            f = { x: A.screenX, y: A.screenY }, d = !1;
          }
        }), document.addEventListener("mousemove", (A) => {
          !f || d || !(A.buttons & 1) || Math.abs(A.screenX - f.x) + Math.abs(A.screenY - f.y) < 4 || (d = !0, f = null, U("start_dragging"));
        });
        const k = () => {
          f = null, d = !1;
        };
        document.addEventListener("mouseup", k), window.addEventListener("blur", k), document.addEventListener("click", (A) => {
          const Q = A.target.closest("[data-win]")?.dataset.win;
          Q && U(Q);
        }), await Dt(), await ap({ page: o, firm: n, items: r, collection: a, empty: F, filters: m, attachWindow: D, viewer: s.value }), O.value = !0;
      } catch (b) {
        j.value = String(b);
      }
    }), (b, f) => (x(), C(ce, null, [
      Z(Zc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      Z(np, {
        ref_key: "assistant",
        ref: i,
        desktop: ee(X),
        count: a.value.length,
        onConfigure: $
      }, null, 8, ["desktop", "count"]),
      Z(ld, {
        ref_key: "importer",
        ref: l,
        desktop: ee(X)
      }, null, 8, ["desktop"]),
      P.value ? te("", !0) : (x(), xt(Hc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: z.value
      }, null, 8, ["items", "original"])),
      G.value ? (x(), C("div", up, [
        f[14] || (f[14] = u("div", { class: "drag" }, null, -1)),
        u("button", cp, [
          Z(ee(zu))
        ]),
        u("button", fp, [
          Z(ee(Uo))
        ]),
        u("button", dp, [
          Z(ee(jt))
        ])
      ])) : te("", !0),
      u("nav", pp, [
        f[17] || (f[17] = u("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          u("b", null, "GV")
        ], -1)),
        f[18] || (f[18] = u("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (x(), C(ce, null, Ne(h, ([d, k, A]) => u("a", {
          key: d,
          href: "#/" + d,
          class: ze({ active: w.value === d }),
          "aria-label": k,
          title: k
        }, [
          (x(), xt(ia(A))),
          u("span", null, N(k), 1)
        ], 10, hp)), 64)),
        u("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: f[0] || (f[0] = (d) => i.value?.open())
        }, [
          Z(ee(Ko)),
          f[15] || (f[15] = u("span", null, "终端", -1))
        ]),
        u("button", {
          id: "settings",
          onClick: $,
          "aria-label": "设置",
          title: "设置"
        }, [
          Z(ee(Qu)),
          f[16] || (f[16] = u("span", null, "设置", -1))
        ])
      ]),
      u("main", null, [
        u("header", null, [
          u("div", vp, [
            u("div", mp, [
              u("h1", null, N(o.value.title), 1),
              O.value ? (x(), C("span", gp, N(String(r.value.length).padStart(2, "0")), 1)) : te("", !0)
            ])
          ]),
          u("div", yp, [
            Z(ee(Zu)),
            f[19] || (f[19] = u("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            f[20] || (f[20] = u("kbd", null, "/", -1))
          ]),
          Ze(u("div", bp, [
            u("label", _p, [
              Z(ee(ju)),
              f[21] || (f[21] = u("select", {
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
              class: ze({ on: m.value.length })
            }, [
              Z(ee(ec))
            ], 2),
            !P.value && r.value.length ? (x(), C("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: f[1] || (f[1] = (d) => t.value?.open())
            }, [
              Z(ee(Hu)),
              f[22] || (f[22] = u("span", null, "全屏", -1))
            ])) : te("", !0),
            u("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": W.value,
              onClick: f[2] || (f[2] = (d) => L(!W.value))
            }, [
              Z(ee(Bu))
            ], 8, kp),
            u("button", wp, [
              Z(ee(Bs))
            ]),
            u("div", {
              id: "addMenu",
              popover: "",
              onClick: f[4] || (f[4] = (d) => d.currentTarget.hidePopover())
            }, [
              ee(X) ? (x(), C("button", {
                key: 0,
                id: "importGames",
                onClick: f[3] || (f[3] = (d) => l.value?.open())
              }, [
                Z(ee(kl)),
                f[23] || (f[23] = re("导入游戏…", -1))
              ])) : te("", !0),
              u("button", xp, [
                Z(ee(Bs)),
                f[24] || (f[24] = re("添加作品", -1))
              ]),
              u("button", Cp, [
                Z(ee(Ju)),
                f[25] || (f[25] = re("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [lu, !o.value.list]
          ]),
          o.value.route === "groups" ? (x(), C("button", Sp, [
            Z(ee(Bs))
          ])) : te("", !0)
        ]),
        n.value ? (x(), xt(Sc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: P.value ? void 0 : r.value.find((d) => d.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : te("", !0),
        !o.value.list && m.value.length ? (x(), C("div", $p, [
          (x(!0), C(ce, null, Ne(m.value, (d) => (x(), C("button", {
            "data-index": d.index,
            key: d.index
          }, N(d.label) + " ×", 9, Mp))), 128)),
          f[26] || (f[26] = u("button", { "data-reset": "" }, "重置", -1))
        ])) : te("", !0),
        j.value ? (x(), C("p", Tp, N(j.value), 1)) : te("", !0),
        u("section", {
          id: "grid",
          class: ze({ list: o.value.list, compact: W.value && !o.value.list })
        }, [
          o.value.list ? (x(!0), C(ce, { key: 0 }, Ne(r.value, (d) => (x(), C("article", {
            key: d.id
          }, [
            u("a", {
              href: d.url
            }, [
              d.pictures?.length ? (x(), C("div", Ep, [
                (x(!0), C(ce, null, Ne(d.pictures, (k) => (x(), C("img", {
                  src: k,
                  loading: "lazy",
                  alt: ""
                }, null, 8, Lp))), 256))
              ])) : te("", !0),
              u("h2", null, N(d.title), 1),
              u("small", null, N(d.count) + " 部作品　" + N(d.roles), 1)
            ], 8, Ap),
            d.homepage ? (x(), C("a", {
              key: 0,
              href: d.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, Pp)) : te("", !0),
            o.value.route === "groups" ? (x(), C("div", {
              key: 1,
              class: "tools",
              "data-id": d.id
            }, [
              u("input", {
                type: "color",
                "aria-label": "换色",
                value: d.color
              }, null, 8, Rp),
              f[27] || (f[27] = u("button", { "data-op": "rename" }, "重命名", -1)),
              f[28] || (f[28] = u("button", { "data-op": "delete" }, "删除", -1))
            ], 8, Op)) : te("", !0)
          ]))), 128)) : (x(!0), C(ce, { key: 1 }, Ne(r.value, (d, k) => (x(), C("a", {
            class: "game",
            key: d.id,
            href: d.url,
            title: P.value ? void 0 : z.value && d.original || d.title
          }, [
            u("div", Dp, [
              d.cover ? (x(), C(ce, { key: 0 }, [
                u("div", jp, [
                  u("img", {
                    src: d.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, Fp)
                ]),
                u("img", {
                  src: d.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, Np)
              ], 64)) : (x(), C("div", Vp, N(d.title), 1)),
              P.value ? (x(), xt(ee(fi), {
                key: 2,
                class: "veil"
              })) : te("", !0)
            ]),
            u("div", Hp, [
              u("strong", null, N(P.value ? "藏品 " + String(k + 1).padStart(2, "0") : z.value && d.original || d.title), 1),
              u("small", null, N(String(k + 1).padStart(2, "0")), 1)
            ]),
            P.value ? te("", !0) : (x(), C("span", Bp, N(d.dev), 1))
          ], 8, Ip))), 128)),
          O.value && !r.value.length ? (x(), C("article", Up, [
            Z(ee(di)),
            u("h2", null, N(F.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            F.value && !o.value.list ? (x(), C(ce, { key: 0 }, [
              f[29] || (f[29] = u("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              ee(X) ? (x(), C("button", {
                key: 0,
                class: "accent",
                onClick: f[5] || (f[5] = (d) => l.value?.open())
              }, "导入游戏")) : te("", !0),
              u("button", {
                class: ze({ accent: !ee(X) }),
                onClick: f[6] || (f[6] = (d) => S("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (x(), C("button", Kp, "新建分组")) : (x(), C("button", Wp, "清空搜索和筛选"))
          ])) : te("", !0)
        ], 2)
      ]),
      u("dialog", {
        ref_key: "settings",
        ref: R,
        class: "prefs"
      }, [
        u("div", qp, [
          f[30] || (f[30] = u("h2", null, "设置", -1)),
          u("button", {
            type: "button",
            onClick: f[7] || (f[7] = (d) => R.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Z(ee(jt))
          ])
        ]),
        u("section", null, [
          u("button", {
            role: "switch",
            "aria-checked": z.value,
            onClick: H
          }, [
            Z(ee(Uu)),
            f[31] || (f[31] = re("优先显示原名", -1)),
            f[32] || (f[32] = u("i", null, null, -1))
          ], 8, zp),
          f[35] || (f[35] = u("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          u("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": P.value,
            onClick: v
          }, [
            Z(ee(fi)),
            f[33] || (f[33] = re("隐蔽模式", -1)),
            f[34] || (f[34] = u("i", null, null, -1))
          ], 8, Gp),
          f[36] || (f[36] = u("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        u("details", Jp, [
          f[48] || (f[48] = u("summary", null, "内置 AI 助手（可选）", -1)),
          u("form", {
            class: "aiConfig",
            onSubmit: We(p, ["prevent"])
          }, [
            f[46] || (f[46] = u("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
            u("label", null, [
              f[37] || (f[37] = re("服务商", -1)),
              Ze(u("select", {
                "onUpdate:modelValue": f[8] || (f[8] = (d) => me.value = d),
                onChange: Fe
              }, [
                (x(), C(ce, null, Ne(se, (d) => u("option", {
                  key: d.id,
                  value: d.id
                }, N(d.label), 9, Yp)), 64))
              ], 544), [
                [xu, me.value]
              ])
            ]),
            u("label", null, [
              f[38] || (f[38] = re("接口地址", -1)),
              Ze(u("input", {
                "onUpdate:modelValue": f[9] || (f[9] = (d) => ue.value = d),
                type: "url",
                maxlength: "2048",
                placeholder: me.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
              }, null, 8, Xp), [
                [ft, ue.value]
              ])
            ]),
            u("label", null, [
              f[39] || (f[39] = re("API Key", -1)),
              Ze(u("input", {
                "onUpdate:modelValue": f[10] || (f[10] = (d) => $e.value = d),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: oe.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
              }, null, 8, Zp), [
                [ft, $e.value]
              ])
            ]),
            u("label", null, [
              f[40] || (f[40] = re("模型 ", -1)),
              u("div", Qp, [
                Ze(u("input", {
                  "onUpdate:modelValue": f[11] || (f[11] = (d) => le.value = d),
                  list: "aiModelOptions",
                  required: "",
                  maxlength: "200",
                  placeholder: "可手动输入，或点右侧读取模型列表"
                }, null, 512), [
                  [ft, le.value]
                ]),
                u("datalist", eh, [
                  (x(!0), C(ce, null, Ne(V.value, (d) => (x(), C("option", {
                    key: d.id,
                    value: d.id
                  }, N(d.name || d.id), 9, th))), 128))
                ]),
                u("button", {
                  type: "button",
                  disabled: Ke.value || Ce.value,
                  onClick: _
                }, N(Ke.value ? "读取中…" : "读取模型"), 9, nh)
              ])
            ]),
            V.value.length ? (x(), C("small", sh, "已读取 " + N(V.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : te("", !0),
            u("details", lh, [
              f[43] || (f[43] = u("summary", null, "外部 MCP 工具", -1)),
              f[44] || (f[44] = u("p", null, "仅连接受信任的 Streamable HTTP 服务。助手可读取已选工具的说明，调用前会展示参数并请求确认。外部操作无法撤销。", -1)),
              u("label", null, [
                f[41] || (f[41] = re("服务地址", -1)),
                Ze(u("input", {
                  type: "url",
                  "onUpdate:modelValue": f[12] || (f[12] = (d) => de.value.mcp_url = d),
                  placeholder: "http://127.0.0.1:8000/mcp"
                }, null, 512), [
                  [
                    ft,
                    de.value.mcp_url,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              u("label", null, [
                f[42] || (f[42] = re("允许的工具", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": f[13] || (f[13] = (d) => de.value.mcp_tools = d),
                  placeholder: "以逗号分隔工具名"
                }, null, 512), [
                  [
                    ft,
                    de.value.mcp_tools,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              f[45] || (f[45] = u("small", null, "地址和工具名都清空后保存即可停用。", -1))
            ]),
            f[47] || (f[47] = u("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            u("div", ih, [
              u("button", {
                class: "accent",
                type: "submit",
                disabled: Ce.value || He.value
              }, "保存配置", 8, oh),
              u("button", {
                type: "button",
                disabled: Ce.value || He.value || !le.value.trim(),
                onClick: c
              }, N(He.value ? "测试中…" : "测试连接"), 9, rh),
              oe.value ? (x(), C("button", {
                key: 0,
                type: "button",
                disabled: Ce.value,
                onClick: y
              }, "停用并清除 Key", 8, ah)) : te("", !0)
            ]),
            u("small", uh, N(ge.value), 1)
          ], 32)
        ]),
        u("details", ch, [
          f[57] || (f[57] = u("summary", null, "使用帮助 · GameVault 1.0", -1)),
          u("section", null, [
            f[52] || (f[52] = Da("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手只提供受限收藏工具，不是通用 shell。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            u("div", fh, [
              u("button", {
                disabled: !K.value,
                onClick: E
              }, "复制 MCP 配置", 8, dh),
              u("small", ph, N(I.value), 1)
            ]),
            u("details", null, [
              f[49] || (f[49] = u("summary", null, "如何连接", -1)),
              f[50] || (f[50] = u("p", null, [
                re("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                u("code", null, "python -m pip install -r requirements.txt"),
                re("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              u("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: K.value,
                rows: "7"
              }, null, 8, hh),
              f[51] || (f[51] = u("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            f[53] || (f[53] = u("h3", null, "备份与迁移", -1)),
            f[54] || (f[54] = u("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            f[55] || (f[55] = u("h3", null, "常见问题", -1)),
            f[56] || (f[56] = u("ul", null, [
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
Eu(vh).mount("#app");
