// @__NO_SIDE_EFFECTS__
function fl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const je = {}, on = [], Tt = () => {
}, wi = () => !1, ks = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ws = (e) => e.startsWith("onUpdate:"), We = Object.assign, pl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, sr = Object.prototype.hasOwnProperty, Ae = (e, t) => sr.call(e, t), he = Array.isArray, Jt = (e) => kn(e) === "[object Map]", Ht = (e) => kn(e) === "[object Set]", El = (e) => kn(e) === "[object Date]", we = (e) => typeof e == "function", He = (e) => typeof e == "string", Pt = (e) => typeof e == "symbol", Oe = (e) => e !== null && typeof e == "object", _i = (e) => (Oe(e) || we(e)) && we(e.then) && we(e.catch), xi = Object.prototype.toString, kn = (e) => xi.call(e), lr = (e) => kn(e).slice(8, -1), $i = (e) => kn(e) === "[object Object]", vl = (e) => He(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, En = /* @__PURE__ */ fl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ir = 1e4, _s = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > ir && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, or = /-\w/g, it = /* @__PURE__ */ _s((e) => e.replace(or, (t) => t.slice(1).toUpperCase())), rr = /\B([A-Z])/g, Zt = /* @__PURE__ */ _s(
  (e) => e.replace(rr, "-$1").toLowerCase()
), xs = /* @__PURE__ */ _s((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ds = /* @__PURE__ */ _s((e) => e ? `on${xs(e)}` : ""), Mt = (e, t) => !Object.is(e, t), is = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ci = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Gn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, ar = (e) => {
  const t = He(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Tl;
const $s = () => Tl || (Tl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Je(e) {
  if (he(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = He(s) ? fr(s) : Je(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (He(e) || Oe(e))
    return e;
}
const ur = /;(?![^(]*\))/g, cr = /:([^]+)/, dr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function fr(e) {
  const t = {};
  return e.replace(dr, (n) => n.startsWith("/*") ? "" : n).split(ur).forEach((n) => {
    if (n) {
      const s = n.split(cr);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function qe(e) {
  let t = "";
  if (He(e))
    t = e;
  else if (he(e))
    for (let n = 0; n < e.length; n++) {
      const s = qe(e[n]);
      s && (t += s + " ");
    }
  else if (Oe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const pr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", vr = /* @__PURE__ */ fl(pr);
function Si(e) {
  return !!e || e === "";
}
function hr(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = Bt(e[l], t[l], n);
  return s;
}
function Al(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), l = new Uint8Array(s.length);
  for (const i of e) {
    let r = -1;
    for (let a = 0; a < s.length; a++)
      if (!l[a] && Bt(i, s[a], n)) {
        r = a;
        break;
      }
    if (r < 0) return !1;
    l[r] = 1;
  }
  return !0;
}
function mr(e, t, n) {
  let s = Jt(e), l = Jt(t);
  if (s || l || (s = Ht(e), l = Ht(t), s || l))
    return s && l ? Al(e, t, n) : !1;
  const i = Object.keys(e).length, r = Object.keys(t).length;
  if (i !== r)
    return !1;
  for (const a in e) {
    const u = Ae(e, a), f = Ae(t, a);
    if (u && !f || !u && f || !Bt(e[a], t[a], n))
      return !1;
  }
  return Ll(e) === Ll(t);
}
function Pl(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [l, i] = n;
  if (l.has(e) || i.has(t))
    return l.get(e) === t && i.get(t) === e;
  l.set(e, t), i.set(t, e);
  const r = s(e, t, n);
  return l.delete(e), i.delete(t), r;
}
function Bt(e, t, n) {
  if (e === t) return !0;
  let s = El(e), l = El(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = Pt(e), l = Pt(t), s || l ? e === t : (s = he(e), l = he(t), s || l ? s && l ? Pl(e, t, n, hr) : !1 : (s = Oe(e), l = Oe(t), s || l ? !s || !l ? !1 : Pl(e, t, n, mr) : String(e) === String(t))));
}
function hl(e, t) {
  return e.findIndex((n) => Bt(n, t));
}
function Ll(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? kn(e) : String(e);
}
const Mi = (e) => !!(e && e.__v_isRef === !0), R = (e) => He(e) ? e : e == null ? "" : he(e) || Oe(e) && (e.toString === xi || !we(e.toString)) ? Mi(e) ? R(e.value) : JSON.stringify(e, Ei, 2) : String(e), Ei = (e, t) => Mi(t) ? Ei(e, t.value) : Jt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[js(s, i) + " =>"] = l, n),
    {}
  )
} : Ht(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => js(n))
} : Pt(t) ? js(t) : Oe(t) && !he(t) && !$i(t) ? String(t) : t, js = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Pt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Ke;
class Ti {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ke && (Ke.active ? (this.parent = Ke, this.index = (Ke.scopes || (Ke.scopes = [])).push(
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
      const n = Ke;
      try {
        return Ke = this, t();
      } finally {
        Ke = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ke, Ke = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ke === this)
        Ke = this.prevScope;
      else {
        let t = Ke;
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
function Ai() {
  return Ke;
}
function gr(e, t = !1) {
  Ke && (Ke.active ? Ke.cleanups.push(e) : e());
}
let Ne;
const Fs = /* @__PURE__ */ new WeakSet();
class Pi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ke && (Ke.active ? Ke.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Fs.has(this) && (Fs.delete(this), this.trigger()));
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
    this.flags |= 2, Ol(this), Ii(this);
    const t = Ne, n = bt;
    Ne = this, bt = !0;
    try {
      return this.fn();
    } finally {
      Ri(this), Ne = t, bt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        yl(t);
      this.deps = this.depsTail = void 0, Ol(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Fs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    el(this) && this.run();
  }
  get dirty() {
    return el(this);
  }
}
let Li = 0, Tn, An;
function Oi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = An, An = e;
    return;
  }
  e.next = Tn, Tn = e;
}
function ml() {
  Li++;
}
function gl() {
  if (--Li > 0)
    return;
  if (An) {
    let t = An;
    for (An = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Tn; ) {
    let t = Tn;
    for (Tn = void 0; t; ) {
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
function Ii(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ri(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), yl(s), yr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function el(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Di(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Di(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === jn) || (e.globalVersion = jn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !el(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ne, s = bt;
  Ne = e, bt = !0;
  try {
    Ii(e);
    const l = e.fn(e._value);
    (t.version === 0 || Mt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ne = n, bt = s, Ri(e), e.flags &= -3;
  }
}
function yl(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      yl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function yr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let bt = !0;
const ji = [];
function Lt() {
  ji.push(bt), bt = !1;
}
function Ot() {
  const e = ji.pop();
  bt = e === void 0 ? !0 : e;
}
function Ol(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ne;
    Ne = void 0;
    try {
      t();
    } finally {
      Ne = n;
    }
  }
}
let jn = 0;
class br {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class bl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ne || !bt || Ne === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ne)
      n = this.activeLink = new br(Ne, this), Ne.deps ? (n.prevDep = Ne.depsTail, Ne.depsTail.nextDep = n, Ne.depsTail = n) : Ne.deps = Ne.depsTail = n, Fi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Ne.depsTail, n.nextDep = void 0, Ne.depsTail.nextDep = n, Ne.depsTail = n, Ne.deps === n && (Ne.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, jn++, this.notify(t);
  }
  notify(t) {
    ml();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      gl();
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
const tl = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ Symbol(
  ""
), nl = /* @__PURE__ */ Symbol(
  ""
), mn = /* @__PURE__ */ Symbol(
  ""
);
function Ye(e, t, n) {
  if (bt && Ne) {
    let s = tl.get(e);
    s || tl.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new bl()), l.map = s, l.key = n), l.track();
  }
}
function Nt(e, t, n, s, l, i) {
  const r = tl.get(e);
  if (!r) {
    jn++;
    return;
  }
  const a = (u) => {
    u && u.trigger();
  };
  if (ml(), t === "clear")
    r.forEach(a);
  else {
    const u = he(e), f = u && vl(n);
    if (u && n === "length") {
      const p = Number(s);
      r.forEach((g, C) => {
        (C === "length" || C === mn || !Pt(C) && C >= p) && a(g);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), f && a(r.get(mn)), t) {
        case "add":
          u ? f && a(r.get("length")) : (a(r.get(rn)), Jt(e) && a(r.get(nl)));
          break;
        case "delete":
          u || (a(r.get(rn)), Jt(e) && a(r.get(nl)));
          break;
        case "set":
          Jt(e) && a(r.get(rn));
          break;
      }
  }
  gl();
}
function dn(e) {
  const t = /* @__PURE__ */ Te(e);
  return t === e || (Ye(t, "iterate", mn), /* @__PURE__ */ ct(e)) ? t : /* @__PURE__ */ kt(e) ? /* @__PURE__ */ Vt(e) ? t.map((n) => Yt(dt(n))) : t.map(Yt) : t.map(dt);
}
function Cs(e) {
  return Ye(e = /* @__PURE__ */ Te(e), "iterate", mn), e;
}
const kr = (e) => Yt(dt(e));
function Ft(e) {
  return /* @__PURE__ */ kt(e) ? /* @__PURE__ */ Vt(e) ? kr : Yt : dt;
}
const wr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ns(this, Symbol.iterator, Ft(this));
  },
  concat(...e) {
    return dn(this).concat(
      ...e.map((t) => he(t) ? dn(t) : t)
    );
  },
  entries() {
    const e = Ft(this);
    return Ns(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Rt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Rt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(Ft(this)),
      arguments
    );
  },
  find(e, t) {
    return Rt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ft(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return Rt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Rt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ft(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Rt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Rt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Vs(this, "includes", e);
  },
  indexOf(...e) {
    return Vs(this, "indexOf", e);
  },
  join(e) {
    return dn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Vs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Rt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return wn(this, "pop");
  },
  push(...e) {
    return wn(this, "push", e);
  },
  reduce(e, ...t) {
    return Rl(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Rl(this, "reduceRight", e, t);
  },
  shift() {
    return wn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Rt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return wn(this, "splice", e);
  },
  toReversed() {
    return dn(this).toReversed();
  },
  toSorted(e) {
    return dn(this).toSorted(e);
  },
  toSpliced(...e) {
    return dn(this).toSpliced(...e);
  },
  unshift(...e) {
    return wn(this, "unshift", e);
  },
  values() {
    return Ns(this, "values", Ft(this));
  }
};
function Ns(e, t, n) {
  const s = Cs(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ ct(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const r = Object.create(Object.getPrototypeOf(i));
      return r.next = () => Il(i.next(), n), l !== Ni[t] && Object.defineProperties(r, {
        return: {
          get() {
            const a = i.return;
            return typeof a == "function" ? a.bind(i) : a;
          }
        },
        throw: {
          get() {
            const a = i.throw;
            return typeof a == "function" ? a.bind(i) : a;
          }
        }
      }), r;
    }
    i._next = i.next, i.next = () => Il(i._next(), n);
  }
  return i;
}
function Il(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Ni = Array.prototype;
function Rt(e, t, n, s, l, i) {
  const r = Cs(e), a = r !== e && !/* @__PURE__ */ ct(e), u = r[t];
  if (u !== Ni[t]) {
    const g = u.apply(e, i);
    return a ? dt(g) : g;
  }
  let f = n;
  if (r !== e)
    if (a) {
      const g = Ft(e);
      f = function(C, q) {
        return n.call(this, g(C), q, e);
      };
    } else n.length > 2 && (f = function(g, C) {
      return n.call(this, g, C, e);
    });
  const p = u.call(r, f, s);
  return a && l ? l(p) : p;
}
function Rl(e, t, n, s) {
  const l = Cs(e), i = l !== e && !/* @__PURE__ */ ct(e);
  let r = n, a = !1;
  if (l !== e)
    if (i) {
      const f = Ft(e);
      a = s.length === 0, r = function(p, g, C) {
        return a && (a = !1, p = f(p)), n.call(this, p, f(g), C, e);
      };
    } else n.length > 3 && (r = function(f, p, g) {
      return n.call(this, f, p, g, e);
    });
  const u = l[t](r, ...s);
  return a ? Ft(e)(u) : u;
}
function Vs(e, t, n) {
  const s = /* @__PURE__ */ Te(e);
  Ye(s, "iterate", mn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ _l(n[0]) ? (n[0] = /* @__PURE__ */ Te(n[0]), s[t](...n)) : l;
}
function wn(e, t, n = []) {
  Lt(), ml();
  const s = (/* @__PURE__ */ Te(e))[t].apply(e, n);
  return gl(), Ot(), s;
}
const _r = /* @__PURE__ */ fl("__proto__,__v_isRef,__isVue"), Vi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Pt)
);
function xr(e) {
  Pt(e) || (e = String(e));
  const t = /* @__PURE__ */ Te(this);
  return Ye(t, "has", e), t.hasOwnProperty(e);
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
      return s === (l ? i ? Or : Ui : i ? qi : zi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = he(t);
    if (!l) {
      let u;
      if (r && (u = wr[n]))
        return u;
      if (n === "hasOwnProperty")
        return xr;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ue(t) ? t : s
    );
    if ((Pt(n) ? Vi.has(n) : _r(n)) || (l || Ye(t, "get", n), i))
      return a;
    if (/* @__PURE__ */ Ue(a)) {
      const u = r && vl(n) ? a : a.value;
      return l && Oe(u) ? /* @__PURE__ */ ll(u) : u;
    }
    return Oe(a) ? l ? /* @__PURE__ */ ll(a) : /* @__PURE__ */ Ss(a) : a;
  }
}
class Bi extends Hi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const r = he(t) && vl(n);
    if (!this._isShallow) {
      const f = /* @__PURE__ */ kt(i);
      if (!/* @__PURE__ */ ct(s) && !/* @__PURE__ */ kt(s) && (i = /* @__PURE__ */ Te(i), s = /* @__PURE__ */ Te(s)), !r && /* @__PURE__ */ Ue(i) && !/* @__PURE__ */ Ue(s))
        return f || (i.value = s), !0;
    }
    const a = r ? Number(n) < t.length : Ae(t, n), u = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ue(t) ? t : l
    );
    return t === /* @__PURE__ */ Te(l) && u && (a ? Mt(s, i) && Nt(t, "set", n, s) : Nt(t, "add", n, s)), u;
  }
  deleteProperty(t, n) {
    const s = Ae(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && Nt(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Pt(n) || !Vi.has(n)) && Ye(t, "has", n), s;
  }
  ownKeys(t) {
    return Ye(
      t,
      "iterate",
      he(t) ? "length" : rn
    ), Reflect.ownKeys(t);
  }
}
class $r extends Hi {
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
const Cr = /* @__PURE__ */ new Bi(), Sr = /* @__PURE__ */ new $r(), Mr = /* @__PURE__ */ new Bi(!0);
const sl = (e) => e, Xn = (e) => Reflect.getPrototypeOf(e);
function Er(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ Te(l), r = Jt(i), a = e === "entries" || e === Symbol.iterator && r, u = e === "keys" && r, f = l[e](...s), p = n ? sl : t ? Yt : dt;
    return !t && Ye(
      i,
      "iterate",
      u ? nl : rn
    ), We(
      // inheriting all iterator properties
      Object.create(f),
      {
        // iterator protocol
        next() {
          const { value: g, done: C } = f.next();
          return C ? { value: g, done: C } : {
            value: a ? [p(g[0]), p(g[1])] : p(g),
            done: C
          };
        }
      }
    );
  };
}
function Zn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Tr(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, r = /* @__PURE__ */ Te(i), a = /* @__PURE__ */ Te(l);
      e || (Mt(l, a) && Ye(r, "get", l), Ye(r, "get", a));
      const { has: u } = Xn(r), f = t ? sl : e ? Yt : dt;
      if (u.call(r, l))
        return f(i.get(l));
      if (u.call(r, a))
        return f(i.get(a));
      i !== r && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Ye(/* @__PURE__ */ Te(l), "iterate", rn), l.size;
    },
    has(l) {
      const i = this.__v_raw, r = /* @__PURE__ */ Te(i), a = /* @__PURE__ */ Te(l);
      return e || (Mt(l, a) && Ye(r, "has", l), Ye(r, "has", a)), l === a ? i.has(l) : i.has(l) || i.has(a);
    },
    forEach(l, i) {
      const r = this, a = r.__v_raw, u = /* @__PURE__ */ Te(a), f = t ? sl : e ? Yt : dt;
      return !e && Ye(u, "iterate", rn), a.forEach((p, g) => l.call(i, f(p), f(g), r));
    }
  };
  return We(
    n,
    e ? {
      add: Zn("add"),
      set: Zn("set"),
      delete: Zn("delete"),
      clear: Zn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ Te(this), r = Xn(i), a = /* @__PURE__ */ Te(l), u = !t && !/* @__PURE__ */ ct(l) && !/* @__PURE__ */ kt(l) ? a : l;
        return r.has.call(i, u) || Mt(l, u) && r.has.call(i, l) || Mt(a, u) && r.has.call(i, a) || (i.add(u), Nt(i, "add", u, u)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ ct(i) && !/* @__PURE__ */ kt(i) && (i = /* @__PURE__ */ Te(i));
        const r = /* @__PURE__ */ Te(this), { has: a, get: u } = Xn(r);
        let f = a.call(r, l);
        f || (l = /* @__PURE__ */ Te(l), f = a.call(r, l));
        const p = u.call(r, l);
        return r.set(l, i), f ? Mt(i, p) && Nt(r, "set", l, i) : Nt(r, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ Te(this), { has: r, get: a } = Xn(i);
        let u = r.call(i, l);
        u || (l = /* @__PURE__ */ Te(l), u = r.call(i, l)), a && a.call(i, l);
        const f = i.delete(l);
        return u && Nt(i, "delete", l, void 0), f;
      },
      clear() {
        const l = /* @__PURE__ */ Te(this), i = l.size !== 0, r = l.clear();
        return i && Nt(
          l,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((l) => {
    n[l] = Er(l, e, t);
  }), n;
}
function kl(e, t) {
  const n = Tr(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    Ae(n, l) && l in s ? n : s,
    l,
    i
  );
}
const Ar = {
  get: /* @__PURE__ */ kl(!1, !1)
}, Pr = {
  get: /* @__PURE__ */ kl(!1, !0)
}, Lr = {
  get: /* @__PURE__ */ kl(!0, !1)
};
const zi = /* @__PURE__ */ new WeakMap(), qi = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap();
function Ir(e) {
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
function Ss(e) {
  return /* @__PURE__ */ kt(e) ? e : wl(
    e,
    !1,
    Cr,
    Ar,
    zi
  );
}
// @__NO_SIDE_EFFECTS__
function Wi(e) {
  return wl(
    e,
    !1,
    Mr,
    Pr,
    qi
  );
}
// @__NO_SIDE_EFFECTS__
function ll(e) {
  return wl(
    e,
    !0,
    Sr,
    Lr,
    Ui
  );
}
function wl(e, t, n, s, l) {
  if (!Oe(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const r = Ir(lr(e));
  if (r === 0)
    return e;
  const a = new Proxy(
    e,
    r === 2 ? s : n
  );
  return l.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
  return /* @__PURE__ */ kt(e) ? /* @__PURE__ */ Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ct(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function _l(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Te(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Te(t) : e;
}
function Rr(e) {
  return !Ae(e, "__v_skip") && Object.isExtensible(e) && Ci(e, "__v_skip", !0), e;
}
const dt = (e) => Oe(e) ? /* @__PURE__ */ Ss(e) : e, Yt = (e) => Oe(e) ? /* @__PURE__ */ ll(e) : e;
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Z(e) {
  return Ki(e, !1);
}
// @__NO_SIDE_EFFECTS__
function fn(e) {
  return Ki(e, !0);
}
function Ki(e, t) {
  return /* @__PURE__ */ Ue(e) ? e : new Dr(e, t);
}
class Dr {
  constructor(t, n) {
    this.dep = new bl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Te(t), this._value = n ? t : dt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ ct(t) || /* @__PURE__ */ kt(t);
    t = s ? t : /* @__PURE__ */ Te(t), Mt(t, n) && (this._rawValue = t, this._value = s ? t : dt(t), this.dep.trigger());
  }
}
function te(e) {
  return /* @__PURE__ */ Ue(e) ? e.value : e;
}
const jr = {
  get: (e, t, n) => t === "__v_raw" ? e : te(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Ue(l) && !/* @__PURE__ */ Ue(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gi(e) {
  return /* @__PURE__ */ Vt(e) ? e : new Proxy(e, jr);
}
class Fr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new bl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = jn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ne !== this)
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
function Nr(e, t, n = !1) {
  let s, l;
  return we(e) ? s = e : (s = e.get, l = e.set), new Fr(s, l, n);
}
const Qn = {}, as = /* @__PURE__ */ new WeakMap();
let sn;
function Vr(e, t = !1, n = sn) {
  if (n) {
    let s = as.get(n);
    s || as.set(n, s = []), s.push(e);
  }
}
function Hr(e, t, n = je) {
  const { immediate: s, deep: l, once: i, scheduler: r, augmentJob: a, call: u, onStop: f } = n, p = (J) => l ? J : /* @__PURE__ */ ct(J) || l === !1 || l === 0 ? xt(J, 1) : xt(J);
  let g, C, q, z, N = !1, _ = !1;
  if (/* @__PURE__ */ Ue(e) ? (C = () => e.value, N = /* @__PURE__ */ ct(e)) : /* @__PURE__ */ Vt(e) ? (C = () => p(e), N = !0) : he(e) ? (_ = !0, N = e.some((J) => /* @__PURE__ */ Vt(J) || /* @__PURE__ */ ct(J)), C = () => e.map((J) => {
    if (/* @__PURE__ */ Ue(J))
      return J.value;
    if (/* @__PURE__ */ Vt(J))
      return p(J);
    if (we(J))
      return u ? u(J, 2) : J();
  })) : we(e) ? t ? C = u ? () => u(e, 2) : e : C = () => {
    if (q) {
      Lt();
      try {
        q();
      } finally {
        Ot();
      }
    }
    const J = sn;
    sn = g;
    try {
      return u ? u(e, 3, [z]) : e(z);
    } finally {
      sn = J;
    }
  } : C = Tt, t && l) {
    const J = C, re = l === !0 ? 1 / 0 : l;
    C = () => xt(J(), _ ? re + 1 : re);
  }
  const V = Ai(), M = () => {
    g.stop(), V && V.active && pl(V.effects, g);
  };
  let G = !1;
  if (i && t) {
    const J = t;
    t = (...re) => {
      G = !0;
      try {
        return J(...re);
      } finally {
        M();
      }
    };
  }
  let D = _ ? new Array(e.length).fill(Qn) : Qn;
  const ue = (J) => {
    if (!(G || !(g.flags & 1) || !g.dirty && !J))
      if (t) {
        const re = g.run();
        if (J || l || N || (_ ? re.some((K, j) => Mt(K, D[j])) : Mt(re, D))) {
          const K = sn;
          Lt();
          try {
            q && q(), sn = g;
            const j = [
              re,
              // pass undefined as the old value when it's changed for the first time
              D === Qn ? void 0 : _ && D[0] === Qn ? [] : D,
              z
            ];
            D = re, u ? u(t, 3, j) : (
              // @ts-expect-error
              t(...j)
            );
          } finally {
            sn = K, Ot();
          }
        }
      } else
        g.run();
  };
  return a && a(ue), g = new Pi(C), g.scheduler = r ? () => r(ue, !1) : ue, z = (J) => Vr(J, !1, g), q = g.onStop = () => {
    const J = as.get(g);
    if (J) {
      if (u)
        u(J, 4);
      else
        for (const re of J) re();
      as.delete(g);
    }
  }, f && (g.onStop = () => {
    q(), f();
  }), t ? s ? ue(!0) : D = g.run() : r ? r(ue.bind(null, !0), !0) : g.run(), M.pause = g.pause.bind(g), M.resume = g.resume.bind(g), M.stop = M, M;
}
function xt(e, t = 1 / 0, n) {
  if (t <= 0 || !Oe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ue(e))
    xt(e.value, t, n);
  else if (he(e))
    if (/* @__PURE__ */ Vt(e) && !/* @__PURE__ */ kt(e) && !/* @__PURE__ */ ct(e)) {
      const s = /* @__PURE__ */ Te(e);
      Ye(s, "iterate", mn);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        xt(/* @__PURE__ */ Ue(i) ? i : dt(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        xt(e[s], t, n);
  else if (Ht(e) || Jt(e))
    e.forEach((s) => {
      xt(s, t, n);
    });
  else if ($i(e)) {
    for (const l in e)
      xt(e[l], t, n);
    const s = /* @__PURE__ */ Te(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && xt(e[l], t, n);
  }
  return e;
}
function Jn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    Ms(l, t, n);
  }
}
function mt(e, t, n, s) {
  if (we(e)) {
    const l = Jn(e, t, n, s);
    return l && _i(l) && l.catch((i) => {
      Ms(i, t, n, void 0, !0);
    }), l;
  }
  if (he(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(mt(e[i], t, n, s));
    return l;
  }
}
function Ms(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: a } = t && t.appContext.config || je;
  if (t) {
    let u = t.parent;
    const f = t.proxy, p = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; u; ) {
      const g = u.ec;
      if (g && !u.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || u.scope.active)) {
        for (let C = 0; C < g.length; C++)
          if (g[C](e, f, p) === !1)
            return;
      }
      u = u.parent;
    }
    if (r) {
      Lt(), Jn(r, null, 10, [
        e,
        f,
        p
      ]), Ot();
      return;
    }
  }
  Br(e, n, i, s, a);
}
function Br(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const lt = [];
let yt = -1;
const $t = [];
let Wt = null, pn = 0;
const Ji = /* @__PURE__ */ Promise.resolve();
let us = null;
function vt(e) {
  const t = us || Ji;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function zr(e) {
  let t = yt + 1, n = lt.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = lt[s], i = Fn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Es(e) {
  if (!(e.flags & 1)) {
    const t = Fn(e), n = lt[lt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Fn(n) ? lt.push(e) : lt.splice(zr(t), 0, e), e.flags |= 1, Yi();
  }
}
function Yi() {
  us || (us = Ji.then(Qi));
}
function qr(e) {
  if (!he(e))
    Wt && e.id === -1 ? Wt.splice(pn + 1, 0, e) : e.flags & 1 || ($t.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      $t.push(e[t]);
  Yi();
}
function Xi(e, t, n, s = yt + 1) {
  for (; s < lt.length; s++) {
    const l = lt[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      lt.splice(s, 1), s = e ? s - 1 : yt, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Zi(e, t, n = 0) {
  if ($t.length) {
    let s = $t, l = 0;
    if (t) {
      s = [];
      for (let r = 0; r < $t.length; r++) {
        const a = $t[r];
        (a.i !== void 0 ? !a.i || a.i.uid < n : t.has(a)) ? $t[l++] = a : s.push(a);
      }
    }
    const i = [...new Set(s)].sort((r, a) => Fn(r) - Fn(a));
    if ($t.length = l, Wt) {
      for (let r = 0; r < i.length; r++)
        Wt.push(i[r]);
      return;
    }
    for (Wt = i, pn = 0; pn < Wt.length; pn++) {
      const r = Wt[pn];
      r.flags & 4 && (r.flags &= -2), r.flags & 8 || r(), r.flags &= -2;
    }
    Wt = null, pn = 0;
  }
}
let Hs = !1;
function Ur(e, t) {
  if (Hs) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set($t);
  e(), Hs = !0;
  try {
    Xi(void 0, t), Zi(void 0, n, t);
  } finally {
    Hs = !1;
  }
}
const Fn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Qi(e) {
  try {
    for (yt = 0; yt < lt.length; yt++) {
      const t = lt[yt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Jn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; yt < lt.length; yt++) {
      const t = lt[yt];
      t && (t.flags &= -2);
    }
    yt = -1, lt.length = 0, Zi(), us = null, (lt.length || $t.length) && Qi();
  }
}
let at = null, eo = null;
function cs(e) {
  const t = at;
  return at = e, eo = e && e.type.__scopeId || null, t;
}
function gn(e, t = at, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && vs(-1);
    const i = cs(t), r = un.length;
    let a;
    try {
      a = e(...l);
    } finally {
      for (let u = un.length; u > r; u--) Lo();
      cs(i), s._d && vs(1);
    }
    return a;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function st(e, t) {
  if (at === null)
    return e;
  const n = Rs(at), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let r = i[0];
    const a = i[1], u = i[2], f = i[3] === void 0 ? je : i[3];
    r && (we(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && xt(a), s.push({
      dir: r,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: u,
      modifiers: f
    }));
  }
  return e;
}
function Qt(e, t, n, s) {
  let l = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const a = t && t._mount;
    a && (a._latest = e, e._mount = a);
  } else if (s === "mounted") {
    const a = e._latest;
    e._mount = e._latest = void 0, a && (l = a, a._mount = void 0);
  }
  const i = l.dirs, r = t && t.dirs;
  for (let a = 0; a < i.length; a++) {
    let u = i[a];
    r ? u.oldValue = r[a].value : s === "mounted" && u.oldValue !== void 0 && (u = We({}, u, { oldValue: void 0 }));
    let f = u.dir[s];
    f && (Lt(), mt(f, n, 8, [
      e.el,
      u,
      l,
      t
    ]), Ot());
  }
}
function Wr(e, t) {
  if (Ze) {
    let n = Ze.provides;
    const s = Ze.parent && Ze.parent.provides;
    s === n && (n = Ze.provides = Object.create(s)), n[e] = t;
  }
}
function os(e, t, n = !1) {
  const s = Do();
  if (s || vn) {
    let l = vn ? vn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && we(t) ? t.call(s && s.proxy) : t;
  }
}
const Kr = /* @__PURE__ */ Symbol.for("v-scx"), Gr = () => os(Kr);
function ht(e, t, n) {
  return to(e, t, n);
}
function to(e, t, n = je) {
  const { immediate: s, deep: l, flush: i, once: r } = n, a = We({}, n), u = t && s || !t && i !== "post";
  let f;
  if (qn) {
    if (i === "sync") {
      const z = Gr();
      f = z.__watcherHandles || (z.__watcherHandles = []);
    } else if (!u) {
      const z = () => {
      };
      return z.stop = Tt, z.resume = Tt, z.pause = Tt, z;
    }
  }
  let p = Ze, g;
  if (p && Ai() !== p.scope)
    if (p.scope.active) {
      const z = p.scope.run(() => new Ti());
      z.run(
        () => gr(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              p = null, g && (g.i = null);
            })
          )
        )
      ), a.onStop = () => z.stop();
    } else
      p = null;
  a.call = (z, N, _) => mt(z, p, N, _);
  let C = !1;
  i === "post" ? a.scheduler = (z) => {
    z.i = p, nt(z, p && p.suspense);
  } : i !== "sync" && (C = !0, a.scheduler = (z, N) => {
    N ? z() : Es(z);
  }), a.augmentJob = (z) => {
    g = z, t && (z.flags |= 4), C && (z.flags |= 2, p && (z.id = p.uid, z.i = p));
  };
  const q = Hr(e, t, a);
  return qn && (f ? f.push(q) : u && q()), q;
}
function Jr(e, t, n) {
  const s = this.proxy, l = He(e) ? e.includes(".") ? no(s, e) : () => s[e] : e.bind(s, s);
  let i;
  we(t) ? i = t : (i = t.handler, n = t);
  const r = Yn(this), a = to(l, i.bind(s), n);
  return r(), a;
}
function no(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const Yr = /* @__PURE__ */ Symbol("_vte"), Ts = (e) => e.__isTeleport, rt = /* @__PURE__ */ Symbol("_leaveCb"), _n = /* @__PURE__ */ Symbol("_enterCb");
function Xr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ps(() => {
    e.isMounted = !0;
  }), Ls(() => {
    e.isUnmounting = !0;
  }), e;
}
const ft = [Function, Array], so = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: ft,
  onEnter: ft,
  onAfterEnter: ft,
  onEnterCancelled: ft,
  // leave
  onBeforeLeave: ft,
  onLeave: ft,
  onAfterLeave: ft,
  onLeaveCancelled: ft,
  // appear
  onBeforeAppear: ft,
  onAppear: ft,
  onAfterAppear: ft,
  onAppearCancelled: ft
}, Zr = {
  name: "BaseTransition",
  props: so,
  setup(e, { slots: t }) {
    const n = Do(), s = Xr();
    return () => {
      const l = t.default && oo(t.default(), !0), i = l && l.length ? lo(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ne() : void 0
      );
      if (!i)
        return;
      const r = /* @__PURE__ */ Te(e), { mode: a } = r;
      if (s.isLeaving)
        return Bs(i);
      const u = ds(i);
      if (!u)
        return Bs(i);
      const f = il(
        u,
        r,
        s,
        n
      );
      u.type !== Qe && an(u, f);
      let p = n.subTree && ds(n.subTree);
      if (p && p.type !== Qe && !ln(p, u) && Nn(n.subTree)) {
        let g = il(
          p,
          r,
          s,
          n
        );
        if (an(p, g), a === "out-in" && u.type !== Qe)
          return s.isLeaving = !0, g.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const C = () => {
                  n.job.flags & 8 || n.update();
                };
                C.i = n, Es(C);
              } else
                n.update();
            delete g.afterLeave, p = void 0;
          }, Bs(i);
        a === "in-out" && u.type !== Qe ? g.delayLeave = (C, q, z) => {
          const N = io(
            s,
            p
          );
          N[String(p.key)] = p, C[rt] = () => {
            q(), C[rt] = void 0, delete f.delayedLeave, delete g.delayLeave, p = void 0;
          }, f.delayedLeave = () => {
            z(), delete f.delayedLeave, delete g.delayLeave, p = void 0;
          };
        } : p = void 0;
      } else p && (p = void 0);
      return i;
    };
  }
};
function lo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Qe) {
        t = n;
        break;
      }
  }
  return t;
}
const Qr = Zr;
function io(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function il(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: r = !1,
    onBeforeEnter: a,
    onEnter: u,
    onAfterEnter: f,
    onEnterCancelled: p,
    onBeforeLeave: g,
    onLeave: C,
    onAfterLeave: q,
    onLeaveCancelled: z,
    onBeforeAppear: N,
    onAppear: _,
    onAfterAppear: V,
    onAppearCancelled: M
  } = t, G = String(e.key), D = io(n, e), ue = (K, j) => {
    K && mt(
      K,
      s,
      9,
      j
    );
  }, J = (K, j) => {
    const U = j[1];
    ue(K, j), he(K) ? K.every((F) => F.length <= 1) && U() : K.length <= 1 && U();
  }, re = {
    mode: i,
    persisted: r,
    beforeEnter(K) {
      let j = a;
      if (!n.isMounted)
        if (l)
          j = N || a;
        else
          return;
      K[rt] && K[rt](
        !0
        /* cancelled */
      );
      const U = D[G];
      if (U && ln(e, U)) {
        let F = U.el[rt];
        if (!F) {
          const L = Nn(U);
          F = L && L.el[rt];
        }
        F && F();
      }
      ue(j, [K]);
    },
    enter(K) {
      if (K[rt]) {
        re.delayedLeave && re.delayedLeave();
        return;
      }
      let j = u, U = f, F = p;
      if (!n.isMounted)
        if (l)
          j = _ || u, U = V || f, F = M || p;
        else
          return;
      let L = !1;
      K[_n] = (me) => {
        L || (L = !0, me ? ue(F, [K]) : ue(U, [K]), re.delayedLeave && re.delayedLeave(), K[_n] = void 0);
      };
      const ae = K[_n].bind(null, !1);
      j ? J(j, [K, ae]) : ae();
    },
    leave(K, j) {
      const U = String(e.key);
      if (K[_n] && K[_n](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return j();
      ue(g, [K]);
      let F = !1;
      K[rt] = (ae) => {
        F || (F = !0, j(), ae ? ue(z, [K]) : ue(q, [K]), K[rt] = void 0, D[U] === e && delete D[U]);
      };
      const L = K[rt].bind(null, !1);
      D[U] = e, C ? J(C, [K, L]) : L();
    },
    clone(K) {
      const j = il(K, t, n, s);
      return j.afterLeave = () => {
        re.afterLeave && re.afterLeave();
      }, j.delayLeave = (U, F, L) => {
        re.delayLeave ? re.delayLeave(U, F, L) : L();
      }, j.delayedLeave = () => {
        re.delayedLeave && re.delayedLeave();
      }, j;
    }
  };
  return re;
}
function Bs(e) {
  if (As(e))
    return e = Xt(e), e.children = null, e;
}
function ds(e) {
  if (!As(e))
    return Ts(e.type) && e.children ? lo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && we(n.default))
      return n.default();
  }
}
function an(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    an(
      Ts(n.type) && ds(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && an(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ve && he(e.children)) {
    const n = bo(e.children, !1);
    n && an(n, t);
  }
}
function oo(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let r = e[i];
    const a = n == null ? r.key : String(n) + String(r.key != null ? r.key : i);
    r.type === ve ? (r.patchFlag & 128 && l++, s = s.concat(
      oo(r.children, t, a)
    )) : (t || r.type !== Qe) && s.push(a != null ? Xt(r, { key: a }) : r);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function Nn(e) {
  if (e.component)
    return Nn(e.component.subTree);
  if (e.type === ve) {
    const t = he(e.children) && bo(e.children, !1);
    return t ? Nn(t) : void 0;
  }
  if (e.type !== Qe)
    return e;
}
// @__NO_SIDE_EFFECTS__
function zt(e, t) {
  return we(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    We({ name: e.name }, t, { setup: e })
  ) : e;
}
function ro(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Dl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const fs = /* @__PURE__ */ new WeakMap();
function Pn(e, t, n, s, l = !1) {
  if (he(e)) {
    e.forEach(
      (N, _) => Pn(
        N,
        t && (he(t) ? t[_] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (Ln(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Pn(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? Rs(s.component) : s.el, r = l ? null : i, { i: a, r: u } = e, f = t && t.r, p = a.refs === je ? a.refs = {} : a.refs, g = a.setupState, C = /* @__PURE__ */ Te(g), q = g === je ? wi : (N) => Dl(p, N) ? !1 : Ae(C, N), z = (N, _) => !(_ && Dl(p, _));
  if (f != null && f !== u) {
    if (jl(t), He(f))
      p[f] = null, q(f) && (g[f] = null);
    else if (/* @__PURE__ */ Ue(f)) {
      const N = t;
      z(f, N.k) && (f.value = null), N.k && (p[N.k] = null);
    }
  }
  if (we(u))
    Jn(u, a, 12, [r, p]);
  else {
    const N = He(u), _ = /* @__PURE__ */ Ue(u);
    if (N || _) {
      const V = () => {
        if (e.f) {
          const M = N ? q(u) ? g[u] : p[u] : z() || !e.k ? u.value : p[e.k];
          if (l)
            he(M) && pl(M, i);
          else if (he(M))
            M.includes(i) || M.push(i);
          else if (N)
            p[u] = [i], q(u) && (g[u] = p[u]);
          else {
            const G = [i];
            z(u, e.k) && (u.value = G), e.k && (p[e.k] = G);
          }
        } else N ? (p[u] = r, q(u) && (g[u] = r)) : _ && (z(u, e.k) && (u.value = r), e.k && (p[e.k] = r));
      };
      if (r) {
        const M = () => {
          V(), fs.delete(e);
        };
        M.id = -1, fs.set(e, M), nt(M, n);
      } else
        jl(e), V();
    }
  }
}
function jl(e) {
  const t = fs.get(e);
  t && (t.flags |= 8, fs.delete(e));
}
$s().requestIdleCallback;
$s().cancelIdleCallback;
const Ln = (e) => !!e.type.__asyncLoader, As = (e) => e.type.__isKeepAlive;
function ea(e, t) {
  ao(e, "a", t);
}
function ta(e, t) {
  ao(e, "da", t);
}
function ao(e, t, n = Ze) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Vn(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      As(l.parent.vnode) && na(s, t, n, l), l = l.parent;
  }
}
function na(e, t, n, s) {
  const l = Vn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = Vn(
    "um",
    () => pl(s[t], l),
    n
  );
  i.flags = 16;
}
function Vn(e, t, n = Ze, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      Lt();
      const a = Yn(n), u = mt(t, n, e, r);
      return a(), Ot(), u;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const qt = (e) => (t, n = Ze) => {
  (!qn || e === "sp") && Vn(e, (...s) => t(...s), n);
}, sa = qt("bm"), Ps = qt("m"), la = qt(
  "bu"
), uo = qt("u"), Ls = qt(
  "bum"
), co = qt("um"), ia = qt(
  "sp"
), oa = qt("rtg"), ra = qt("rtc");
function aa(e, t = Ze) {
  Vn("ec", e, t);
}
const fo = "components";
function ua(e, t) {
  return vo(fo, e, !0, t) || e;
}
const po = /* @__PURE__ */ Symbol.for("v-ndc");
function ca(e) {
  return He(e) ? vo(fo, e, !1) || e : e || po;
}
function vo(e, t, n = !0, s = !1) {
  const l = at || Ze;
  if (l) {
    const i = l.type;
    {
      const a = Ja(
        i,
        !1
      );
      if (a && (a === t || a === it(t) || a === xs(it(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      Fl(l[e] || i[e], t) || // global registration
      Fl(l.appContext[e], t)
    );
    return !r && s ? i : r;
  }
}
function Fl(e, t) {
  return e && (e[t] || e[it(t)] || e[xs(it(t))]);
}
function De(e, t, n, s) {
  let l;
  const i = n, r = he(e);
  if (r || He(e)) {
    const a = r && /* @__PURE__ */ Vt(e);
    let u = !1, f = !1;
    a && (u = !/* @__PURE__ */ ct(e), f = /* @__PURE__ */ kt(e), e = Cs(e)), l = new Array(e.length);
    for (let p = 0, g = e.length; p < g; p++)
      l[p] = t(
        u ? f ? Yt(dt(e[p])) : dt(e[p]) : e[p],
        p,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      l = [];
    else {
      l = new Array(e);
      for (let a = 0; a < e; a++)
        l[a] = t(a + 1, a, void 0, i);
    }
  else if (Oe(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (a, u) => t(a, u, void 0, i)
      );
    else {
      const a = Object.keys(e);
      l = new Array(a.length);
      for (let u = 0, f = a.length; u < f; u++) {
        const p = a[u];
        l[u] = t(e[p], p, u, i);
      }
    }
  else
    l = [];
  return l;
}
const ol = (e) => e ? jo(e) ? Rs(e) : ol(e.parent) : null, On = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ We(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ol(e.parent),
    $root: (e) => ol(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => mo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Es(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = vt.bind(e.proxy)),
    $watch: (e) => Jr.bind(e)
  })
), zs = (e, t) => e !== je && !e.__isScriptSetup && Ae(e, t), da = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: r, type: a, appContext: u } = e;
    if (t[0] !== "$") {
      const C = r[t];
      if (C !== void 0)
        switch (C) {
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
        if (zs(s, t))
          return r[t] = 1, s[t];
        if (l !== je && Ae(l, t))
          return r[t] = 2, l[t];
        if (Ae(i, t))
          return r[t] = 3, i[t];
        if (n !== je && Ae(n, t))
          return r[t] = 4, n[t];
        rl && (r[t] = 0);
      }
    }
    const f = On[t];
    let p, g;
    if (f)
      return t === "$attrs" && Ye(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (p = a.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== je && Ae(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      g = u.config.globalProperties, Ae(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return zs(l, t) ? (l[t] = n, !0) : s !== je && Ae(s, t) ? (s[t] = n, !0) : Ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: r }
  }, a) {
    let u;
    return !!(n[a] || e !== je && a[0] !== "$" && Ae(e, a) || zs(t, a) || Ae(i, a) || Ae(s, a) || Ae(On, a) || Ae(l.config.globalProperties, a) || (u = r.__cssModules) && u[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ae(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Nl(e) {
  return he(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let rl = !0;
function fa(e) {
  const t = mo(e), n = e.proxy, s = e.ctx;
  rl = !1, t.beforeCreate && Vl(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: r,
    watch: a,
    provide: u,
    inject: f,
    // lifecycle
    created: p,
    beforeMount: g,
    mounted: C,
    beforeUpdate: q,
    updated: z,
    activated: N,
    deactivated: _,
    beforeDestroy: V,
    beforeUnmount: M,
    destroyed: G,
    unmounted: D,
    render: ue,
    renderTracked: J,
    renderTriggered: re,
    errorCaptured: K,
    serverPrefetch: j,
    // public API
    expose: U,
    inheritAttrs: F,
    // assets
    components: L,
    directives: ae,
    filters: me
  } = t;
  if (f && pa(f, s, null), r)
    for (const Q in r) {
      const T = r[Q];
      we(T) && (s[Q] = T.bind(n));
    }
  if (l) {
    const Q = l.call(n, n);
    Oe(Q) && (e.data = /* @__PURE__ */ Ss(Q));
  }
  if (rl = !0, i)
    for (const Q in i) {
      const T = i[Q], S = we(T) ? T.bind(n, n) : we(T.get) ? T.get.bind(n, n) : Tt, B = !we(T) && we(T.set) ? T.set.bind(n) : Tt, ce = _e({
        get: S,
        set: B
      });
      Object.defineProperty(s, Q, {
        enumerable: !0,
        configurable: !0,
        get: () => ce.value,
        set: (pe) => ce.value = pe
      });
    }
  if (a)
    for (const Q in a)
      ho(a[Q], s, n, Q);
  if (u) {
    const Q = we(u) ? u.call(n) : u;
    Reflect.ownKeys(Q).forEach((T) => {
      Wr(T, Q[T]);
    });
  }
  p && Vl(p, e, "c");
  function X(Q, T) {
    he(T) ? T.forEach((S) => Q(S.bind(n))) : T && Q(T.bind(n));
  }
  if (X(sa, g), X(Ps, C), X(la, q), X(uo, z), X(ea, N), X(ta, _), X(aa, K), X(ra, J), X(oa, re), X(Ls, M), X(co, D), X(ia, j), he(U))
    if (U.length) {
      const Q = e.exposed || (e.exposed = {});
      U.forEach((T) => {
        Object.defineProperty(Q, T, {
          get: () => n[T],
          set: (S) => n[T] = S,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ue && e.render === Tt && (e.render = ue), F != null && (e.inheritAttrs = F), L && (e.components = L), ae && (e.directives = ae), j && ro(e);
}
function pa(e, t, n = Tt) {
  he(e) && (e = al(e));
  for (const s in e) {
    const l = e[s];
    let i;
    Oe(l) ? "default" in l ? i = os(
      l.from || s,
      l.default,
      !0
    ) : i = os(l.from || s) : i = os(l), /* @__PURE__ */ Ue(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[s] = i;
  }
}
function Vl(e, t, n) {
  mt(
    he(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ho(e, t, n, s) {
  let l = s.includes(".") ? no(n, s) : () => n[s];
  if (He(e)) {
    const i = t[e];
    we(i) && ht(l, i);
  } else if (we(e))
    ht(l, e.bind(n));
  else if (Oe(e))
    if (he(e))
      e.forEach((i) => ho(i, t, n, s));
    else {
      const i = we(e.handler) ? e.handler.bind(n) : t[e.handler];
      we(i) && ht(l, i, e);
    }
}
function mo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, a = i.get(t);
  let u;
  return a ? u = a : !l.length && !n && !s ? u = t : (u = {}, l.length && l.forEach(
    (f) => ps(u, f, r, !0)
  ), ps(u, t, r)), Oe(t) && i.set(t, u), u;
}
function ps(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && ps(e, i, n, !0), l && l.forEach(
    (r) => ps(e, r, n, !0)
  );
  for (const r in t)
    if (!(s && r === "expose")) {
      const a = va[r] || n && n[r];
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const va = {
  data: Hl,
  props: Bl,
  emits: Bl,
  // objects
  methods: Sn,
  computed: Sn,
  // lifecycle
  beforeCreate: tt,
  created: tt,
  beforeMount: tt,
  mounted: tt,
  beforeUpdate: tt,
  updated: tt,
  beforeDestroy: tt,
  beforeUnmount: tt,
  destroyed: tt,
  unmounted: tt,
  activated: tt,
  deactivated: tt,
  errorCaptured: tt,
  serverPrefetch: tt,
  // assets
  components: Sn,
  directives: Sn,
  // watch
  watch: ma,
  // provide / inject
  provide: Hl,
  inject: ha
};
function Hl(e, t) {
  return t ? e ? function() {
    return We(
      we(e) ? e.call(this, this) : e,
      we(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ha(e, t) {
  return Sn(al(e), al(t));
}
function al(e) {
  if (he(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function tt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Sn(e, t) {
  return e ? We(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Bl(e, t) {
  return e ? he(e) && he(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : We(
    /* @__PURE__ */ Object.create(null),
    Nl(e),
    Nl(t ?? {})
  ) : t;
}
function ma(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = We(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = tt(e[s], t[s]);
  return n;
}
function go() {
  return {
    app: null,
    config: {
      isNativeTag: wi,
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
let ga = 0;
function ya(e, t) {
  return function(s, l = null) {
    we(s) || (s = We({}, s)), l != null && !Oe(l) && (l = null);
    const i = go(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let u = !1;
    const f = i.app = {
      _uid: ga++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Xa,
      get config() {
        return i.config;
      },
      set config(p) {
      },
      use(p, ...g) {
        return r.has(p) || (p && we(p.install) ? (r.add(p), p.install(f, ...g)) : we(p) && (r.add(p), p(f, ...g))), f;
      },
      mixin(p) {
        return i.mixins.includes(p) || i.mixins.push(p), f;
      },
      component(p, g) {
        return g ? (i.components[p] = g, f) : i.components[p];
      },
      directive(p, g) {
        return g ? (i.directives[p] = g, f) : i.directives[p];
      },
      mount(p, g, C) {
        if (!u) {
          const q = f._ceVNode || ee(s, l);
          return q.appContext = i, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(q, p, C), u = !0, f._container = p, p.__vue_app__ = f, Rs(q.component);
        }
      },
      onUnmount(p) {
        a.push(p);
      },
      unmount() {
        u && (mt(
          a,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(p, g) {
        return i.provides[p] = g, f;
      },
      runWithContext(p) {
        const g = vn;
        vn = f;
        try {
          return p();
        } finally {
          vn = g;
        }
      }
    };
    return f;
  };
}
let vn = null;
const ba = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${it(t)}Modifiers`] || e[`${Zt(t)}Modifiers`];
function ka(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || je;
  let l = n;
  const i = t.startsWith("update:"), r = i && ba(s, t.slice(7));
  r && (r.trim && (l = n.map((p) => He(p) ? p.trim() : p)), r.number && (l = l.map(Gn)));
  let a, u = s[a = Ds(t)] || // also try camelCase event handler (#2249)
  s[a = Ds(it(t))];
  !u && i && (u = s[a = Ds(Zt(t))]), u && mt(
    u,
    e,
    6,
    l
  );
  const f = s[a + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, mt(
      f,
      e,
      6,
      l
    );
  }
}
const wa = /* @__PURE__ */ new WeakMap();
function yo(e, t, n = !1) {
  const s = n ? wa : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let r = {}, a = !1;
  if (!we(e)) {
    const u = (f) => {
      const p = yo(f, t, !0);
      p && (a = !0, We(r, p));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !a ? (Oe(e) && s.set(e, null), null) : (he(i) ? i.forEach((u) => r[u] = null) : We(r, i), Oe(e) && s.set(e, r), r);
}
function Os(e, t) {
  return !e || !ks(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Ae(e, t[0].toLowerCase() + t.slice(1)) || Ae(e, Zt(t)) || Ae(e, t));
}
function zl(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: r,
    attrs: a,
    emit: u,
    render: f,
    renderCache: p,
    props: g,
    data: C,
    setupState: q,
    ctx: z,
    inheritAttrs: N
  } = e, _ = cs(e);
  let V, M;
  try {
    if (n.shapeFlag & 4) {
      const D = l || s, ue = D;
      V = Ct(
        f.call(
          ue,
          D,
          p,
          g,
          q,
          C,
          z
        )
      ), M = a;
    } else {
      const D = t;
      V = Ct(
        D.length > 1 ? D(
          g,
          { attrs: a, slots: r, emit: u }
        ) : D(
          g,
          null
        )
      ), M = t.props ? a : _a(a);
    }
  } catch (D) {
    un.length = 0, Ms(D, e, 1), V = ee(Qe);
  }
  let G = V;
  if (M && N !== !1) {
    const D = Object.keys(M), { shapeFlag: ue } = G;
    D.length && ue & 7 && (i && D.some(ws) && (M = xa(
      M,
      i
    )), G = Xt(G, M, !1, !0));
  }
  if (n.dirs && (G = Xt(G, null, !1, !0), G.dirs = G.dirs ? G.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const D = Ts(G.type) && ds(G) || G;
    an(D, n.transition);
  }
  return V = G, cs(_), V;
}
function bo(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (Bn(l)) {
      if (l.type !== Qe || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const _a = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ks(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, xa = (e, t) => {
  const n = {};
  for (const s in e)
    (!ws(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function $a(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: r, children: a, patchFlag: u } = t, f = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return s ? ql(s, r, f) : !!r;
    if (u & 8) {
      const p = t.dynamicProps;
      for (let g = 0; g < p.length; g++) {
        const C = p[g];
        if (ko(r, s, C) && !Os(f, C))
          return !0;
      }
    }
  } else
    return (l || a) && (!a || !a.$stable) ? !0 : s === r ? !1 : s ? r ? ql(s, r, f) : !0 : !!r;
  return !1;
}
function ql(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!Ae(e, i) || ko(t, e, i) && !Os(n, i))
      return !0;
  }
  return !1;
}
function ko(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && Oe(s) && Oe(l) ? !Bt(s, l) : s !== l;
}
function Ca({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.suspense.vnode.el = l.el = s, e = l), l === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const wo = {}, _o = () => Object.create(wo), xo = (e) => Object.getPrototypeOf(e) === wo;
function Sa(e, t, n, s = !1) {
  const l = {}, i = _o();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), $o(e, t, l, i);
  for (const r in e.propsOptions[0])
    r in l || (l[r] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ Wi(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function Ma(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, a = /* @__PURE__ */ Te(l), [u] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const p = e.vnode.dynamicProps;
      for (let g = 0; g < p.length; g++) {
        let C = p[g];
        if (Os(e.emitsOptions, C))
          continue;
        const q = t[C];
        if (u)
          if (Ae(i, C))
            q !== i[C] && (i[C] = q, f = !0);
          else {
            const z = it(C);
            l[z] = ul(
              u,
              a,
              z,
              q,
              e,
              !1
            );
          }
        else
          q !== i[C] && (i[C] = q, f = !0);
      }
    }
  } else {
    $o(e, t, l, i) && (f = !0);
    let p;
    for (const g in a)
      (!t || // for camelCase
      !Ae(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((p = Zt(g)) === g || !Ae(t, p))) && (u ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[p] !== void 0) && (l[g] = ul(
        u,
        a,
        g,
        void 0,
        e,
        !0
      )) : delete l[g]);
    if (i !== a)
      for (const g in i)
        (!t || !Ae(t, g)) && (delete i[g], f = !0);
  }
  f && Nt(e.attrs, "set", "");
}
function $o(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let u in t) {
      if (En(u))
        continue;
      const f = t[u];
      let p;
      l && Ae(l, p = it(u)) ? !i || !i.includes(p) ? n[p] = f : (a || (a = {}))[p] = f : Os(e.emitsOptions, u) || (!(u in s) || f !== s[u]) && (s[u] = f, r = !0);
    }
  if (i) {
    const u = /* @__PURE__ */ Te(n), f = a || je;
    for (let p = 0; p < i.length; p++) {
      const g = i[p];
      n[g] = ul(
        l,
        u,
        g,
        f[g],
        e,
        !Ae(f, g)
      );
    }
  }
  return r;
}
function ul(e, t, n, s, l, i) {
  const r = e[n];
  if (r != null) {
    const a = Ae(r, "default");
    if (a && s === void 0) {
      const u = r.default;
      if (r.type !== Function && !r.skipFactory && we(u)) {
        const { propsDefaults: f } = l;
        if (n in f)
          s = f[n];
        else {
          const p = Yn(l);
          s = f[n] = u.call(
            null,
            t
          ), p();
        }
      } else
        s = u;
      l.ce && l.ce._setProp(n, s);
    }
    r[
      0
      /* shouldCast */
    ] && (i && !a ? s = !1 : r[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Zt(n)) && (s = !0));
  }
  return s;
}
const Ea = /* @__PURE__ */ new WeakMap();
function Co(e, t, n = !1) {
  const s = n ? Ea : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, r = {}, a = [];
  let u = !1;
  if (!we(e)) {
    const p = (g) => {
      u = !0;
      const [C, q] = Co(g, t, !0);
      We(r, C), q && a.push(...q);
    };
    !n && t.mixins.length && t.mixins.forEach(p), e.extends && p(e.extends), e.mixins && e.mixins.forEach(p);
  }
  if (!i && !u)
    return Oe(e) && s.set(e, on), on;
  if (he(i))
    for (let p = 0; p < i.length; p++) {
      const g = it(i[p]);
      Ul(g) && (r[g] = je);
    }
  else if (i)
    for (const p in i) {
      const g = it(p);
      if (Ul(g)) {
        const C = i[p], q = r[g] = he(C) || we(C) ? { type: C } : We({}, C), z = q.type;
        let N = !1, _ = !0;
        if (he(z))
          for (let V = 0; V < z.length; ++V) {
            const M = z[V], G = we(M) && M.name;
            if (G === "Boolean") {
              N = !0;
              break;
            } else G === "String" && (_ = !1);
          }
        else
          N = we(z) && z.name === "Boolean";
        q[
          0
          /* shouldCast */
        ] = N, q[
          1
          /* shouldCastTrue */
        ] = _, (N || Ae(q, "default")) && a.push(g);
      }
    }
  const f = [r, a];
  return Oe(e) && s.set(e, f), f;
}
function Ul(e) {
  return e[0] !== "$" && !En(e);
}
const xl = (e) => e === "_" || e === "_ctx" || e === "$stable", $l = (e) => he(e) ? e.map(Ct) : [Ct(e)], Ta = (e, t, n) => {
  if (t._n)
    return t;
  const s = gn((...l) => $l(t(...l)), n);
  return s._c = !1, s;
}, So = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (xl(l)) continue;
    const i = e[l];
    if (we(i))
      t[l] = Ta(l, i, s);
    else if (i != null) {
      const r = $l(i);
      t[l] = () => r;
    }
  }
}, Mo = (e, t) => {
  const n = $l(t);
  e.slots.default = () => n;
}, Eo = (e, t, n) => {
  for (const s in t)
    (n || !xl(s)) && (e[s] = t[s]);
}, Aa = (e, t, n) => {
  const s = e.slots = _o();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (Eo(s, t, n), n && Ci(s, "_", l, !0)) : So(t, s);
  } else t && Mo(e, t);
}, Pa = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, r = je;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? i = !1 : Eo(l, t, n) : (i = !t.$stable, So(t, l)), r = t;
  } else t && (Mo(e, t), r = { default: 1 });
  if (i)
    for (const a in l)
      !xl(a) && r[a] == null && delete l[a];
}, nt = ja;
function La(e) {
  return Oa(e);
}
function Oa(e, t) {
  const n = $s();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: r,
    createText: a,
    createComment: u,
    setText: f,
    setElementText: p,
    parentNode: g,
    nextSibling: C,
    setScopeId: q = Tt,
    insertStaticContent: z
  } = e, N = (v, b, E, W = null, h = null, x = null, I = void 0, A = null, $ = !!b.dynamicChildren) => {
    if (v === b)
      return;
    v && !ln(v, b) && (W = Se(v), pe(v, h, x, !0), v = null), b.patchFlag === -2 && ($ = !1, b.dynamicChildren = null), b.dynamicChildren && v && v.dynamicChildren && v.dynamicChildren.hasOnce && (b.dynamicChildren === on && (b.dynamicChildren = []), b.dynamicChildren.hasOnce = !0);
    const { type: c, ref: m, shapeFlag: d } = b;
    switch (c) {
      case Is:
        _(v, b, E, W);
        break;
      case Qe:
        V(v, b, E, W);
        break;
      case Rn:
        v == null && M(b, E, W, I);
        break;
      case ve:
        L(
          v,
          b,
          E,
          W,
          h,
          x,
          I,
          A,
          $
        );
        break;
      default:
        d & 1 ? ue(
          v,
          b,
          E,
          W,
          h,
          x,
          I,
          A,
          $
        ) : d & 6 ? ae(
          v,
          b,
          E,
          W,
          h,
          x,
          I,
          A,
          $
        ) : (d & 64 || d & 128) && c.process(
          v,
          b,
          E,
          W,
          h,
          x,
          I,
          A,
          $,
          $e
        );
    }
    m != null && h ? Pn(m, v && v.ref, x, b || v, !b) : m == null && v && v.ref != null && Pn(v.ref, null, x, v, !0);
  }, _ = (v, b, E, W) => {
    if (v == null)
      s(
        b.el = a(b.children),
        E,
        W
      );
    else {
      const h = b.el = v.el;
      b.children !== v.children && f(h, b.children);
    }
  }, V = (v, b, E, W) => {
    v == null ? s(
      b.el = u(b.children || ""),
      E,
      W
    ) : b.el = v.el;
  }, M = (v, b, E, W) => {
    [v.el, v.anchor] = z(
      v.children,
      b,
      E,
      W,
      v.el,
      v.anchor
    );
  }, G = ({ el: v, anchor: b }, E, W) => {
    let h;
    for (; v && v !== b; )
      h = C(v), s(v, E, W), v = h;
    s(b, E, W);
  }, D = ({ el: v, anchor: b }) => {
    let E;
    for (; v && v !== b; )
      E = C(v), l(v), v = E;
    l(b);
  }, ue = (v, b, E, W, h, x, I, A, $) => {
    if (b.type === "svg" ? I = "svg" : b.type === "math" && (I = "mathml"), v == null)
      J(
        b,
        E,
        W,
        h,
        x,
        I,
        A,
        $
      );
    else {
      const c = v.el && v.el._isVueCE ? v.el : null;
      try {
        c && c._beginPatch(), j(
          v,
          b,
          h,
          x,
          I,
          A,
          $
        );
      } finally {
        c && c._endPatch();
      }
    }
  }, J = (v, b, E, W, h, x, I, A) => {
    let $, c;
    const { props: m, shapeFlag: d, transition: H, dirs: ie } = v;
    if ($ = v.el = r(
      v.type,
      x,
      m && m.is,
      m
    ), d & 8 ? p($, v.children) : d & 16 && K(
      v.children,
      $,
      null,
      W,
      h,
      qs(v, x),
      I,
      A
    ), ie && Qt(v, null, W, "created"), re($, v, v.scopeId, I, W), m) {
      for (const ye in m)
        ye !== "value" && !En(ye) && i($, ye, null, m[ye], x, W);
      "value" in m && i($, "value", null, m.value, x), (c = m.onVnodeBeforeMount) && wt(c, W, v);
    }
    ie && Qt(v, null, W, "beforeMount");
    const ge = Ia(h, H);
    ge ? H.beforeEnter($) : H && !H.persisted && ($[Da] = !0), s($, b, E), ((c = m && m.onVnodeMounted) || ge || ie) && nt(() => {
      c && wt(c, W, v), ge && H.enter($), ie && Qt(v, null, W, "mounted");
    }, h);
  }, re = (v, b, E, W, h) => {
    if (E && q(v, E), W)
      for (let x = 0; x < W.length; x++)
        q(v, W[x]);
    if (h) {
      let x = h.subTree;
      if (b === x || Po(x.type) && (x.ssContent === b || x.ssFallback === b)) {
        const I = h.vnode;
        re(
          v,
          I,
          I.scopeId,
          I.slotScopeIds,
          h.parent
        );
      }
    }
  }, K = (v, b, E, W, h, x, I, A, $ = 0) => {
    for (let c = $; c < v.length; c++) {
      const m = v[c] = A ? St(v[c]) : Ct(v[c]);
      N(
        null,
        m,
        b,
        E,
        W,
        h,
        x,
        I,
        A
      );
    }
  }, j = (v, b, E, W, h, x, I) => {
    const A = b.el = v.el;
    let { patchFlag: $, dynamicChildren: c, dirs: m } = b;
    $ |= v.patchFlag & 16;
    const d = v.props || je, H = b.props || je;
    let ie;
    if (E && en(E, !1), (ie = H.onVnodeBeforeUpdate) && wt(ie, E, b, v), m && Qt(b, v, E, "beforeUpdate"), E && en(E, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    c && (!v.dynamicChildren || v.dynamicChildren.length !== c.length) && ($ = 0, I = !1, c = null), (d.innerHTML && H.innerHTML == null || d.textContent && H.textContent == null) && p(A, ""), c ? U(
      v.dynamicChildren,
      c,
      A,
      E,
      W,
      qs(b, h),
      x
    ) : I || T(
      v,
      b,
      A,
      null,
      E,
      W,
      qs(b, h),
      x,
      !1
    ), $ > 0) {
      if ($ & 16)
        F(A, d, H, E, h);
      else if ($ & 2 && d.class !== H.class && i(A, "class", null, H.class, h), $ & 4 && i(A, "style", d.style, H.style, h), $ & 8) {
        const ge = b.dynamicProps;
        for (let ye = 0; ye < ge.length; ye++) {
          const ke = ge[ye], Y = d[ke], k = H[ke];
          (k !== Y || ke === "value") && i(A, ke, Y, k, h, E);
        }
      }
      $ & 1 && v.children !== b.children && p(A, b.children);
    } else !I && c == null && F(A, d, H, E, h);
    ((ie = H.onVnodeUpdated) || m) && nt(() => {
      ie && wt(ie, E, b, v), m && Qt(b, v, E, "updated");
    }, W);
  }, U = (v, b, E, W, h, x, I) => {
    for (let A = 0; A < b.length; A++) {
      const $ = v[A], c = b[A], m = $.el || In($), d = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        m && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === ve || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ln($, c) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? g(m) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          E
        )
      );
      N(
        $,
        c,
        d,
        null,
        W,
        h,
        x,
        I,
        !0
      );
    }
  }, F = (v, b, E, W, h) => {
    if (b !== E) {
      if (b !== je)
        for (const x in b)
          !En(x) && !(x in E) && i(
            v,
            x,
            b[x],
            null,
            h,
            W
          );
      for (const x in E) {
        if (En(x)) continue;
        const I = E[x], A = b[x];
        I !== A && x !== "value" && i(v, x, A, I, h, W);
      }
      "value" in E && i(v, "value", b.value, E.value, h);
    }
  }, L = (v, b, E, W, h, x, I, A, $) => {
    const c = b.el = v ? v.el : a(""), m = b.anchor = v ? v.anchor : a("");
    let { patchFlag: d, dynamicChildren: H, slotScopeIds: ie } = b;
    ie && (A = A ? A.concat(ie) : ie), v == null ? (s(c, E, W), s(m, E, W), K(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      b.children || [],
      E,
      m,
      h,
      x,
      I,
      A,
      $
    )) : d > 0 && d & 64 && H && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    v.dynamicChildren && v.dynamicChildren.length === H.length ? (U(
      v.dynamicChildren,
      H,
      E,
      h,
      x,
      I,
      A
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (b.key != null || h && b === h.subTree) && To(
      v,
      b,
      !0
      /* shallow */
    )) : T(
      v,
      b,
      E,
      m,
      h,
      x,
      I,
      A,
      $
    );
  }, ae = (v, b, E, W, h, x, I, A, $) => {
    b.slotScopeIds = A, v == null ? b.shapeFlag & 512 ? h.ctx.activate(
      b,
      E,
      W,
      I,
      $
    ) : me(
      b,
      E,
      W,
      h,
      x,
      I,
      $
    ) : le(v, b, $);
  }, me = (v, b, E, W, h, x, I) => {
    const A = v.component = qa(
      v,
      W,
      h
    );
    if (As(v) && (A.ctx.renderer = $e), Ua(A, !1, I), A.asyncDep) {
      if (h && h.registerDep(
        A,
        X,
        I,
        x
      ), !v.el) {
        const $ = A.subTree = ee(Qe);
        V(null, $, b, E), v.placeholder = $.el;
      }
    } else
      X(
        A,
        v,
        b,
        E,
        h,
        x,
        I
      );
  }, le = (v, b, E) => {
    const W = b.component = v.component;
    if ($a(v, b, E))
      if (W.asyncDep && !W.asyncResolved) {
        b.el = v.el, b.placeholder = v.placeholder, Q(W, b, E);
        return;
      } else
        W.next = b, W.update();
    else
      b.el = v.el, b.placeholder = v.placeholder, W.vnode = b;
  }, X = (v, b, E, W, h, x, I) => {
    const A = () => {
      if (v.isMounted) {
        let { next: d, bu: H, u: ie, parent: ge, vnode: ye } = v;
        {
          const oe = Ao(v);
          if (oe) {
            d && (d.el = ye.el, Q(v, d, I)), oe.asyncDep.then(() => {
              const xe = () => {
                v.job.flags & 8 || (h && h.pendingBranch ? nt(xe, h) : c());
              };
              xe.flags = 48, nt(xe, h);
            });
            return;
          }
        }
        let ke = d, Y;
        en(v, !1), d ? (d.el = ye.el, Q(v, d, I)) : d = ye, H && is(H), (Y = d.props && d.props.onVnodeBeforeUpdate) && wt(Y, ge, d, ye), en(v, !0);
        const k = zl(v), Ee = v.subTree;
        v.subTree = k, N(
          Ee,
          k,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            Ee.el || In(Ee)
          ),
          // anchor may have changed if it's in a fragment
          Se(Ee),
          v,
          h,
          x
        ), d.el = k.el, ke === null && Ca(v, k.el), ie && nt(ie, h), (Y = d.props && d.props.onVnodeUpdated) && nt(
          () => wt(Y, ge, d, ye),
          h
        );
      } else {
        let d;
        const { el: H, props: ie } = b, { bm: ge, m: ye, parent: ke, root: Y, type: k } = v, Ee = Ln(b);
        en(v, !1), ge && is(ge), !Ee && (d = ie && ie.onVnodeBeforeMount) && wt(d, ke, b), en(v, !0);
        {
          Y.ce && Y.ce._hasShadowRoot() && Y.ce._injectChildStyle(
            k,
            v.parent ? v.parent.type : void 0
          );
          const oe = v.subTree = zl(v);
          N(
            null,
            oe,
            E,
            W,
            v,
            h,
            x
          ), b.el = oe.el;
        }
        if (ye && nt(ye, h), !Ee && (d = ie && ie.onVnodeMounted)) {
          const oe = b;
          nt(
            () => wt(d, ke, oe),
            h
          );
        }
        (b.shapeFlag & 256 || ke && Ln(ke.vnode) && ke.vnode.shapeFlag & 256) && v.a && nt(v.a, h), v.isMounted = !0, b = E = W = null;
      }
    };
    v.scope.on();
    const $ = v.effect = new Pi(A);
    v.scope.off();
    const c = v.update = $.run.bind($), m = v.job = $.runIfDirty.bind($);
    m.i = v, m.id = v.uid, $.scheduler = () => Es(m), en(v, !0), c();
  }, Q = (v, b, E) => {
    b.component = v;
    const W = v.vnode.props;
    v.vnode = b, v.next = null, Ma(v, b.props, W, E), Pa(v, b.children, E), Lt(), Xi(v), Ot();
  }, T = (v, b, E, W, h, x, I, A, $ = !1) => {
    const c = v && v.children, m = v ? v.shapeFlag : 0, d = b.children, { patchFlag: H, shapeFlag: ie } = b;
    if (H > 0) {
      if (H & 128) {
        B(
          c,
          d,
          E,
          W,
          h,
          x,
          I,
          A,
          $
        );
        return;
      } else if (H & 256) {
        S(
          c,
          d,
          E,
          W,
          h,
          x,
          I,
          A,
          $
        );
        return;
      }
    }
    ie & 8 ? (m & 16 && Ie(c, h, x), d !== c && p(E, d)) : m & 16 ? ie & 16 ? B(
      c,
      d,
      E,
      W,
      h,
      x,
      I,
      A,
      $
    ) : Ie(c, h, x, !0) : (m & 8 && p(E, ""), ie & 16 && K(
      d,
      E,
      W,
      h,
      x,
      I,
      A,
      $
    ));
  }, S = (v, b, E, W, h, x, I, A, $) => {
    v = v || on, b = b || on;
    const c = v.length, m = b.length, d = Math.min(c, m);
    let H;
    for (H = 0; H < d; H++) {
      const ie = b[H] = $ ? St(b[H]) : Ct(b[H]);
      N(
        v[H],
        ie,
        E,
        null,
        h,
        x,
        I,
        A,
        $
      );
    }
    c > m ? Ie(
      v,
      h,
      x,
      !0,
      !1,
      d
    ) : K(
      b,
      E,
      W,
      h,
      x,
      I,
      A,
      $,
      d
    );
  }, B = (v, b, E, W, h, x, I, A, $) => {
    let c = 0;
    const m = b.length;
    let d = v.length - 1, H = m - 1;
    for (; c <= d && c <= H; ) {
      const ie = v[c], ge = b[c] = $ ? St(b[c]) : Ct(b[c]);
      if (ln(ie, ge))
        N(
          ie,
          ge,
          E,
          null,
          h,
          x,
          I,
          A,
          $
        );
      else
        break;
      c++;
    }
    for (; c <= d && c <= H; ) {
      const ie = v[d], ge = b[H] = $ ? St(b[H]) : Ct(b[H]);
      if (ln(ie, ge))
        N(
          ie,
          ge,
          E,
          null,
          h,
          x,
          I,
          A,
          $
        );
      else
        break;
      d--, H--;
    }
    if (c > d) {
      if (c <= H) {
        const ie = H + 1, ge = ie < m ? b[ie].el : W;
        for (; c <= H; )
          N(
            null,
            b[c] = $ ? St(b[c]) : Ct(b[c]),
            E,
            ge,
            h,
            x,
            I,
            A,
            $
          ), c++;
      }
    } else if (c > H)
      for (; c <= d; )
        pe(v[c], h, x, !0), c++;
    else {
      const ie = c, ge = c, ye = /* @__PURE__ */ new Map();
      for (c = ge; c <= H; c++) {
        const et = b[c] = $ ? St(b[c]) : Ct(b[c]);
        et.key != null && ye.set(et.key, c);
      }
      let ke, Y = 0;
      const k = H - ge + 1;
      let Ee = !1, oe = 0;
      const xe = new Array(k);
      for (c = 0; c < k; c++) xe[c] = 0;
      for (c = ie; c <= d; c++) {
        const et = v[c];
        if (Y >= k) {
          pe(et, h, x, !0);
          continue;
        }
        let ot;
        if (et.key != null)
          ot = ye.get(et.key);
        else
          for (ke = ge; ke <= H; ke++)
            if (xe[ke - ge] === 0 && ln(et, b[ke])) {
              ot = ke;
              break;
            }
        ot === void 0 ? pe(et, h, x, !0) : (xe[ot - ge] = c + 1, ot >= oe ? oe = ot : Ee = !0, N(
          et,
          b[ot],
          E,
          null,
          h,
          x,
          I,
          A,
          $
        ), Y++);
      }
      const It = Ee ? Ra(xe) : on;
      for (ke = It.length - 1, c = k - 1; c >= 0; c--) {
        const et = ge + c, ot = b[et], P = b[et + 1], O = et + 1 < m ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          P.el || In(P)
        ) : W;
        xe[c] === 0 ? N(
          null,
          ot,
          E,
          O,
          h,
          x,
          I,
          A,
          $
        ) : Ee && (ke < 0 || c !== It[ke] ? ce(ot, E, O, 2) : ke--);
      }
    }
  }, ce = (v, b, E, W, h = null) => {
    const { el: x, type: I, transition: A, children: $, shapeFlag: c } = v;
    if (c & 6) {
      ce(v.component.subTree, b, E, W);
      return;
    }
    if (c & 128) {
      v.suspense.move(b, E, W);
      return;
    }
    if (c & 64) {
      I.move(v, b, E, $e);
      return;
    }
    if (I === ve) {
      s(x, b, E);
      for (let d = 0; d < $.length; d++)
        ce($[d], b, E, W);
      s(v.anchor, b, E);
      return;
    }
    if (I === Rn) {
      G(v, b, E);
      return;
    }
    if (W !== 2 && c & 1 && A)
      if (W === 0)
        A.persisted && !x[rt] ? s(x, b, E) : (A.beforeEnter(x), s(x, b, E), nt(() => A.enter(x), h));
      else {
        const { leave: d, delayLeave: H, afterLeave: ie } = A, ge = () => {
          v.ctx.isUnmounted ? l(x) : s(x, b, E);
        }, ye = () => {
          const ke = x._isLeaving || !!x[rt];
          x._isLeaving && x[rt](
            !0
            /* cancelled */
          ), A.persisted && !ke ? ge() : d(x, () => {
            ge(), ie && ie();
          });
        };
        H ? H(x, ge, ye) : ye();
      }
    else
      s(x, b, E);
  }, pe = (v, b, E, W = !1, h = !1) => {
    const {
      type: x,
      props: I,
      ref: A,
      children: $,
      dynamicChildren: c,
      shapeFlag: m,
      patchFlag: d,
      dirs: H,
      cacheIndex: ie,
      memo: ge
    } = v;
    if ((d === -2 || c && c.hasOnce) && (h = !1), A != null && (Lt(), Pn(A, null, E, v, !0), Ot()), ie != null && (!v.ctx || v.ctx === b) && (b.renderCache[ie] = void 0), m & 256 && b.ctx.deactivate(v))
      return;
    const ye = m & 1 && H, ke = !Ln(v);
    let Y;
    if (ke && (Y = I && I.onVnodeBeforeUnmount) && wt(Y, b, v), m & 6)
      Be(v.component, E, W);
    else {
      if (m & 128) {
        v.suspense.unmount(E, W);
        return;
      }
      ye && Qt(v, null, b, "beforeUnmount"), m & 64 ? v.type.remove(
        v,
        b,
        E,
        $e,
        W
      ) : c && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !c.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== ve || d > 0 && d & 64) ? Ie(
        c,
        b,
        E,
        !1,
        !0
      ) : (x === ve && d & 384 || !h && m & 16) && Ie($, b, E), W && Ce(v);
    }
    const k = ge != null && ie == null;
    (ke && (Y = I && I.onVnodeUnmounted) || ye || k) && nt(() => {
      Y && wt(Y, b, v), ye && Qt(v, null, b, "unmounted"), k && (v.el = null);
    }, E);
  }, Ce = (v) => {
    const { type: b, el: E, anchor: W, transition: h } = v, x = b === ve;
    if (x && !h) {
      Fe(E, W);
      return;
    }
    if (b === Rn) {
      D(v), h && !h.persisted && h.afterLeave && h.afterLeave();
      return;
    }
    const I = x ? Nn(v) : v, A = () => {
      x ? g(E) && Fe(E, W) : l(E), h && !h.persisted && h.afterLeave && h.afterLeave();
    };
    if (I && I.shapeFlag & 1 && h && !h.persisted) {
      const { leave: $, delayLeave: c } = h, m = I.el, d = () => $(m, A);
      c ? c(m, A, d) : d();
    } else
      A();
  }, Fe = (v, b) => {
    let E;
    for (; v !== b; )
      E = C(v), l(v), v = E;
    l(b);
  }, Be = (v, b, E) => {
    const { bum: W, scope: h, job: x, subTree: I, um: A, m: $, a: c } = v;
    Wl($), Wl(c), W && is(W), h.stop(), x ? (x.flags |= 8, pe(I, v, b, E)) : I && (I.transition = v.vnode.transition, pe(I, v, b, E)), A && nt(A, b);
    const m = () => {
      v.isUnmounted = !0;
    };
    m.flags = 16, nt(m, b);
  }, Ie = (v, b, E, W = !1, h = !1, x = 0) => {
    for (let I = x; I < v.length; I++)
      pe(v[I], b, E, W, h);
  }, Se = (v) => {
    if (v.shapeFlag & 6)
      return Se(v.component.subTree);
    if (v.shapeFlag & 128)
      return v.suspense.next();
    const b = C(v.anchor || v.el), E = b && b[Yr];
    return E ? C(E) : b;
  }, Ve = (v, b, E) => {
    const W = v && b._vnode ? void 0 : v && v.component ? v.component.uid : za();
    Ur(() => {
      v == null ? b._vnode && pe(b._vnode, null, null, !0) : N(
        b._vnode || null,
        v,
        b,
        null,
        null,
        null,
        E
      ), b._vnode = v;
    }, W);
  }, $e = {
    p: N,
    um: pe,
    m: ce,
    r: Ce,
    mt: me,
    mc: K,
    pc: T,
    pbc: U,
    n: Se,
    o: e
  };
  return {
    render: Ve,
    hydrate: void 0,
    createApp: ya(Ve)
  };
}
function qs({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function en({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ia(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function To(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (he(s) && he(l))
    for (let i = 0; i < s.length; i++) {
      const r = s[i];
      let a = l[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = l[i] = St(l[i]), a.el = r.el), !n && a.patchFlag !== -2 && To(r, a)), a.type === Is && (a.patchFlag === -1 && (a = l[i] = St(a)), a.el = r.el), a.type === Rn && (a = l[i] = St(a), a.el = r.el, a.anchor = r.anchor), a.type === Qe && !a.el && (a.el = r.el);
    }
}
function Ra(e) {
  const t = e.slice(), n = [0];
  let s, l, i, r, a;
  const u = e.length;
  for (s = 0; s < u; s++) {
    const f = e[s];
    if (f !== 0) {
      if (l = n[n.length - 1], e[l] < f) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        a = i + r >> 1, e[n[a]] < f ? i = a + 1 : r = a;
      f < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function Ao(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ao(t);
}
function Wl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function In(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return In(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? In(n.activeBranch) : null;
}
const Po = (e) => e.__isSuspense, Da = /* @__PURE__ */ Symbol("_deferredEnter");
function ja(e, t) {
  t && t.pendingBranch ? he(e) ? t.effects.push(...e) : t.effects.push(e) : qr(e);
}
const ve = /* @__PURE__ */ Symbol.for("v-fgt"), Is = /* @__PURE__ */ Symbol.for("v-txt"), Qe = /* @__PURE__ */ Symbol.for("v-cmt"), Rn = /* @__PURE__ */ Symbol.for("v-stc"), un = [];
let ut = null;
function y(e = !1) {
  un.push(ut = e ? null : []);
}
function Lo() {
  un.pop(), ut = un[un.length - 1] || null;
}
let Hn = 1;
function vs(e, t = !1) {
  Hn += e, e < 0 && ut && t && (ut.hasOnce = !0);
}
function Oo(e) {
  return e.dynamicChildren = Hn > 0 ? ut || on : null, Lo(), Hn > 0 && ut && ut.push(e), e;
}
function w(e, t, n, s, l, i) {
  return Oo(
    o(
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
function Ge(e, t, n, s, l) {
  return Oo(
    ee(
      e,
      t,
      n,
      s,
      l,
      !0
    )
  );
}
function Bn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ln(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Io = ({ key: e }) => e ?? null, rs = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? He(e) || /* @__PURE__ */ Ue(e) || we(e) ? { i: at, r: e, k: t, f: !!n } : e : null);
function o(e, t = null, n = null, s = 0, l = null, i = e === ve ? 0 : 1, r = !1, a = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Io(t),
    ref: t && rs(t),
    scopeId: eo,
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
    ctx: at
  };
  return a ? (hs(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= He(n) ? 8 : 16), Hn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && ut.push(u), u;
}
const ee = Fa;
function Fa(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === po) && (e = Qe), Bn(e)) {
    const a = Xt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && hs(a, n), Hn > 0 && !i && ut) {
      const u = a.shapeFlag & 6 ? ut.indexOf(e) : -1;
      u > -1 ? ut[u] = a : ut.push(a);
    }
    return a.patchFlag = -2, a;
  }
  if (Ya(e) && (e = e.__vccOpts), t) {
    t = Na(t);
    let { class: a, style: u } = t;
    a && !He(a) && (t.class = qe(a)), Oe(u) && (/* @__PURE__ */ _l(u) && !he(u) && (u = We({}, u)), t.style = Je(u));
  }
  const r = He(e) ? 1 : Po(e) ? 128 : Ts(e) ? 64 : Oe(e) ? 4 : we(e) ? 2 : 0;
  return o(
    e,
    t,
    n,
    s,
    l,
    r,
    i,
    !0
  );
}
function Na(e) {
  return e ? /* @__PURE__ */ _l(e) ? We({}, e) : xo(e) ? We({}, e[No] || e) : e : null;
}
function Xt(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: r, children: a, transition: u } = e, f = t ? Ha(l || {}, t) : l, p = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Io(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? he(i) ? i.concat(rs(t)) : [i, rs(t)] : rs(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ve ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && Xt(e.ssContent),
    ssFallback: e.ssFallback && Xt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return u && s && an(
    p,
    u.clone(p)
  ), p;
}
function fe(e = " ", t = 0) {
  return ee(Is, null, e, t);
}
function Va(e, t) {
  const n = ee(Rn, null, e);
  return n.staticCount = t, n;
}
function ne(e = "", t = !1) {
  return t ? (y(), Ge(Qe, null, e)) : ee(Qe, null, e);
}
function Ct(e) {
  return e == null || typeof e == "boolean" ? ee(Qe) : he(e) ? ee(
    ve,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Bn(e) ? St(e) : ee(Is, null, String(e));
}
function St(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xt(e);
}
function hs(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (he(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), hs(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !xo(t) ? t._ctx = at : l === 3 && at && (at.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (we(t)) {
    if (s & 65) {
      hs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: at }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [fe(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ha(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = qe([t.class, s.class]));
      else if (l === "style")
        t.style = Je([t.style, s.style]);
      else if (ks(l)) {
        const i = t[l], r = s[l];
        r && i !== r && !(he(i) && i.includes(r)) ? t[l] = i ? [].concat(i, r) : r : r == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ws(l) && (t[l] = r);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function wt(e, t, n, s = null) {
  mt(e, t, 7, [
    n,
    s
  ]);
}
const Ba = /* @__PURE__ */ go();
let Ro = 0;
function za() {
  return Ro;
}
function qa(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Ba, i = {
    uid: Ro++,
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
    scope: new Ti(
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
    propsOptions: Co(s, l),
    emitsOptions: yo(s, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: je,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: je,
    data: je,
    props: je,
    attrs: je,
    slots: je,
    refs: je,
    setupState: je,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ka.bind(null, i), e.ce && e.ce(i), i;
}
let Ze = null;
const Do = () => Ze || at;
let ms, zn;
{
  const e = $s(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((r) => r(i)) : l[0](i);
    };
  };
  ms = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ze = n
  ), zn = t(
    "__VUE_SSR_SETTERS__",
    (n) => qn = n
  );
}
const Yn = (e) => {
  const t = Ze;
  return ms(e), e.scope.on(), () => {
    e.scope.off(), ms(t);
  };
}, Kl = () => {
  Ze && Ze.scope.off(), ms(null);
};
function jo(e) {
  return e.vnode.shapeFlag & 4;
}
let qn = !1;
function Ua(e, t = !1, n = !1) {
  t && zn(t);
  const { props: s, children: l } = e.vnode, i = jo(e);
  Sa(e, s, i, t), Aa(e, l, n || t);
  const r = i ? Wa(e, t) : void 0;
  return t && zn(!1), r;
}
function Wa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, da);
  const { setup: s } = n;
  if (s) {
    Lt();
    const l = e.setupContext = s.length > 1 ? Ga(e) : null, i = Yn(e), r = Jn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), a = _i(r);
    if (Ot(), i(), (a || e.sp) && !Ln(e) && ro(e), a) {
      if (r.then(Kl, Kl), t)
        return r.then((u) => {
          zn(!0);
          try {
            Gl(e, u, t);
          } finally {
            zn(!1);
          }
        }).catch((u) => {
          Ms(u, e, 0, void 0, !0), e.ssrRender = (f, p) => p("<!---->");
        });
      e.asyncDep = r;
    } else
      Gl(e, r);
  } else
    Fo(e);
}
function Gl(e, t, n) {
  we(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Oe(t) && (e.setupState = Gi(t)), Fo(e);
}
function Fo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Tt);
  {
    const l = Yn(e);
    Lt();
    try {
      fa(e);
    } finally {
      Ot(), l();
    }
  }
}
const No = /* @__PURE__ */ Symbol(), Ka = {
  get(e, t) {
    return Ye(e, "get", ""), t === No ? e : e[t];
  }
};
function Ga(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ka),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Rs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gi(Rr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in On)
        return On[n](e);
    },
    has(t, n) {
      return n in t || n in On;
    }
  })) : e.proxy;
}
function Ja(e, t = !0) {
  return we(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ya(e) {
  return we(e) && "__vccOpts" in e;
}
const _e = (e, t) => /* @__PURE__ */ Nr(e, t, qn);
function gs(e, t, n) {
  try {
    vs(-1);
    const s = arguments.length;
    return s === 2 ? Oe(t) && !he(t) ? Bn(t) ? ee(e, null, [t]) : ee(e, t) : ee(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Bn(n) && (n = [n]), ee(e, t, n));
  } finally {
    vs(1);
  }
}
const Xa = "3.5.48";
let cl;
const Jl = typeof window < "u" && window.trustedTypes;
if (Jl)
  try {
    cl = /* @__PURE__ */ Jl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Vo = cl ? (e) => cl.createHTML(e) : (e) => e, Za = "http://www.w3.org/2000/svg", Qa = "http://www.w3.org/1998/Math/MathML", jt = typeof document < "u" ? document : null, Yl = jt && /* @__PURE__ */ jt.createElement("template"), eu = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? jt.createElementNS(Za, e) : t === "mathml" ? jt.createElementNS(Qa, e) : n ? jt.createElement(e, { is: n }) : jt.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => jt.createTextNode(e),
  createComment: (e) => jt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => jt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, l, i) {
    const r = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      Yl.innerHTML = Vo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Yl.content;
      if (s === "svg" || s === "mathml") {
        const u = a.firstChild;
        for (; u.firstChild; )
          a.appendChild(u.firstChild);
        a.removeChild(u);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Ut = "transition", xn = "animation", Un = /* @__PURE__ */ Symbol("_vtc"), Ho = {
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
}, tu = /* @__PURE__ */ We(
  {},
  so,
  Ho
), nu = (e) => (e.displayName = "Transition", e.props = tu, e), Wn = /* @__PURE__ */ nu(
  (e, { slots: t }) => gs(Qr, su(e), t)
), tn = (e, t = []) => {
  he(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Xl = (e) => e ? he(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function su(e) {
  const t = {};
  for (const L in e)
    L in Ho || (t[L] = e[L]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: r = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: u = i,
    appearActiveClass: f = r,
    appearToClass: p = a,
    leaveFromClass: g = `${n}-leave-from`,
    leaveActiveClass: C = `${n}-leave-active`,
    leaveToClass: q = `${n}-leave-to`
  } = e, z = lu(l), N = z && z[0], _ = z && z[1], {
    onBeforeEnter: V,
    onEnter: M,
    onEnterCancelled: G,
    onLeave: D,
    onLeaveCancelled: ue,
    onBeforeAppear: J = V,
    onAppear: re = M,
    onAppearCancelled: K = G
  } = t, j = (L, ae, me, le) => {
    L._enterResolve = void 0, L._enterCancelled = le, nn(L, ae ? p : a), nn(L, ae ? f : r), me && me();
  }, U = (L, ae) => {
    L._leaveResolve = void 0, L._isLeaving = !1, nn(L, g), nn(L, q), nn(L, C), ae && ae();
  }, F = (L) => (ae, me) => {
    const le = L ? re : M, X = () => {
      ae._enterResolve === X && j(ae, L, me);
    };
    ae._enterResolve = X, tn(le, [ae, X]), Zl(() => {
      nn(ae, L ? u : i), ae._enterResolve === X && (Dt(ae, L ? p : a), Xl(le) || Ql(ae, s, N, X));
    });
  };
  return We(t, {
    onBeforeEnter(L) {
      tn(V, [L]), Dt(L, i), Dt(L, r);
    },
    onBeforeAppear(L) {
      tn(J, [L]), Dt(L, u), Dt(L, f);
    },
    onEnter: F(!1),
    onAppear: F(!0),
    onLeave(L, ae) {
      L._isLeaving = !0;
      const me = () => {
        L._leaveResolve === me && U(L, ae);
      };
      L._leaveResolve = me, Dt(L, g), L._enterCancelled ? (Dt(L, C), ni(L)) : (ni(L), Dt(L, C)), Zl(() => {
        L._leaveResolve === me && (nn(L, g), Dt(L, q), Xl(D) || Ql(L, s, _, me));
      }), tn(D, [L, me]);
    },
    onEnterCancelled(L) {
      j(L, !1, void 0, !0), tn(G, [L]);
    },
    onAppearCancelled(L) {
      j(L, !0, void 0, !0), tn(K, [L]);
    },
    onLeaveCancelled(L) {
      U(L), tn(ue, [L]);
    }
  });
}
function lu(e) {
  if (e == null)
    return null;
  if (Oe(e))
    return [Us(e.enter), Us(e.leave)];
  {
    const t = Us(e);
    return [t, t];
  }
}
function Us(e) {
  return ar(e);
}
function Dt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Un] || (e[Un] = /* @__PURE__ */ new Set())).add(t);
}
function nn(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Un];
  n && (n.delete(t), n.size || (e[Un] = void 0));
}
function Zl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let iu = 0;
function Ql(e, t, n, s) {
  const l = e._endId = ++iu, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: r, timeout: a, propCount: u } = ou(e, t);
  if (!r)
    return s();
  const f = r + "end";
  let p = 0;
  const g = () => {
    e.removeEventListener(f, C), i();
  }, C = (q) => {
    q.target === e && ++p >= u && g();
  };
  setTimeout(() => {
    p < u && g();
  }, a + 1), e.addEventListener(f, C);
}
function ou(e, t) {
  const n = window.getComputedStyle(e), s = (z) => (n[z] || "").split(", "), l = s(`${Ut}Delay`), i = s(`${Ut}Duration`), r = ei(l, i), a = s(`${xn}Delay`), u = s(`${xn}Duration`), f = ei(a, u);
  let p = null, g = 0, C = 0;
  t === Ut ? r > 0 && (p = Ut, g = r, C = i.length) : t === xn ? f > 0 && (p = xn, g = f, C = u.length) : (g = Math.max(r, f), p = g > 0 ? r > f ? Ut : xn : null, C = p ? p === Ut ? i.length : u.length : 0);
  const q = p === Ut && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ut}Property`).toString()
  );
  return {
    type: p,
    timeout: g,
    propCount: C,
    hasTransform: q
  };
}
function ei(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => ti(n) + ti(e[s])));
}
function ti(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ni(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ru(e, t, n) {
  const s = e[Un];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ys = /* @__PURE__ */ Symbol("_vod"), Bo = /* @__PURE__ */ Symbol("_vsh"), au = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ys] = uu(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : $n(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), $n(e, !0), s.enter(e)) : s.leave(e, () => {
      $n(e, !1);
    }) : $n(e, t));
  },
  beforeUnmount(e, { value: t }) {
    $n(e, t);
  }
};
function $n(e, t) {
  e.style.display = t ? e[ys] : "none", e[Bo] = !t;
}
let es;
function uu(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (zo(es || (es = document.createElement("div")), null, s), n = es.style.display, es.style.cssText = ""), n === "none" ? "" : n;
}
const cu = /* @__PURE__ */ Symbol(""), du = /(?:^|;)\s*display\s*:/;
function zo(e, t, n) {
  const s = e.style, l = He(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (He(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && Mn(s, a, "");
        }
      else
        for (const r in t)
          n[r] == null && Mn(s, r, "");
    for (const r in n) {
      r === "display" && (i = !0);
      const a = n[r];
      a != null ? pu(
        e,
        r,
        !He(t) && t ? t[r] : void 0,
        a
      ) || Mn(s, r, a) : Mn(s, r, "");
    }
  } else if (l) {
    if (t !== n) {
      const r = s[cu];
      r && (n += ";" + r), s.cssText = n, i = du.test(n);
    }
  } else t && e.removeAttribute("style");
  ys in e && ((!l || t !== n) && (e[ys] = i ? s.display : ""), e[Bo] && (s.display = "none"));
}
const ts = /\s*!important$/;
function Mn(e, t, n) {
  if (he(n))
    n.forEach((s) => Mn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    ts.test(n) ? e.setProperty(t, n.replace(ts, ""), "important") : e.setProperty(t, n);
  else {
    const s = fu(e, t);
    ts.test(n) ? e.setProperty(
      Zt(s),
      n.replace(ts, ""),
      "important"
    ) : e[s] = n;
  }
}
const si = ["Webkit", "Moz", "ms"], Ws = {};
function fu(e, t) {
  const n = Ws[t];
  if (n)
    return n;
  let s = it(t);
  if (s !== "filter" && s in e)
    return Ws[t] = s;
  s = xs(s);
  for (let l = 0; l < si.length; l++) {
    const i = si[l] + s;
    if (i in e)
      return Ws[t] = i;
  }
  return t;
}
function pu(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && He(s) && n === s;
}
const li = "http://www.w3.org/1999/xlink";
function ii(e, t, n, s, l, i = vr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(li, t.slice(6, t.length)) : e.setAttributeNS(li, t, n) : n == null || i && !Si(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Pt(n) ? String(n) : n
  );
}
function oi(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Vo(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Si(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(l || t);
}
function Gt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function vu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ri = /* @__PURE__ */ Symbol("_vei");
function hu(e, t, n, s, l = null) {
  const i = e[ri] || (e[ri] = {}), r = i[t];
  if (s && r)
    r.value = s;
  else {
    const [a, u] = yu(t);
    if (s) {
      const f = i[t] = wu(
        s,
        l
      );
      Gt(e, a, f, u);
    } else r && (vu(e, a, r, u), i[t] = void 0);
  }
}
const mu = /(Once|Passive|Capture)$/, gu = /^on:?(?:Once|Passive|Capture)$/;
function yu(e) {
  let t, n;
  for (; (n = e.match(mu)) && !gu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Zt(e.slice(2)), t];
}
let Ks = 0;
const bu = /* @__PURE__ */ Promise.resolve(), ku = () => Ks || (bu.then(() => Ks = 0), Ks = Date.now());
function wu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (he(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const r = l.slice(), a = [s];
      for (let u = 0; u < r.length && !s._stopped; u++) {
        const f = r[u];
        f && mt(
          f,
          t,
          5,
          a
        );
      }
    } else
      mt(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = ku(), n;
}
const ai = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, _u = (e, t, n, s, l, i) => {
  const r = l === "svg";
  t === "class" ? ru(e, s, r) : t === "style" ? zo(e, n, s) : ks(t) ? ws(t) || hu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : xu(e, t, s, r)) ? (oi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ii(e, t, s, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  ($u(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !He(s))) ? oi(e, it(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ii(e, t, s, r));
};
function xu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ai(t) && we(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return ai(t) && He(n) ? !1 : t in e;
}
function $u(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = it(t);
  return Array.isArray(n) ? n.some((l) => it(l) === s) : Object.keys(n).some((l) => it(l) === s);
}
const yn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return he(t) ? (n) => is(t, n) : t;
};
function Cu(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Et = /* @__PURE__ */ Symbol("_assign"), ns = /* @__PURE__ */ Symbol("_initialValue");
function Gs(e, t, n) {
  return t && (e = e.trim()), n && (e = Gn(e)), e;
}
const pt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[ns] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ns] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Et] = yn(l);
    const i = s || l.props && l.props.type === "number";
    Gt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[Et](Gs(e.value, n, i));
    }), (n || i) && Gt(e, "change", () => {
      e.value = Gs(e.value, n, i);
    }), t || (Gt(e, "compositionstart", Cu), Gt(e, "compositionend", ui), Gt(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[ns];
    delete e[ns], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Et](Gs(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, r) {
    if (e[Et] = yn(r), e.composing) return;
    const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? Gn(e.value) : e.value, u = t ?? "";
    if (a === u)
      return;
    const f = e.getRootNode();
    (f instanceof Document || f instanceof ShadowRoot) && f.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === u) || (e.value = u);
  }
}, Su = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Et] = yn(n), Gt(e, "change", () => {
      const s = e._modelValue, l = Kn(e), i = e.checked, r = e[Et];
      if (he(s)) {
        const a = hl(s, l), u = a !== -1;
        if (i && !u)
          r(s.concat(l));
        else if (!i && u) {
          const f = [...s];
          f.splice(a, 1), r(f);
        }
      } else if (Ht(s)) {
        const a = new Set(s);
        i ? a.add(l) : a.delete(l), r(a);
      } else
        r(qo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ci,
  beforeUpdate(e, t, n) {
    e[Et] = yn(n), ci(e, t, n);
  }
};
function ci(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (he(t))
    l = hl(t, s.props.value) > -1;
  else if (Ht(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = Bt(t, qo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const Mu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, Gt(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (u) => u.selected).map(
        (u) => n ? Gn(Kn(u)) : Kn(u)
      ), i = e.multiple, r = i ? Ht(e._modelValue) ? new Set(l) : l : l[0], a = e._pendingValue = [
        i,
        i ? he(r) ? l.slice() : l : r
      ];
      try {
        e[Et](r);
      } finally {
        vt(() => {
          e._pendingValue === a && (e._pendingValue = void 0);
        });
      }
    }), e[Et] = yn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    di(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Et] = yn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !Eu(t, s[1], s[0])) && di(e, t, n);
  }
};
function Eu(e, t, n) {
  if (!n || he(e)) return Bt(e, t);
  if (Ht(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function di(e, t, n = !1) {
  const s = e.multiple, l = he(t);
  if (!(s && !l && !Ht(t))) {
    for (let i = 0, r = e.options.length; i < r; i++) {
      const a = e.options[i], u = Kn(a);
      if (s)
        if (l) {
          const f = typeof u;
          f === "string" || f === "number" ? a.selected = t.some((p) => String(p) === String(u)) : a.selected = hl(t, u) > -1;
        } else
          a.selected = t.has(u) || n && typeof u == "string" && t.has(Gn(u));
      else if (Bt(Kn(a), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Kn(e) {
  return "_value" in e ? e._value : e.value;
}
function qo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Tu = ["ctrl", "shift", "alt", "meta"], Au = {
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
  exact: (e, t) => Tu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Le = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const a = Au[t[r]];
      if (a && a(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Pu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Kt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((r) => r === "left" || r === "right");
  return n[s] = ((r) => {
    if (!("key" in r))
      return i ? e(r) : void 0;
    const a = Zt(r.key);
    if (t.some(
      (u) => u === a || Pu[u] === a
    ))
      return e(r);
  });
}, Lu = /* @__PURE__ */ We({ patchProp: _u }, eu);
let fi;
function Ou() {
  return fi || (fi = La(Lu));
}
const Iu = ((...e) => {
  const t = Ou().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Du(s);
    if (!l) return;
    const i = t._component;
    !we(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const r = n(l, !1, Ru(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), r;
  }, t;
});
function Ru(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Du(e) {
  return He(e) ? document.querySelector(e) : e;
}
const pi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ju = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Fu = (e) => {
  const t = ju(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Nu = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var ss = {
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
const Vu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: r, ...a }, { slots: u }) => gs(
  "svg",
  {
    ...ss,
    width: e || ss.width,
    height: e || ss.height,
    stroke: s || ss.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Nu(
      "lucide",
      ...i ? [`lucide-${pi(Fu(i))}-icon`, `lucide-${pi(i)}`] : ["lucide-icon"]
    ),
    ...a
  },
  [...l.map((f) => gs(...f)), ...u.default ? [u.default()] : []]
);
const be = (e, t) => (n, { slots: s }) => gs(
  Vu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Hu = be("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Js = be("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const bs = be("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Bu = be("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const hn = be("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const zu = be("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const bn = be("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const qu = be("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
const cn = be("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Uo = be("expand", [
  ["path", { d: "m15 15 6 6", key: "1s409w" }],
  ["path", { d: "m15 9 6-6", key: "ko1vev" }],
  ["path", { d: "M21 16v5h-5", key: "1ck2sf" }],
  ["path", { d: "M21 8V3h-5", key: "1qoq8a" }],
  ["path", { d: "M3 16v5h5", key: "1t08am" }],
  ["path", { d: "m3 21 6-6", key: "wwnumi" }],
  ["path", { d: "M3 8V3h5", key: "1ln10m" }],
  ["path", { d: "M9 9 3 3", key: "v551iv" }]
]);
const Uu = be("eye-off", [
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
const Wo = be("file-box", [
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
const Cl = be("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Wu = be("folder-search", [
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
const Ku = be("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Gu = be("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Ju = be("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Ko = be("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Yu = be("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Xu = be("layers", [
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
const dl = be("library-big", [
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
const vi = be("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Zu = be("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const Qu = be("minimize-2", [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
]);
const Go = be("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const ec = be("move", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
  ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
  ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
]);
const tc = be("panels-top-left", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M9 21V9", key: "1oto5p" }]
]);
const Jo = be("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const nc = be("pin-off", [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89", key: "znwnzq" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
      key: "c9qhm2"
    }
  ]
]);
const Ys = be("pin", [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      key: "1nkz8b"
    }
  ]
]);
const Dn = be("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const sc = be("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Yo = be("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const lc = be("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const ic = be("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const oc = be("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const rc = be("sliders-horizontal", [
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
const Xo = be("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Zo = be("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const ac = be("trash-2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const uc = be("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const cc = be("volume-2", [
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
const dc = be("volume-x", [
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
const At = be("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const fc = be("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const pc = be("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), vc = { class: "firm" }, hc = ["src"], mc = { class: "monogram" }, gc = ["src"], yc = { class: "row" }, bc = {
  key: 0,
  class: "tag firmKind"
}, kc = { key: 0 }, wc = { key: 1 }, _c = { class: "tools" }, xc = ["href"], $c = ["href"], Cc = { class: "row" }, Sc = { class: "row" }, Mc = ["src"], Ec = ["value"], Tc = ["value"], Ac = { class: "row" }, Pc = { role: "alert" }, Lc = ["disabled"], Oc = /* @__PURE__ */ zt({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ Z(), s = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(""), r = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, a = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, u = _e(() => r[t.firm.type || ""] || ""), f = _e(() => Object.entries(t.firm.links || {}).filter(([, N]) => /^https?:\/\//i.test(N))), p = _e(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = _e(() => t.firm.aliases?.filter((N) => N !== t.title).join("  ·  "));
    function C() {
      const N = n.value.querySelector("form");
      N.reset(), N.elements.namedItem("desc").value = t.firm.desc || "", N.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = p.value, l.value = "", n.value.showModal();
    }
    async function q(N) {
      const _ = N.target.files?.[0];
      if (!_) return;
      if (_.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const V = new FileReader();
      V.onload = () => {
        i.value = String(V.result), l.value = "";
      }, V.readAsDataURL(_);
    }
    async function z(N) {
      const _ = new FormData(N.target), V = { desc: _.get("desc"), homepage: _.get("homepage") };
      i.value !== p.value && (V.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: M, revision: G } = t.firm, D = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: M, expected: G, patch: V }) });
        if (!D.ok) throw Error((await D.json()).error);
        n.value?.close(), s.value = !1, window.dispatchEvent(new Event("vault-changed"));
      } catch (M) {
        l.value = String(M), s.value = !1;
      }
    }
    return (N, _) => (y(), w(ve, null, [
      o("section", vc, [
        e.background ? (y(), w("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, hc)) : ne("", !0),
        o("div", mc, [
          p.value ? (y(), w("img", {
            key: 0,
            src: p.value,
            alt: ""
          }, null, 8, gc)) : (y(), w(ve, { key: 1 }, [
            fe(R(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        o("div", null, [
          o("div", yc, [
            o("span", null, [
              _[2] || (_[2] = o("a", { href: "#/studios" }, "← 全部厂商", -1)),
              u.value ? (y(), w("span", bc, R(u.value), 1)) : ne("", !0)
            ]),
            e.firm.revision ? (y(), w("button", {
              key: 0,
              class: "editFirm",
              onClick: C
            }, [
              ee(te(Jo), { size: 14 }),
              _[3] || (_[3] = fe(" 编辑资料", -1))
            ])) : ne("", !0)
          ]),
          g.value ? (y(), w("small", kc, R(g.value), 1)) : ne("", !0),
          e.firm.desc ? (y(), w("p", wc, R(e.firm.desc), 1)) : ne("", !0),
          o("div", _c, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (y(), w("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              _[4] || (_[4] = fe("官网 ", -1)),
              ee(te(bs), { size: 14 })
            ], 8, xc)) : ne("", !0),
            (y(!0), w(ve, null, De(f.value.filter(([, V]) => V !== e.firm.homepage), ([V, M]) => (y(), w("a", {
              key: V,
              href: M,
              target: "_blank",
              rel: "noreferrer"
            }, [
              fe(R(a[V] || V) + " ", 1),
              ee(te(bs), { size: 14 })
            ], 8, $c))), 128))
          ])
        ])
      ]),
      o("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        o("form", {
          onSubmit: Le(z, ["prevent"])
        }, [
          o("div", Cc, [
            o("h2", null, R(e.title), 1),
            o("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: _[0] || (_[0] = (V) => n.value?.close())
            }, [
              ee(te(At))
            ])
          ]),
          o("div", Sc, [
            i.value ? (y(), w("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, Mc)) : ne("", !0),
            o("label", null, [
              _[5] || (_[5] = fe("厂商标志", -1)),
              o("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: q
              }, null, 32)
            ]),
            i.value ? (y(), w("button", {
              key: 1,
              type: "button",
              onClick: _[1] || (_[1] = (V) => i.value = "")
            }, "移除")) : ne("", !0)
          ]),
          o("label", null, [
            _[6] || (_[6] = fe("厂商简介", -1)),
            o("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, Ec)
          ]),
          o("label", null, [
            _[7] || (_[7] = fe("官网", -1)),
            o("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, Tc)
          ]),
          o("div", Ac, [
            o("output", Pc, R(l.value), 1),
            o("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, Lc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), Ic = { class: "roomTop" }, Rc = { class: "roomCounter" }, Dc = { class: "roomActions" }, jc = { class: "boardScroll" }, Fc = ["aria-label", "onPointerdown", "onClick", "onKeydown"], Nc = { class: "exhibitFrame" }, Vc = ["src"], Hc = { key: 1 }, Bc = { class: "exhibitLabel" }, zc = {
  key: 0,
  class: "moveHint"
}, qc = {
  key: 0,
  class: "emptyRoom"
}, Uc = { class: "roomFooter" }, Wc = { class: "editBar" }, Kc = {
  key: 0,
  class: "selectionTools"
}, Gc = { key: 1 }, Jc = { class: "collectionTray" }, Yc = ["onClick", "title"], Xc = ["src"], Zc = { key: 0 }, Qc = {
  key: 1,
  class: "roomViewFooter"
}, ed = /* @__PURE__ */ zt({
  __name: "Room",
  props: {
    items: {},
    original: { type: Boolean },
    pins: {},
    saved: {}
  },
  emits: ["save"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ Z(), r = /* @__PURE__ */ Z(), a = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z({}), p = (T) => s.original && T.original || T.title, g = (T, S, B) => Math.min(B, Math.max(S, T));
    let C = !1;
    function q() {
      C && l("save", f.value);
    }
    function z(T) {
      const S = { ...f.value };
      for (const B of T) {
        let ce = 0;
        for (; Object.values(S).some((pe) => Math.abs(pe.x - [0.173, 0.5, 0.827][ce % 3]) < 0.13 && Math.abs(pe.y - (0.5 + Math.floor(ce / 3))) < 0.4); ) ce++;
        S[B] = { x: [0.173, 0.5, 0.827][ce % 3], y: 0.5 + Math.floor(ce / 3), scale: 1, z: ce + 1 };
      }
      f.value = S;
    }
    function N() {
      z(s.items.slice(0, 6).map((T) => T.id));
    }
    function _() {
      if (C || !s.items.length) return;
      C = !0;
      const T = new Set(s.items.map((S) => S.id));
      s.saved ? f.value = Object.fromEntries(Object.entries(s.saved).filter(([S, B]) => T.has(S) && B && [B.x, B.y, B.scale, B.z].every(Number.isFinite) && B.x >= 0 && B.x <= 1 && B.y >= 0 && B.y < 1e4 && B.scale >= 0.42 && B.scale <= 1.65)) : N();
    }
    ht(() => s.items, () => {
      i.value?.open && _();
    });
    const V = _e(() => Math.max(2, ...Object.values(f.value).map((T) => Math.ceil(T.y + 0.4)))), M = _e(() => Object.entries(f.value).map(([T, S]) => ({ item: s.items.find((B) => B.id === T), id: T, pose: S })).filter((T) => !!T.item)), G = _e(() => s.items.filter((T) => !f.value[T.id])), D = _e(() => M.value.find((T) => T.id === u.value));
    function ue() {
      _(), a.value = !M.value.length, u.value = "", i.value?.showModal(), r.value && (r.value.parentElement.scrollTop = 0);
    }
    function J(T) {
      if (a.value) {
        u.value = T.id;
        return;
      }
      i.value?.close(), location.hash = T.url;
    }
    function re(T) {
      z([T.id]), u.value = T.id, q(), requestAnimationFrame(() => r.value?.querySelector(".selected")?.scrollIntoView({ block: "center" }));
    }
    function K() {
      if (!u.value) return;
      const T = { ...f.value };
      delete T[u.value], f.value = T, u.value = "", q();
    }
    function j(T) {
      const S = D.value;
      S && (f.value = { ...f.value, [S.id]: { ...S.pose, scale: g(S.pose.scale + T, 0.42, 1.65) } }, q());
    }
    function U() {
      confirm("恢复初始陈列？你手动摆放的位置会被重置。") && (f.value = {}, N(), u.value = "", q());
    }
    let F = null, L = !1;
    function ae(T, S) {
      if (!a.value || F || T.button !== 0) return;
      T.preventDefault(), L = !1, u.value = S.id;
      const B = f.value[S.id];
      f.value = { ...f.value, [S.id]: { ...B, z: Math.max(...Object.values(f.value).map((ce) => ce.z)) + 1 } }, F = { id: S.id, pointer: T.pointerId, x: B.x, y: B.y, startX: T.clientX, startY: T.clientY, moved: !1 }, T.currentTarget.setPointerCapture(T.pointerId);
    }
    function me(T) {
      if (!F || F.pointer !== T.pointerId || !r.value) return;
      const S = r.value.getBoundingClientRect();
      F.moved = F.moved || Math.abs(T.clientX - F.startX) + Math.abs(T.clientY - F.startY) > 3;
      const B = f.value[F.id];
      f.value = { ...f.value, [F.id]: {
        ...B,
        x: g(F.x + (T.clientX - F.startX) / S.width, 0.06, 0.94),
        y: g(F.y + (T.clientY - F.startY) * V.value / S.height, 0.32, V.value - 0.41)
      } };
    }
    function le() {
      F && (L = F.moved, F = null, q(), L && setTimeout(() => {
        L = !1;
      }, 0));
    }
    function X(T) {
      if (L) {
        L = !1;
        return;
      }
      J(T);
    }
    function Q(T, S) {
      if (!a.value || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(T.key)) return;
      T.preventDefault();
      const B = f.value[S], ce = T.key === "ArrowLeft" ? -0.01 : T.key === "ArrowRight" ? 0.01 : 0, pe = T.key === "ArrowUp" ? -0.01 : T.key === "ArrowDown" ? 0.01 : 0;
      f.value = { ...f.value, [S]: { ...B, x: g(B.x + ce, 0.06, 0.94), y: g(B.y + pe * 2, 0.32, V.value - 0.41) } }, q();
    }
    return t({ open: ue }), (T, S) => (y(), w("dialog", {
      class: "room scrapbook",
      ref_key: "dialog",
      ref: i,
      "aria-label": "私人展厅",
      onClose: q
    }, [
      o("header", Ic, [
        S[5] || (S[5] = o("div", { class: "roomIdentity" }, [
          o("b", null, "GV"),
          o("span", null, [
            o("strong", null, "私人展厅")
          ])
        ], -1)),
        o("div", Rc, [
          o("strong", null, R(String(M.value.length).padStart(2, "0")), 1),
          S[4] || (S[4] = o("span", null, "件展品", -1))
        ]),
        o("div", Dc, [
          o("button", {
            class: "editRoom",
            onClick: S[0] || (S[0] = (B) => {
              a.value = !a.value, u.value = "";
            })
          }, [
            a.value ? (y(), Ge(te(hn), { key: 0 })) : (y(), Ge(te(Jo), { key: 1 })),
            o("span", null, R(a.value ? "完成布置" : "布置展厅"), 1)
          ]),
          o("button", {
            class: "round",
            "aria-label": "关闭展厅",
            title: "关闭 · Esc",
            onClick: S[1] || (S[1] = (B) => i.value?.close())
          }, [
            ee(te(At))
          ])
        ])
      ]),
      o("div", jc, [
        o("div", {
          ref_key: "stage",
          ref: r,
          class: qe(["roomStage", { editing: a.value }]),
          style: Je({ "--rows": V.value })
        }, [
          (y(!0), w(ve, null, De(M.value, ({ item: B, id: ce, pose: pe }) => (y(), w("button", {
            key: ce,
            class: qe(["exhibit", { selected: u.value === ce, tacked: e.pins.includes(ce) }]),
            style: Je({
              left: pe.x * 100 + "%",
              top: pe.y / V.value * 100 + "%",
              zIndex: pe.z,
              "--w": pe.scale * Math.min(29, 2 + 20 * (B.ratio || 1.8)) + "vw",
              "--ratio": B.ratio || 1.8
            }),
            "aria-label": p(B),
            onPointerdown: (Ce) => ae(Ce, B),
            onPointermove: me,
            onPointerup: le,
            onPointercancel: le,
            onClick: (Ce) => X(B),
            onKeydown: (Ce) => Q(Ce, ce)
          }, [
            o("span", Nc, [
              B.cover ? (y(), w("img", {
                key: 0,
                src: B.cover,
                alt: "",
                draggable: "false"
              }, null, 8, Vc)) : (y(), w("span", Hc, R(p(B)), 1))
            ]),
            o("span", Bc, [
              o("strong", null, R(p(B)), 1),
              o("small", null, R(B.dev), 1)
            ]),
            a.value ? (y(), w("span", zc, [
              ee(te(ec))
            ])) : ne("", !0)
          ], 46, Fc))), 128)),
          M.value.length ? ne("", !0) : (y(), w("div", qc, [
            ee(te(dl)),
            S[6] || (S[6] = o("h2", null, "从一件作品开始布展", -1)),
            S[7] || (S[7] = o("p", null, "从下方藏品架添加作品。", -1))
          ]))
        ], 6)
      ]),
      o("footer", Uc, [
        a.value ? (y(), w(ve, { key: 0 }, [
          o("div", Wc, [
            S[9] || (S[9] = o("span", { class: "editTip" }, "拖动摆放，方向键微调", -1)),
            D.value ? (y(), w("div", Kc, [
              o("strong", null, R(p(D.value.item)), 1),
              o("button", {
                "aria-label": "缩小展品",
                title: "缩小",
                onClick: S[2] || (S[2] = (B) => j(-0.08))
              }, [
                ee(te(Go))
              ]),
              o("button", {
                "aria-label": "放大展品",
                title: "放大",
                onClick: S[3] || (S[3] = (B) => j(0.08))
              }, [
                ee(te(Dn))
              ]),
              o("button", {
                class: "danger",
                "aria-label": "移出展厅",
                title: "移出展厅",
                onClick: K
              }, [
                ee(te(ac))
              ])
            ])) : (y(), w("span", Gc, "选择一件展品进行调整")),
            o("button", {
              class: "resetRoom",
              onClick: U
            }, [
              ee(te(Yo)),
              S[8] || (S[8] = fe("恢复初始陈列", -1))
            ])
          ]),
          o("div", Jc, [
            (y(!0), w(ve, null, De(G.value, (B) => (y(), w("button", {
              key: B.id,
              onClick: (ce) => re(B),
              title: "添加 " + p(B)
            }, [
              B.cover ? (y(), w("img", {
                key: 0,
                src: B.cover,
                alt: "",
                loading: "lazy"
              }, null, 8, Xc)) : ne("", !0),
              ee(te(Dn)),
              o("span", null, R(p(B)), 1)
            ], 8, Yc))), 128)),
            G.value.length ? ne("", !0) : (y(), w("p", Zc, "所有收藏都已放入展厅。"))
          ])
        ], 64)) : (y(), w("div", Qc, [
          o("span", null, "已摆放 " + R(M.value.length) + " 件作品", 1),
          S[10] || (S[10] = o("span", null, "点击作品查看详情 · Esc 返回", -1))
        ]))
      ])
    ], 544));
  }
}), td = ["src"], nd = ["href"], sd = { class: "spotChoice" }, ld = {
  key: 0,
  class: "spotArrows"
}, id = { class: "spotThumbs" }, od = ["aria-label", "title", "aria-pressed", "onClick", "onDragstart", "onDrop"], rd = ["src"], ad = {
  key: 0,
  class: "wallLabel"
}, ud = ["data-wall", "onDrop"], cd = ["href", "title", "draggable", "onDragstart"], dd = { class: "box" }, fd = ["src", "onLoad"], pd = {
  key: 2,
  class: "placeholder"
}, vd = { class: "gameTitle" }, hd = { key: 0 }, md = { key: 0 }, gd = ["aria-label", "title", "aria-pressed", "onClick"], yd = /* @__PURE__ */ zt({
  __name: "Wall",
  props: {
    items: {},
    home: { type: Boolean },
    original: { type: Boolean },
    masked: { type: Boolean },
    compact: { type: Boolean },
    display: {}
  },
  emits: ["pins", "browse"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = (le) => s.original && le.original || le.title, r = (le) => String(le).padStart(2, "0"), a = _e(() => new Set(s.home && !s.masked ? s.display.pins : [])), u = _e(() => s.items.filter((le) => a.value.has(le.id))), f = _e(() => s.items.filter((le) => !a.value.has(le.id))), p = /* @__PURE__ */ Z(""), g = _e(() => u.value.find((le) => le.id === p.value) || u.value[0]), C = _e(() => u.value.indexOf(g.value)), q = _e(() => s.display.spot && g.value);
    function z(le) {
      p.value = u.value[(C.value + le + u.value.length) % u.value.length].id;
    }
    ht(() => q.value && q.value.id, async () => {
      await vt();
      const le = G.value?.querySelector(".spotThumbs [aria-pressed=true]");
      if (le && le.parentElement) {
        const X = le.parentElement;
        X.scrollTo({ left: le.offsetLeft - (X.clientWidth - le.clientWidth) / 2, behavior: F.matches ? "instant" : "smooth" });
      }
    });
    function N(le) {
      const X = s.display.pins.filter((Q) => Q !== le);
      a.value.has(le) || (X.unshift(le), p.value = le), l("pins", X);
    }
    let _ = "";
    function V(le) {
      const X = [...s.display.pins], Q = X.indexOf(_), T = X.indexOf(le);
      _ = "", !(Q < 0 || T < 0 || Q === T) && (X.splice(T, 0, X.splice(Q, 1)[0]), l("pins", X));
    }
    const M = /* @__PURE__ */ Z(0), G = /* @__PURE__ */ Z(), D = new ResizeObserver(([le]) => {
      M.value = Math.round(le.contentRect.width);
    });
    Ps(() => {
      G.value && D.observe(G.value);
    }), Ls(() => D.disconnect());
    const ue = /* @__PURE__ */ Wi(/* @__PURE__ */ new Map());
    function J(le, X) {
      const Q = X.target;
      !le.ratio && le.cover && Q.naturalHeight && ue.set(le.cover, Q.naturalWidth / Q.naturalHeight);
    }
    function re(le) {
      return s.masked ? 1.84 : Math.min(2.8, Math.max(0.58, le.ratio || ue.get(le.cover || "") || 1.84));
    }
    const K = _e(() => Math.round(Math.min(s.display.rack ? 40 : 22, Math.max(12, M.value * (s.display.rack ? 0.03 : 0.016))) * (s.compact ? 0.76 : 1)));
    function j(le, X) {
      const Q = M.value || innerWidth * 0.85, T = Math.min(Q * 0.57, (s.compact ? 121 : X ? 224 : 175) * s.display.scale / 100);
      let S = 0;
      const B = [];
      for (; S < le.length; ) {
        let ce = 0, pe = S;
        for (; pe < le.length; ) {
          const Be = re(le[pe]), Ie = Q - (pe - S) * K.value;
          if (pe > S && (Ie + K.value) / ce - T < T - Ie / (ce + Be)) break;
          ce += Be, pe++;
        }
        const Ce = Q - (pe - S - 1) * K.value, Fe = pe === le.length && Ce / ce > T * 1.28 ? Ce / T - ce : 0;
        B.push({ cards: le.slice(S, pe), start: S, tail: Fe }), S = pe;
      }
      return B;
    }
    const U = _e(() => [
      { pinned: !0, rows: q.value ? [] : j(u.value, !0) },
      { pinned: !1, rows: j(f.value, !1) }
    ]), F = matchMedia("(prefers-reduced-motion: reduce)");
    let L;
    function ae() {
      return [...G.value?.querySelectorAll("[data-wall]") || []];
    }
    function me() {
      F.matches || s.masked || (L = new Map(ae().map((le) => [le.dataset.wall, le.getBoundingClientRect()])));
    }
    return uo(() => {
      if (!L) return;
      const le = L;
      L = void 0;
      const X = ae();
      for (const T of X) T.getAnimations().forEach((S) => S.cancel());
      const Q = X.map((T) => ({ el: T, r: T.getBoundingClientRect(), old: le.get(T.dataset.wall) }));
      for (const { el: T, r: S, old: B } of Q) {
        if (!S.width || S.bottom < 0 || S.top > innerHeight) continue;
        const ce = B && B.width ? "translate(" + (B.left - S.left) + "px," + (B.top - S.top) + "px) scale(" + B.width / S.width + ")" : "translateY(10px)";
        T.animate([{ transform: ce, opacity: B ? 1 : 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.2,.82,.24,1)" });
      }
    }), t({ capture: me, featuredId: () => q.value ? q.value.id : void 0 }), (le, X) => (y(), w("div", {
      class: "wallLayout",
      ref_key: "root",
      ref: G,
      style: Je({ "--space": K.value + "px" })
    }, [
      q.value ? (y(), w("section", {
        key: 0,
        class: "spotlight",
        onKeydown: [
          X[6] || (X[6] = Kt(Le((Q) => z(-1), ["prevent"]), ["left"])),
          X[7] || (X[7] = Kt(Le((Q) => z(1), ["prevent"]), ["right"]))
        ]
      }, [
        ee(Wn, { name: "spot" }, {
          default: gn(() => [
            q.value.art ? (y(), w("img", {
              key: q.value.art,
              class: "scenery",
              src: q.value.art,
              alt: ""
            }, null, 8, td)) : ne("", !0)
          ]),
          _: 1
        }),
        (y(), w("div", {
          class: "spotText",
          key: q.value.id
        }, [
          o("small", null, [
            ee(te(Ys)),
            X[10] || (X[10] = fe(" 置顶收藏", -1))
          ]),
          o("a", {
            class: "spotTitle",
            href: q.value.url
          }, R(i(q.value)), 9, nd),
          o("p", null, R([q.value.dev, q.value.year].filter(Boolean).join("　·　")), 1),
          o("button", {
            onClick: X[0] || (X[0] = (Q) => l("browse", q.value.id))
          }, [
            X[11] || (X[11] = fe("全屏欣赏 ", -1)),
            ee(te(Uo))
          ]),
          o("button", {
            "aria-label": "取消置顶",
            title: "取消置顶",
            onClick: X[1] || (X[1] = (Q) => N(q.value.id))
          }, [
            ee(te(nc))
          ])
        ])),
        o("div", sd, [
          u.value.length > 1 ? (y(), w("div", ld, [
            o("i", null, R(r(C.value + 1)), 1),
            fe(" / " + R(r(u.value.length)) + " ", 1),
            o("button", {
              onClick: X[2] || (X[2] = (Q) => z(-1)),
              "aria-label": "上一部置顶"
            }, [
              ee(te(bn))
            ]),
            o("button", {
              onClick: X[3] || (X[3] = (Q) => z(1)),
              "aria-label": "下一部置顶"
            }, [
              ee(te(cn))
            ])
          ])) : ne("", !0),
          o("div", id, [
            (y(!0), w(ve, null, De(u.value, (Q) => (y(), w("button", {
              key: Q.id,
              "aria-label": i(Q),
              title: i(Q),
              "aria-pressed": Q === q.value,
              onClick: (T) => p.value = Q.id,
              draggable: "true",
              onDragstart: (T) => /* @__PURE__ */ Ue(_) ? _.value = Q.id : _ = Q.id,
              onDragover: X[4] || (X[4] = Le(() => {
              }, ["prevent"])),
              onDrop: Le((T) => V(Q.id), ["prevent"]),
              onDragend: X[5] || (X[5] = (T) => /* @__PURE__ */ Ue(_) ? _.value = "" : _ = "")
            }, [
              Q.cover ? (y(), w("img", {
                key: 0,
                src: Q.cover,
                alt: "",
                draggable: "false"
              }, null, 8, rd)) : (y(), w(ve, { key: 1 }, [
                fe(R(i(Q)), 1)
              ], 64))
            ], 40, od))), 128))
          ])
        ])
      ], 32)) : ne("", !0),
      (y(!0), w(ve, null, De(U.value, (Q) => (y(), w(ve, {
        key: String(Q.pinned)
      }, [
        u.value.length && Q.rows.length ? (y(), w("div", ad, [
          Q.pinned ? (y(), Ge(te(Ys), { key: 0 })) : ne("", !0),
          fe(R(Q.pinned ? "置顶" : "作品"), 1),
          o("small", null, R(Q.pinned ? "PINNED" : "COLLECTION"), 1)
        ])) : ne("", !0),
        (y(!0), w(ve, null, De(Q.rows, (T) => (y(), w("div", {
          class: "wallRow",
          key: T.start
        }, [
          (y(!0), w(ve, null, De(T.cards, (S, B) => (y(), w("div", {
            key: S.id,
            class: qe(["mount", { pinned: Q.pinned }]),
            "data-wall": S.id,
            style: Je({ flex: re(S) + " 1 0%", "--ratio": re(S) }),
            onDragover: X[9] || (X[9] = Le(() => {
            }, ["prevent"])),
            onDrop: Le((ce) => Q.pinned && V(S.id), ["prevent"])
          }, [
            o("a", {
              class: "game",
              href: S.url,
              title: e.masked ? void 0 : i(S),
              draggable: Q.pinned,
              onDragstart: (ce) => /* @__PURE__ */ Ue(_) ? _.value = Q.pinned ? S.id : "" : _ = Q.pinned ? S.id : "",
              onDragend: X[8] || (X[8] = (ce) => /* @__PURE__ */ Ue(_) ? _.value = "" : _ = "")
            }, [
              o("div", dd, [
                S.cover && !e.masked ? (y(), w("img", {
                  key: 0,
                  src: S.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async",
                  draggable: "false",
                  onLoad: (ce) => J(S, ce)
                }, null, 40, fd)) : e.masked ? (y(), Ge(te(Uu), {
                  key: 1,
                  class: "veil"
                })) : (y(), w("div", pd, R(i(S)), 1))
              ]),
              o("div", vd, [
                Q.pinned ? (y(), w("small", hd, R(r(T.start + B + 1)), 1)) : ne("", !0),
                o("strong", null, R(e.masked ? "藏品 " + r(T.start + B + 1) : i(S)), 1)
              ]),
              e.display.dev && !e.masked ? (y(), w("span", md, R(S.dev), 1)) : ne("", !0)
            ], 40, cd),
            e.home && !e.masked ? (y(), w("button", {
              key: 0,
              class: "pinAction",
              "aria-label": Q.pinned ? "取消置顶" : "置顶",
              title: Q.pinned ? "取消置顶 · 拖动封面排序" : "置顶",
              "aria-pressed": Q.pinned,
              onClick: (ce) => N(S.id)
            }, [
              ee(te(Ys))
            ], 8, gd)) : ne("", !0)
          ], 46, ud))), 128)),
          T.tail ? (y(), w("div", {
            key: 0,
            style: Je({ flex: T.tail + " 1 0%" })
          }, null, 4)) : ne("", !0)
        ]))), 128))
      ], 64))), 128))
    ], 4));
  }
}), bd = {
  key: 0,
  class: "coverFlow"
}, kd = ["src"], wd = { class: "plateNumber" }, _d = ["aria-label", "onClick"], xd = ["src", "onLoad"], $d = ["src"], Cd = { key: 1 }, Sd = { class: "flowCaption" }, Md = ["disabled"], Ed = ["disabled"], Td = ["aria-current", "onClick", "title"], Ad = ["src", "alt"], Pd = { key: 1 }, Ld = {
  key: 1,
  class: "folio"
}, Od = { class: "sheet" }, Id = { class: "imprint" }, Rd = ["src", "alt"], Dd = { key: 1 }, jd = { class: "pageControls" }, Fd = ["disabled"], Nd = ["disabled"], Vd = { class: "volume" }, Hd = ["aria-current", "onClick"], Bd = ["src"], zd = /* @__PURE__ */ zt({
  __name: "Showcase",
  props: {
    items: {},
    index: {},
    flow: { type: Boolean },
    art: {},
    label: { type: Function }
  },
  emits: ["step", "expand", "visit"],
  setup(e, { emit: t }) {
    const n = e, s = t, l = _e(() => n.items[n.index]), i = (N) => String(N).padStart(2, "0"), r = _e(() => [l.value.dev, l.value.year].filter(Boolean).join("　·　")), a = /* @__PURE__ */ Z(), u = /* @__PURE__ */ Z(), f = _e(() => n.items.slice(Math.max(0, n.index - 3), n.index + 4).map((N, _) => ({
      item: N,
      dist: _ - Math.min(3, n.index)
    }))), p = /* @__PURE__ */ Z(0), g = _e(() => Math.min(2.6, Math.max(0.56, p.value || l.value.ratio || 1.84)));
    function C(N) {
      const _ = N.target;
      _.naturalHeight && (p.value = _.naturalWidth / _.naturalHeight);
    }
    ht(() => n.art, () => p.value = 0, { flush: "sync" }), ht(() => [n.index, n.flow], async () => {
      await vt();
      const N = n.flow ? a.value : u.value, _ = N?.querySelector("[aria-current=true]");
      if (!N || !_) return;
      const V = _.getBoundingClientRect(), M = N.getBoundingClientRect();
      (V.top < M.top || V.bottom > M.bottom || V.left < M.left || V.right > M.right) && _.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
    }, { immediate: !0 });
    function q(N) {
      a.value && (a.value.scrollLeft += N.deltaX || N.deltaY);
    }
    function z(N) {
      N === n.index ? s("expand") : s("step", N - n.index);
    }
    return (N, _) => e.flow ? (y(), w("div", bd, [
      ee(Wn, { name: "spot" }, {
        default: gn(() => [
          e.art ? (y(), w("img", {
            class: "aura",
            key: e.art,
            src: e.art,
            alt: ""
          }, null, 8, kd)) : ne("", !0)
        ]),
        _: 1
      }),
      o("div", wd, [
        fe(R(i(e.index + 1)) + " ", 1),
        o("i", {
          style: Je({ "--progress": (e.index + 1) * 100 / e.items.length + "%" })
        }, null, 4),
        fe(" " + R(i(e.items.length)), 1)
      ]),
      o("div", {
        class: "parade",
        style: Je({ "--current": g.value })
      }, [
        (y(!0), w(ve, null, De(f.value, ({ item: V, dist: M }) => (y(), w("button", {
          key: V.id,
          class: qe(["sleeve", { center: !M }]),
          "aria-label": M ? e.label(V) : "沉浸欣赏",
          onClick: (G) => z(e.index + M),
          style: Je({ "--distance": Math.abs(M), "--side": Math.sign(M), "--ratio": M ? V.ratio || 1.84 : g.value, zIndex: 4 - Math.abs(M) })
        }, [
          (M ? V.cover : e.art) ? (y(), w(ve, { key: 0 }, [
            o("img", {
              class: "frontArt",
              src: M ? V.cover : e.art,
              onLoad: (G) => !M && C(G),
              draggable: "false",
              alt: ""
            }, null, 40, xd),
            o("img", {
              class: "reflection",
              src: M ? V.cover : e.art,
              draggable: "false",
              alt: ""
            }, null, 8, $d)
          ], 64)) : (y(), w("span", Cd, R(e.label(V)), 1))
        ], 14, _d))), 128))
      ], 4),
      o("div", Sd, [
        o("button", {
          "aria-label": "上一部",
          disabled: !e.index,
          onClick: _[0] || (_[0] = (V) => s("step", -1))
        }, [
          ee(te(bn))
        ], 8, Md),
        (y(), w("button", {
          class: "flowTitle",
          key: l.value.id,
          onClick: _[1] || (_[1] = (V) => s("visit")),
          title: "查看详情"
        }, [
          o("strong", null, R(e.label(l.value)), 1),
          o("small", null, R(r.value || "查看详情"), 1)
        ])),
        o("button", {
          "aria-label": "下一部",
          disabled: e.index === e.items.length - 1,
          onClick: _[2] || (_[2] = (V) => s("step", 1))
        }, [
          ee(te(cn))
        ], 8, Ed)
      ]),
      o("div", {
        class: "filmRail",
        ref_key: "strip",
        ref: a,
        onWheel: Le(q, ["stop", "prevent"]),
        onPointerdown: _[3] || (_[3] = Le(() => {
        }, ["stop"]))
      }, [
        (y(!0), w(ve, null, De(e.items, (V, M) => (y(), w("button", {
          key: V.id,
          "aria-current": M === e.index,
          onClick: (G) => z(M),
          title: e.label(V)
        }, [
          V.cover ? (y(), w("img", {
            key: 0,
            src: V.cover,
            alt: e.label(V),
            draggable: "false",
            loading: "lazy"
          }, null, 8, Ad)) : (y(), w("span", Pd, R(i(M + 1)), 1))
        ], 8, Td))), 128))
      ], 544)
    ])) : (y(), w("div", Ld, [
      o("section", Od, [
        o("div", Id, [
          _[11] || (_[11] = fe("GAMEVAULT　/　COLLECTION ", -1)),
          o("i", null, "Plate " + R(i(e.index + 1)) + " of " + R(i(e.items.length)), 1)
        ]),
        o("button", {
          class: "printArt",
          "aria-label": "沉浸欣赏",
          onClick: _[4] || (_[4] = (V) => s("expand"))
        }, [
          ee(Wn, { name: "spot" }, {
            default: gn(() => [
              e.art ? (y(), w("img", {
                class: "frontArt",
                key: e.art,
                src: e.art,
                alt: e.label(l.value),
                draggable: "false"
              }, null, 8, Rd)) : (y(), w("span", Dd, R(e.label(l.value)), 1))
            ]),
            _: 1
          })
        ]),
        (y(), w("div", {
          class: "colophon",
          key: l.value.id
        }, [
          o("i", null, R(i(e.index + 1)), 1),
          o("div", null, [
            o("h2", null, R(e.label(l.value)), 1),
            o("p", null, R(r.value), 1)
          ])
        ])),
        o("div", jd, [
          o("button", {
            onClick: _[5] || (_[5] = (V) => s("expand"))
          }, [
            ee(te(Uo)),
            _[12] || (_[12] = fe("沉浸欣赏", -1))
          ]),
          o("button", {
            onClick: _[6] || (_[6] = (V) => s("visit"))
          }, [
            _[13] || (_[13] = fe("查看详情", -1)),
            ee(te(bs))
          ]),
          o("button", {
            "aria-label": "上一部",
            disabled: !e.index,
            onClick: _[7] || (_[7] = (V) => s("step", -1))
          }, [
            ee(te(bn))
          ], 8, Fd),
          o("button", {
            "aria-label": "下一部",
            disabled: e.index === e.items.length - 1,
            onClick: _[8] || (_[8] = (V) => s("step", 1))
          }, [
            ee(te(cn))
          ], 8, Nd)
        ])
      ]),
      o("section", Vd, [
        o("div", null, [
          _[14] || (_[14] = fe("作品索引 ", -1)),
          o("small", null, "INDEX　/　" + R(i(e.items.length)), 1)
        ]),
        o("div", {
          ref_key: "list",
          ref: u,
          class: "indices",
          onWheel: _[9] || (_[9] = Le(() => {
          }, ["stop"])),
          onPointerdown: _[10] || (_[10] = Le(() => {
          }, ["stop"]))
        }, [
          (y(!0), w(ve, null, De(e.items, (V, M) => (y(), w("button", {
            key: V.id,
            "aria-current": M === e.index,
            onClick: (G) => z(M)
          }, [
            o("i", null, R(i(M + 1)), 1),
            V.cover ? (y(), w("img", {
              key: 0,
              src: V.cover,
              alt: "",
              loading: "lazy"
            }, null, 8, Bd)) : ne("", !0),
            o("span", null, [
              o("strong", null, R(e.label(V)), 1),
              o("small", null, R(V.dev), 1)
            ])
          ], 8, Hd))), 128))
        ], 544)
      ])
    ]));
  }
}), qd = ["data-presentation"], Ud = ["src"], Wd = ["src", "alt"], Kd = {
  key: 2,
  class: "immersivePlaceholder"
}, Gd = {
  key: 2,
  class: "immersiveShade",
  "aria-hidden": "true"
}, Jd = {
  key: 3,
  class: "immersiveGrain",
  "aria-hidden": "true"
}, Yd = ["inert"], Xd = {
  class: "presentationTabs",
  role: "group",
  "aria-label": "浏览方式"
}, Zd = ["aria-pressed", "onClick"], Qd = { class: "immersiveActions" }, ef = {
  key: 0,
  class: "shotSwitch"
}, tf = ["aria-label", "title", "aria-pressed"], nf = ["inert", "disabled"], sf = ["inert", "disabled"], lf = ["inert"], of = { key: 0 }, rf = ["inert"], af = ["disabled"], uf = ["disabled"], cf = ["inert"], df = { class: "gestureHint" }, ff = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, pf = /* @__PURE__ */ zt({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean },
    presentation: {},
    native: { type: Boolean },
    command: { type: Function }
  },
  emits: ["presentation"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = _e(() => s.presentation === "immersive"), r = [["immersive", "沉浸"], ["flow", "回廊"], ["album", "画册"]];
    let a;
    function u(c) {
      if (c === s.presentation) return;
      V.value = !1, _.value = !0;
      const m = async () => {
        l("presentation", c), await vt(), pe();
      };
      if (a?.skipTransition(), !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        m();
        return;
      }
      a = document.startViewTransition(m);
      const d = a;
      d.ready.catch(() => {
      }), d.finished.finally(() => {
        d === a && (a = void 0);
      });
    }
    const f = /* @__PURE__ */ Z(), p = /* @__PURE__ */ Z(0), g = /* @__PURE__ */ Z(1), C = /* @__PURE__ */ Z(!1), q = /* @__PURE__ */ Z(!1), z = /* @__PURE__ */ Z(!1), N = /* @__PURE__ */ Z("1600px"), _ = /* @__PURE__ */ Z(!0), V = /* @__PURE__ */ Z(!1), M = /* @__PURE__ */ Z(localStorage.getItem("gamevault-immersive-muted") === "true"), G = _e(() => s.items[p.value]), D = (c) => s.original && c.original || c.title, ue = _e(() => {
      if (!G.value) return "";
      const c = G.value.original;
      return c && c !== D(G.value) ? c : G.value.dev || "";
    }), J = /* @__PURE__ */ Z(!1), re = /* @__PURE__ */ Z(0), K = _e(() => G.value ? [...new Set([G.value.art || G.value.cover, ...G.value.shots || []].filter(Boolean))] : []), j = () => K.value[re.value] || "";
    function U(c) {
      K.value.length < 2 || (g.value = c, re.value = (re.value + c + K.value.length) % K.value.length, pe());
    }
    let F = Promise.resolve(), L = !1;
    function ae(c) {
      s.native ? F = F.then(() => s.command(c ? "fullscreen" : "windowed")).then(() => {
      }).catch(() => {
      }) : c && !document.fullscreenElement ? (L = !0, document.documentElement.requestFullscreen?.().catch(() => {
        L = !1;
      })) : !c && L && document.fullscreenElement && (L = !1, document.exitFullscreen().catch(() => {
      }));
    }
    function me() {
      const c = f.value?.querySelector(".immersiveArt.loaded");
      c?.naturalWidth && Ve(c);
    }
    const le = (c) => String(c).padStart(2, "0"), X = _e(() => g.value > 0 ? "immersive-next" : "immersive-prev");
    let Q, T = null, S = !1, B = 0;
    const ce = globalThis;
    function pe() {
      V.value || (_.value = !0, clearTimeout(Q), i.value && (Q = setTimeout(() => {
        _.value = !1;
      }, 3200)));
    }
    function Ce() {
      i.value && (V.value = _.value, _.value = !V.value, V.value ? clearTimeout(Q) : pe());
    }
    function Fe() {
      if (M.value || document.hidden) return null;
      try {
        const c = ce.__gvAudio;
        (!c || c.state === "closed") && (ce.__gvAudio = new AudioContext());
        const m = ce.__gvAudio;
        return m.state === "suspended" && m.resume(), m;
      } catch {
        return null;
      }
    }
    function Be(c, m, d, H = 0) {
      const ie = Fe();
      if (!ie) return;
      const ge = ie.currentTime + H, ye = ie.createOscillator(), ke = ie.createGain();
      ye.type = "sine", ye.frequency.setValueAtTime(c, ge), ke.gain.setValueAtTime(1e-4, ge), ke.gain.exponentialRampToValueAtTime(d, ge + 0.018), ke.gain.exponentialRampToValueAtTime(1e-4, ge + m), ye.connect(ke).connect(ie.destination), ye.start(ge), ye.stop(ge + m + 0.02);
    }
    function Ie() {
      const c = Fe();
      if (!c) return;
      const m = Math.floor(c.sampleRate * 0.16), d = c.createBuffer(1, m, c.sampleRate), H = d.getChannelData(0);
      for (let Y = 0; Y < m; Y++) H[Y] = (Math.random() * 2 - 1) * (1 - Y / m);
      const ie = c.createBufferSource(), ge = c.createBiquadFilter(), ye = c.createGain(), ke = c.currentTime;
      ie.buffer = d, ge.type = "bandpass", ge.Q.value = 0.7, ge.frequency.setValueAtTime(g.value > 0 ? 520 : 760, ke), ge.frequency.exponentialRampToValueAtTime(g.value > 0 ? 920 : 420, ke + 0.15), ye.gain.setValueAtTime(1e-4, ke), ye.gain.exponentialRampToValueAtTime(0.018, ke + 0.025), ye.gain.exponentialRampToValueAtTime(1e-4, ke + 0.16), ie.connect(ge).connect(ye).connect(c.destination), ie.start(ke), Be(g.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function Se() {
      M.value = !M.value, localStorage.setItem("gamevault-immersive-muted", String(M.value)), M.value || Be(330, 0.16, 0.018), pe();
    }
    function Ve(c) {
      if (!G.value || c.getAttribute("src") !== j()) return;
      const m = c.naturalWidth / c.naturalHeight, d = innerWidth / innerHeight;
      q.value = c.naturalWidth >= 1280 && c.naturalHeight >= 720 && m > 1.35 && m < 2.25 && Math.abs(m - d) < 0.55, q.value || (N.value = c.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, c.naturalWidth * 1.85))) + "px" : "1600px"), z.value = !1, C.value = !0;
    }
    function $e(c) {
      !G.value || c.getAttribute("src") !== j() || (z.value = !0, q.value = !1, C.value = !0);
    }
    function Me(c) {
      const m = Math.min(s.items.length - 1, Math.max(0, p.value + c));
      m !== p.value && (g.value = c > 0 ? 1 : -1, C.value = !1, z.value = !1, re.value = 0, p.value = m, Ie(), pe());
    }
    function v(c) {
      S = !1, c.button === 0 && (T = { x: c.clientX, y: c.clientY }), pe();
    }
    function b(c) {
      if (!T) return;
      const m = c.clientX - T.x, d = c.clientY - T.y;
      S = Math.abs(m) > 55 && Math.abs(m) > Math.abs(d), S ? Me(m < 0 ? 1 : -1) : Math.abs(d) > 55 && K.value.length > 1 && (S = !0, U(d < 0 ? 1 : -1)), T = null;
    }
    function E(c) {
      S && c.detail && (S = !1, c.preventDefault(), c.stopPropagation());
    }
    function W() {
      if (S) {
        S = !1;
        return;
      }
      Ce();
    }
    function h(c) {
      const m = Math.abs(c.deltaX) > Math.abs(c.deltaY) ? c.deltaX : c.deltaY;
      Math.abs(m) < 3 || performance.now() - B < 380 || (B = performance.now(), Me(m > 0 ? 1 : -1), pe());
    }
    function x() {
      const c = G.value?.url;
      c && (f.value?.close(), location.hash === c ? window.dispatchEvent(new Event("hashchange")) : location.hash = c);
    }
    function I(c) {
      const m = c.key.toLowerCase();
      if (m === "h") {
        c.preventDefault(), Ce();
        return;
      }
      if (m === "m") {
        c.preventDefault(), Se();
        return;
      }
      if (c.key === "Enter" && !c.target.closest("button")) {
        c.preventDefault(), x();
        return;
      }
      pe();
    }
    async function A(c) {
      if (!s.items.length || f.value?.open) return;
      S = !1, T = null, re.value = 0, J.value = !0, ae(!0), window.addEventListener("resize", me);
      const m = c ? s.items.findIndex((H) => H.id === c) : -1;
      p.value = m >= 0 ? m : 0, g.value = 1, C.value = !1, z.value = !1, V.value = !1, _.value = !0, f.value?.showModal(), f.value?.focus({ preventScroll: !0 }), await vt();
      const d = f.value?.querySelector(".immersiveArt");
      d?.complete && d.naturalWidth && Ve(d), pe(), Be(220, 0.24, 0.012), Be(330, 0.28, 9e-3, 0.055);
    }
    function $() {
      a?.skipTransition(), J.value = !1, ae(!1), window.removeEventListener("resize", me), clearTimeout(Q), V.value = !1, _.value = !0;
      const c = ce.__gvAudio;
      c?.state === "running" && c.suspend();
    }
    return ht(() => s.items, (c, m) => {
      if (!J.value) return;
      const d = m[p.value]?.id, H = c.findIndex((ie) => ie.id === d);
      if (H < 0) {
        f.value?.close();
        return;
      }
      p.value = H, re.value >= K.value.length && (re.value = 0);
    }), ht(j, () => {
      z.value = !1, C.value = !1;
    }, { flush: "sync" }), ht(p, async () => {
      await vt(), requestAnimationFrame(() => {
        (!G.value || !j()) && (C.value = !0);
      });
    }), Ls(() => {
      f.value?.open && $(), clearTimeout(Q);
      const c = ce.__gvAudio;
      c?.state === "running" && c.suspend();
    }), t({ open: A }), (c, m) => (y(), w("dialog", {
      class: qe(["shelf immersive", { interfaceHidden: !_.value, full: q.value, contain: !q.value }]),
      "data-presentation": e.presentation,
      ref_key: "dialog",
      ref: f,
      tabindex: "-1",
      style: Je({ "--contain-width": N.value }),
      "aria-label": "全屏浏览",
      onWheel: Le(h, ["prevent"]),
      onKeydown: [
        m[10] || (m[10] = Kt(Le((d) => U(-1), ["prevent"]), ["up"])),
        m[11] || (m[11] = Kt(Le((d) => U(1), ["prevent"]), ["down"])),
        m[12] || (m[12] = Kt(Le((d) => Me(-1), ["prevent"]), ["left"])),
        m[13] || (m[13] = Kt(Le((d) => Me(1), ["prevent"]), ["right"])),
        m[14] || (m[14] = Kt(Le((d) => Me(-e.items.length), ["prevent"]), ["home"])),
        m[15] || (m[15] = Kt(Le((d) => Me(e.items.length), ["prevent"]), ["end"])),
        I
      ],
      onPointermove: pe,
      onPointerdown: v,
      onPointerup: b,
      onPointercancel: m[16] || (m[16] = (d) => /* @__PURE__ */ Ue(T) ? T.value = null : T = null),
      onClickCapture: E,
      onClose: m[17] || (m[17] = (d) => !f.value?.open && $())
    }, [
      G.value && J.value ? (y(), w(ve, { key: 0 }, [
        i.value ? ne("", !0) : (y(), Ge(zd, {
          key: 0,
          flow: e.presentation === "flow",
          items: e.items,
          index: p.value,
          art: j(),
          label: D,
          onStep: Me,
          onExpand: m[0] || (m[0] = (d) => u("immersive")),
          onVisit: x
        }, null, 8, ["flow", "items", "index", "art"])),
        i.value ? (y(), w("div", {
          key: 1,
          class: "immersiveWorld",
          onClick: W
        }, [
          ee(Wn, { name: X.value }, {
            default: gn(() => [
              (y(), w("div", {
                class: "immersiveScene",
                key: G.value.url + j()
              }, [
                j() && !z.value ? (y(), w("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: j(),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, Ud)) : ne("", !0),
                j() && !z.value ? (y(), w("img", {
                  key: 1,
                  class: qe(["immersiveArt", { loaded: C.value }]),
                  src: j(),
                  alt: D(G.value),
                  draggable: "false",
                  onLoad: m[1] || (m[1] = (d) => Ve(d.target)),
                  onError: m[2] || (m[2] = (d) => $e(d.target))
                }, null, 42, Wd)) : (y(), w("div", Kd, R(D(G.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ])) : ne("", !0),
        i.value ? (y(), w("div", Gd)) : ne("", !0),
        i.value ? (y(), w("div", Jd)) : ne("", !0),
        o("header", {
          class: "immersiveTop chrome",
          inert: !_.value
        }, [
          o("div", Xd, [
            (y(), w(ve, null, De(r, ([d, H]) => o("button", {
              key: d,
              "aria-pressed": d === e.presentation,
              onClick: (ie) => u(d)
            }, R(H), 9, Zd)), 64))
          ]),
          o("div", Qd, [
            K.value.length > 1 ? (y(), w("div", ef, [
              o("button", {
                title: "上一张 · ↑",
                "aria-label": "上一张作品图片",
                onClick: m[3] || (m[3] = Le((d) => U(-1), ["stop"]))
              }, [
                ee(te(qu))
              ]),
              o("span", null, R(re.value === 0 && G.value.art ? "封面" : "截图") + " " + R(re.value + 1) + " / " + R(K.value.length), 1),
              o("button", {
                title: "下一张 · ↓",
                "aria-label": "下一张作品图片",
                onClick: m[4] || (m[4] = Le((d) => U(1), ["stop"]))
              }, [
                ee(te(zu))
              ])
            ])) : ne("", !0),
            o("button", {
              class: "soundButton",
              "aria-label": M.value ? "开启音效" : "静音",
              title: M.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": M.value,
              onClick: Le(Se, ["stop"])
            }, [
              M.value ? (y(), Ge(te(dc), { key: 0 })) : (y(), Ge(te(cc), { key: 1 }))
            ], 8, tf),
            o("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: m[5] || (m[5] = (d) => f.value?.close())
            }, [
              m[18] || (m[18] = fe("返回收藏", -1)),
              ee(te(At))
            ])
          ])
        ], 8, Yd),
        i.value ? (y(), w(ve, { key: 4 }, [
          o("button", {
            class: "edgeStep previous chrome",
            inert: !_.value,
            "aria-label": "上一部",
            disabled: !p.value,
            onClick: m[6] || (m[6] = Le((d) => Me(-1), ["stop"]))
          }, [
            ee(te(bn))
          ], 8, nf),
          o("button", {
            class: "edgeStep next chrome",
            inert: !_.value,
            "aria-label": "下一部",
            disabled: p.value === e.items.length - 1,
            onClick: m[7] || (m[7] = Le((d) => Me(1), ["stop"]))
          }, [
            ee(te(cn))
          ], 8, sf),
          ee(Wn, {
            name: X.value,
            mode: "out-in"
          }, {
            default: gn(() => [
              (y(), w("section", {
                class: "immersiveCaption chrome",
                key: G.value.url,
                inert: !_.value,
                "aria-live": "polite"
              }, [
                o("h1", null, R(D(G.value)), 1),
                ue.value ? (y(), w("p", of, R(ue.value), 1)) : ne("", !0),
                o("button", {
                  class: "enterWork",
                  onClick: x
                }, [
                  m[19] || (m[19] = o("i", null, null, -1)),
                  m[20] || (m[20] = o("span", null, "查看详情", -1)),
                  ee(te(bs))
                ])
              ], 8, lf))
            ]),
            _: 1
          }, 8, ["name"]),
          o("aside", {
            class: "immersiveChapter chrome",
            inert: !_.value
          }, [
            o("div", null, [
              o("strong", null, R(le(p.value + 1)), 1),
              o("span", null, "/ " + R(le(e.items.length)), 1)
            ]),
            o("footer", null, [
              o("button", {
                "aria-label": "上一部",
                disabled: !p.value,
                onClick: m[8] || (m[8] = (d) => Me(-1))
              }, [
                ee(te(bn))
              ], 8, af),
              o("button", {
                "aria-label": "下一部",
                disabled: p.value === e.items.length - 1,
                onClick: m[9] || (m[9] = (d) => Me(1))
              }, [
                ee(te(cn))
              ], 8, uf)
            ])
          ], 8, rf),
          o("footer", {
            class: "immersiveFooter chrome",
            inert: !_.value
          }, [
            o("span", df, "← → 作品　" + R(K.value.length > 1 ? "↑ ↓ 图片" : ""), 1),
            o("div", ff, [
              o("i", {
                style: Je({ width: (p.value + 1) / e.items.length * 100 + "%" })
              }, null, 4)
            ]),
            m[21] || (m[21] = o("div", { class: "immersiveHints" }, [
              o("span", null, [
                o("kbd", null, "H"),
                fe("隐藏界面")
              ]),
              o("span", null, [
                o("kbd", null, "M"),
                fe("静音")
              ]),
              o("span", null, [
                o("kbd", null, "Esc"),
                fe("返回")
              ])
            ], -1))
          ], 8, cf)
        ], 64)) : ne("", !0)
      ], 64)) : ne("", !0)
    ], 46, qd));
  }
}), vf = { class: "viewerTop" }, hf = { "aria-live": "polite" }, mf = ["disabled"], gf = { key: 1 }, yf = ["disabled"], bf = { class: "viewerBody" }, kf = { key: 0 }, wf = ["src", "alt"], _f = ["aria-current", "onClick"], xf = ["src", "alt"], $f = /* @__PURE__ */ zt({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ Z(), s = /* @__PURE__ */ Z(), l = /* @__PURE__ */ Z(), i = /* @__PURE__ */ Z(), r = /* @__PURE__ */ fn([]), a = /* @__PURE__ */ Z(0), u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), p = _e(() => r.value[a.value]), g = /* @__PURE__ */ Z(1), C = /* @__PURE__ */ Z(0), q = /* @__PURE__ */ Z(0);
    let z, N;
    function _() {
      g.value = 1, C.value = 0, q.value = 0, N = void 0;
    }
    function V(j, U) {
      const F = l.value, L = s.value;
      if (!F || !L) return;
      const ae = (me, le) => Math.sign(me) * Math.min(Math.abs(me), Math.max(0, le / 2));
      C.value = ae(j, F.clientWidth * g.value - L.clientWidth), q.value = ae(U, F.clientHeight * g.value - L.clientHeight);
    }
    function M(j, U) {
      if (!l.value?.naturalWidth || !s.value) return;
      const F = s.value.getBoundingClientRect(), L = U ? U.clientX - F.left - F.width / 2 : 0, ae = U ? U.clientY - F.top - F.height / 2 : 0, me = g.value;
      g.value = Math.max(1, Math.min(5, me + j)), V(L + (C.value - L) * g.value / me, ae + (q.value - ae) * g.value / me);
    }
    function G(j) {
      j.button || g.value === 1 || (s.value?.setPointerCapture(j.pointerId), N = { id: j.pointerId, x: j.clientX - C.value, y: j.clientY - q.value });
    }
    function D() {
      N = void 0;
    }
    function ue(j) {
      N?.id === j.pointerId && V(j.clientX - N.x, j.clientY - N.y);
    }
    async function J(j) {
      r.value.length && (a.value = (j + r.value.length) % r.value.length, _(), f.value = !1, z(a.value), await vt(), i.value?.children[a.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function re(j, U, F, L) {
      u.value = j, r.value = U, z = L, J(F), n.value?.showModal();
    }
    function K(j) {
      if (j.key === "ArrowLeft") J(a.value - 1);
      else if (j.key === "ArrowRight") J(a.value + 1);
      else if (j.key === "+" || j.key === "=") M(0.5);
      else if (j.key === "-") M(-0.5);
      else if (j.key === "0") _();
      else return;
      j.preventDefault();
    }
    return t({ open: re }), (j, U) => (y(), w("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Le(K, ["stop"]),
      onClose: U[8] || (U[8] = (F) => r.value = [])
    }, [
      o("div", vf, [
        o("strong", null, R(u.value), 1),
        o("small", hf, R(p.value?.label) + "　" + R(a.value + 1) + " / " + R(r.value.length), 1),
        o("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: U[0] || (U[0] = (F) => M(-0.5))
        }, [
          ee(te(pc))
        ], 8, mf),
        o("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: _
        }, [
          g.value === 1 ? (y(), Ge(te(lc), { key: 0 })) : (y(), w("span", gf, R(g.value) + "×", 1))
        ]),
        o("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: U[1] || (U[1] = (F) => M(0.5))
        }, [
          ee(te(fc))
        ], 8, yf),
        o("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: U[2] || (U[2] = (F) => n.value?.close())
        }, [
          ee(te(At))
        ])
      ]),
      o("div", bf, [
        r.value.length > 1 ? (y(), w("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: U[3] || (U[3] = (F) => J(a.value - 1))
        }, [
          ee(te(bn))
        ])) : ne("", !0),
        o("div", {
          ref_key: "stage",
          ref: s,
          class: qe(["stage", { magnified: g.value > 1 }]),
          onWheel: U[5] || (U[5] = Le((F) => M(F.deltaY < 0 ? 0.5 : -0.5, F), ["prevent"])),
          onDblclick: U[6] || (U[6] = (F) => g.value === 1 ? M(1, F) : _()),
          onPointerdown: G,
          onPointermove: ue,
          onLostpointercapture: D
        }, [
          f.value ? (y(), w("p", kf, "图片无法加载")) : p.value ? (y(), w("img", {
            ref_key: "image",
            ref: l,
            key: p.value.url,
            src: p.value.url,
            alt: p.value.label,
            draggable: "false",
            style: Je({ transform: "translate(" + C.value + "px," + q.value + "px) scale(" + g.value + ")" }),
            onError: U[4] || (U[4] = (F) => f.value = !0)
          }, null, 44, wf)) : ne("", !0)
        ], 34),
        r.value.length > 1 ? (y(), w("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: U[7] || (U[7] = (F) => J(a.value + 1))
        }, [
          ee(te(cn))
        ])) : ne("", !0)
      ]),
      r.value.length > 1 ? (y(), w("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (y(!0), w(ve, null, De(r.value, (F, L) => (y(), w("button", {
          key: L,
          "aria-current": a.value === L,
          onClick: (ae) => J(L)
        }, [
          o("img", {
            src: F.thumb,
            alt: F.label,
            loading: "lazy"
          }, null, 8, xf)
        ], 8, _f))), 128))
      ], 512)) : ne("", !0)
    ], 544));
  }
}), Cf = { class: "impHead" }, Sf = { key: 0 }, Mf = { key: 1 }, Ef = { key: 2 }, Tf = { key: 3 }, Af = { key: 4 }, Pf = { key: 5 }, Lf = ["disabled"], Of = { class: "impBody" }, If = { class: "impChoices" }, Rf = { class: "impIcon" }, Df = { class: "impIcon" }, jf = { class: "impIcon" }, Ff = {
  key: 0,
  class: "impError",
  role: "alert"
}, Nf = { class: "impProgress" }, Vf = { class: "impProgressTop" }, Hf = { class: "impBar" }, Bf = {
  key: 0,
  class: "impCurrentName"
}, zf = { class: "impRows" }, qf = { class: "impRowMain" }, Uf = {
  key: 0,
  class: "impBadge"
}, Wf = {
  key: 1,
  class: "impBadge warn"
}, Kf = { class: "impSummary" }, Gf = { key: 0 }, Jf = { key: 1 }, Yf = {
  key: 2,
  class: "impCheck"
}, Xf = { class: "impRows" }, Zf = ["onUpdate:modelValue", "aria-label"], Qf = { class: "impRowMain" }, ep = { class: "impPath" }, tp = {
  key: 0,
  class: "impError"
}, np = { class: "impFoot" }, sp = ["disabled"], lp = ["disabled"], ip = { class: "impProgress" }, op = { class: "impProgressTop" }, rp = { class: "impBar" }, ap = { class: "impGameMeta" }, up = { class: "impForm" }, cp = { class: "impCover" }, dp = { class: "impPreview" }, fp = ["src"], pp = { class: "impFields" }, vp = { class: "wide" }, hp = { class: "wide" }, mp = {
  key: 0,
  class: "impError",
  role: "alert"
}, gp = { class: "impFoot" }, yp = ["disabled"], bp = ["disabled"], kp = ["disabled"], wp = { class: "impProgress" }, _p = { class: "impProgressTop" }, xp = { class: "impBar" }, $p = { class: "impLead" }, Cp = { class: "impDone" }, Sp = { class: "impDoneIcon" }, Mp = { key: 0 }, Ep = { key: 1 }, Tp = /* @__PURE__ */ zt({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ Z(), l = /* @__PURE__ */ Z(), i = /* @__PURE__ */ Z("choose"), r = /* @__PURE__ */ Z("batch"), a = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z([]), f = /* @__PURE__ */ Z(0), p = /* @__PURE__ */ Z(""), g = /* @__PURE__ */ Z(""), C = /* @__PURE__ */ Z(!1), q = /* @__PURE__ */ Z(0), z = /* @__PURE__ */ Z(0), N = /* @__PURE__ */ Z(0), _ = /* @__PURE__ */ Z(!1), V = /* @__PURE__ */ Z(""), M = /* @__PURE__ */ Z(0), G = /* @__PURE__ */ Z(0), D = /* @__PURE__ */ Z("");
    let ue = 0;
    const J = /* @__PURE__ */ Ss({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), re = /* @__PURE__ */ Z(null), K = _e(() => u.value.filter(($) => $.state === "ready")), j = _e(() => u.value.filter(($) => $.state === "ready" && $.included)), U = _e(() => u.value.filter(($) => $.state === "ready" && $.included)), F = _e(() => U.value[M.value]), L = _e(() => u.value.filter(($) => $.state === "existing").length), ae = _e(() => u.value.filter(($) => $.state === "error").length), me = _e(() => u.value.length ? Math.round(f.value / u.value.length * 100) : 0), le = _e(() => j.value.length ? Math.round(G.value / j.value.length * 100) : 0);
    function X() {
      ue++, i.value = "choose", r.value = "batch", a.value = "", u.value = [], f.value = 0, p.value = "", g.value = "", C.value = !1, q.value = 0, z.value = 0, N.value = 0, _.value = !1, V.value = "", M.value = 0, G.value = 0, D.value = "", b();
    }
    function Q() {
      X(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function T($, c) {
      const m = await fetch("/api/import/" + $, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) }), d = await m.json().catch(() => ({ error: "请求失败" }));
      if (!m.ok) throw Error(d.error || "请求失败");
      return d;
    }
    const S = ($) => [...new Set($.split(/[\n,，、]/).map((c) => c.trim()).filter(Boolean))];
    async function B($) {
      if (n.desktop) {
        g.value = "";
        try {
          const c = await T("pick", { mode: $ });
          if (!c.path) return;
          if ($ === "root") {
            const m = await T("scan", { folder: c.path });
            if (!m.items.length) {
              g.value = m.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            r.value = "batch", a.value = m.root, u.value = m.items.map((d) => ({
              path: d.path,
              folder: d.folder,
              name: d.name,
              title_cn: d.title_cn,
              title_jp: d.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: d.id,
              registered: d.registered,
              state: d.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            r.value = "single", a.value = "", u.value = [{
              path: c.path,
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
          await ce();
        } catch (c) {
          g.value = c.message || String(c);
        }
      }
    }
    async function ce() {
      i.value = "probing", f.value = 0, p.value = "", g.value = "";
      const $ = ++ue, c = u.value;
      for (let m = 0; m < c.length; m++) {
        if ($ !== ue) return;
        const d = c[m];
        if (d.state === "existing") {
          f.value = m + 1;
          continue;
        }
        p.value = d.name || d.path;
        try {
          const H = await T("probe", { path: d.path });
          if ($ !== ue) return;
          Object.assign(d, H), d.state = H.registered ? "existing" : "ready", d.included = !H.registered && (!!H.exe || r.value === "single");
        } catch (H) {
          if ($ !== ue) return;
          d.state = "error", d.error = H.message, d.included = !1;
        }
        f.value = m + 1;
      }
      $ === ue && (p.value = "", r.value === "single" && c[0]?.state === "ready" ? Fe() : i.value = "detected");
    }
    function pe() {
      ue++, i.value = "choose", u.value = [], f.value = 0, p.value = "";
    }
    function Ce($) {
      K.value.forEach((c) => c.included = $);
    }
    function Fe() {
      U.value.length && (M.value = 0, Be(), D.value = "", i.value = "review");
    }
    function Be() {
      const $ = F.value;
      $ && (J.title_cn = $.title_cn || $.name, J.title_jp = $.title_jp || "", J.dev = "", J.release = "", J.genres = "", J.desc = "", D.value = "", b());
    }
    function Ie() {
      if (M.value + 1 >= U.value.length) {
        i.value = "done";
        return;
      }
      M.value++, Be();
    }
    function Se() {
      C.value || (z.value++, Ie());
    }
    function Ve() {
      const $ = { title_cn: J.title_cn.trim() };
      J.title_jp.trim() && ($.title_jp = J.title_jp.trim()), J.dev.trim() && ($.dev = J.dev.trim()), J.release.trim() && ($.release = J.release.trim()), J.desc.trim() && ($.desc = J.desc.trim());
      const c = S(J.genres);
      return c.length && ($.genres = c), $;
    }
    async function $e() {
      const $ = F.value;
      if (!(!$ || C.value)) {
        if (!J.title_cn.trim()) {
          D.value = "请填写收藏标题";
          return;
        }
        C.value = !0, D.value = "";
        try {
          const c = await T("confirm", {
            path: $.path,
            root: r.value === "batch" ? a.value : void 0,
            patch: Ve(),
            cover: re.value?.base64 || null
          });
          q.value++, _.value = !0, V.value = c.id, C.value = !1, Ie();
        } catch (c) {
          D.value = c.message || "导入失败", C.value = !1;
        }
      }
    }
    async function Me() {
      const $ = j.value;
      if (!$.length) return;
      i.value = "importing", G.value = 0, D.value = "", C.value = !0;
      let c = "";
      for (const m of $) {
        try {
          const d = await T("confirm", { path: m.path, root: r.value === "batch" ? a.value : void 0, patch: {} });
          q.value++, _.value = !0, c || (c = d.id);
        } catch {
          N.value++;
        }
        G.value++;
      }
      C.value = !1, V.value = c, i.value = "done";
    }
    function v($) {
      const c = $.target, m = c.files?.[0];
      if (!m) return;
      if (m.size > 8 * 1024 * 1024) {
        D.value = "封面请小于 8 MB", c.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(m.type)) {
        D.value = "请选择 PNG、JPEG 或 WebP 图片", c.value = "";
        return;
      }
      const d = new FileReader();
      d.onerror = () => {
        D.value = "读取封面失败";
      }, d.onload = () => {
        const H = String(d.result);
        re.value = { base64: H.split(",")[1], url: H, name: m.name }, D.value = "";
      }, d.readAsDataURL(m), c.value = "";
    }
    function b() {
      re.value = null, l.value && (l.value.value = "");
    }
    function E() {
      if (C.value) return;
      const $ = _.value;
      X(), _.value = $;
    }
    function W() {
      s.value?.close();
    }
    function h() {
      _.value && (_.value = !1, window.dispatchEvent(new CustomEvent("vault-imported", { detail: q.value === 1 ? V.value : null })));
    }
    function x($) {
      $.target !== s.value || C.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function I($) {
      return $ >= 1024 ? ($ / 1024).toFixed(1) + " GB" : $.toFixed($ >= 100 ? 0 : 1) + " MB";
    }
    function A($) {
      return $.folder || $.path;
    }
    return t({ open: Q }), ($, c) => (y(), w("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: h,
      onClick: x
    }, [
      o("div", Cf, [
        o("div", null, [
          c[14] || (c[14] = o("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (y(), w("small", Sf, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (y(), w("small", Mf, "选择要加入收藏的作品")) : i.value === "review" ? (y(), w("small", Ef, "确认作品资料，可只填标题")) : i.value === "importing" ? (y(), w("small", Tf, "正在写入收藏")) : i.value === "done" ? (y(), w("small", Af, "导入完成")) : (y(), w("small", Pf, "目录只读，资料保存在 GameVault"))
        ]),
        o("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: C.value,
          onClick: c[0] || (c[0] = (m) => s.value?.close())
        }, [
          ee(te(At))
        ], 8, Lf)
      ]),
      o("div", Of, [
        i.value === "choose" ? (y(), w(ve, { key: 0 }, [
          c[18] || (c[18] = o("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          o("div", If, [
            o("button", {
              type: "button",
              class: "impChoice primary",
              onClick: c[1] || (c[1] = (m) => B("root"))
            }, [
              o("span", Rf, [
                ee(te(Wu))
              ]),
              c[15] || (c[15] = o("span", null, [
                o("strong", null, "批量导入"),
                o("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              ee(te(Js))
            ]),
            o("button", {
              type: "button",
              class: "impChoice",
              onClick: c[2] || (c[2] = (m) => B("folder"))
            }, [
              o("span", Df, [
                ee(te(Cl))
              ]),
              c[16] || (c[16] = o("span", null, [
                o("strong", null, "选择单个游戏文件夹"),
                o("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              ee(te(Js))
            ]),
            o("button", {
              type: "button",
              class: "impChoice",
              onClick: c[3] || (c[3] = (m) => B("exe"))
            }, [
              o("span", jf, [
                ee(te(Wo))
              ]),
              c[17] || (c[17] = o("span", null, [
                o("strong", null, "选择 exe 可执行文件"),
                o("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              ee(te(Js))
            ])
          ]),
          g.value ? (y(), w("p", Ff, R(g.value), 1)) : ne("", !0)
        ], 64)) : i.value === "probing" ? (y(), w(ve, { key: 1 }, [
          o("div", Nf, [
            o("div", Vf, [
              o("span", null, "正在识别" + R(r.value === "batch" ? "游戏目录" : "游戏"), 1),
              o("b", null, R(f.value) + " / " + R(u.value.length), 1)
            ]),
            o("div", Hf, [
              o("i", {
                style: Je({ width: me.value + "%" })
              }, null, 4)
            ]),
            p.value ? (y(), w("p", Bf, [
              ee(te(vi), { class: "spin" }),
              o("span", null, R(p.value), 1)
            ])) : ne("", !0)
          ]),
          o("div", zf, [
            (y(!0), w(ve, null, De(u.value, (m) => (y(), w("div", {
              key: m.path,
              class: qe(["impRow", m.state])
            }, [
              o("div", qf, [
                o("strong", null, R(m.name || m.path), 1),
                o("small", null, R(m.state === "pending" ? "等待识别" : m.state === "existing" ? "已在收藏" : m.state === "error" ? "识别失败" : (m.exe_name || "未找到主程序") + (m.size_mb ? " · " + I(m.size_mb) : "")), 1)
              ]),
              m.state === "existing" ? (y(), w("span", Uf, "已有")) : m.state === "error" ? (y(), w("span", Wf, "失败")) : ne("", !0)
            ], 2))), 128))
          ]),
          o("div", { class: "impFoot" }, [
            o("button", {
              type: "button",
              onClick: pe
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (y(), w(ve, { key: 2 }, [
          o("div", Kf, [
            o("span", null, [
              o("b", null, R(u.value.length), 1),
              c[19] || (c[19] = fe(" 个文件夹", -1))
            ]),
            o("span", null, [
              o("b", null, R(K.value.length), 1),
              c[20] || (c[20] = fe(" 部待确认", -1))
            ]),
            L.value ? (y(), w("span", Gf, [
              o("b", null, R(L.value), 1),
              c[21] || (c[21] = fe(" 部已在收藏", -1))
            ])) : ne("", !0),
            ae.value ? (y(), w("span", Jf, [
              o("b", null, R(ae.value), 1),
              c[22] || (c[22] = fe(" 个失败", -1))
            ])) : ne("", !0),
            r.value === "batch" && K.value.length ? (y(), w("span", Yf, [
              o("button", {
                type: "button",
                onClick: c[4] || (c[4] = (m) => Ce(!0))
              }, "全选"),
              o("button", {
                type: "button",
                onClick: c[5] || (c[5] = (m) => Ce(!1))
              }, "全不选")
            ])) : ne("", !0)
          ]),
          o("div", Xf, [
            (y(!0), w(ve, null, De(u.value, (m) => (y(), w("label", {
              key: m.path,
              class: qe(["impRow", [m.state, { picked: m.included }]])
            }, [
              m.state === "ready" ? st((y(), w("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (d) => m.included = d,
                "aria-label": "选择 " + m.name
              }, null, 8, Zf)), [
                [Su, m.included]
              ]) : (y(), w("span", {
                key: 1,
                class: qe(["impBadge", { warn: m.state === "error" }])
              }, R(m.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              o("div", Qf, [
                o("strong", null, R(m.title_cn || m.name), 1),
                o("small", null, R(m.title_jp ? m.title_jp + " · " : "") + R(m.exe_name || (m.state === "error" ? m.error : "未找到主程序")) + R(m.size_mb ? " · " + I(m.size_mb) : ""), 1),
                o("small", ep, R(A(m)), 1)
              ])
            ], 2))), 128))
          ]),
          r.value === "single" && u.value[0]?.state === "existing" ? (y(), w("p", tp, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : ne("", !0),
          o("div", np, [
            o("button", {
              type: "button",
              onClick: E
            }, "重新选择"),
            c[23] || (c[23] = o("span", { class: "impSpacer" }, null, -1)),
            r.value === "batch" ? (y(), w("button", {
              key: 0,
              type: "button",
              disabled: !j.value.length,
              onClick: Me
            }, "全部直接导入（" + R(j.value.length) + "）", 9, sp)) : ne("", !0),
            o("button", {
              type: "button",
              class: "accent",
              disabled: !U.value.length,
              onClick: Fe
            }, "逐个确认导入（" + R(U.value.length) + "）", 9, lp)
          ])
        ], 64)) : i.value === "review" && F.value ? (y(), w(ve, { key: 3 }, [
          o("div", ip, [
            o("div", op, [
              c[24] || (c[24] = o("span", null, "逐个确认", -1)),
              o("b", null, R(M.value + 1) + " / " + R(U.value.length), 1)
            ]),
            o("div", rp, [
              o("i", {
                style: Je({ width: Math.round(M.value / U.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          o("div", ap, [
            o("strong", null, R(F.value.name), 1),
            o("small", null, R(A(F.value)), 1),
            o("small", null, R(F.value.exe_name ? "主程序 " + F.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + R(F.value.size_mb ? " · " + I(F.value.size_mb) : ""), 1)
          ]),
          o("div", up, [
            o("div", cp, [
              o("div", dp, [
                re.value ? (y(), w("img", {
                  key: 0,
                  src: re.value.url,
                  alt: "封面预览"
                }, null, 8, fp)) : (y(), w(ve, { key: 1 }, [
                  ee(te(Ko)),
                  c[25] || (c[25] = o("span", null, "可选封面", -1))
                ], 64))
              ]),
              o("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: c[6] || (c[6] = (m) => l.value?.click())
              }, R(re.value ? "更换封面" : "选择封面"), 1),
              re.value ? (y(), w("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: b
              }, "移除")) : ne("", !0),
              o("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: v
              }, null, 544),
              c[26] || (c[26] = o("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            o("div", pp, [
              o("label", null, [
                c[27] || (c[27] = fe("收藏标题", -1)),
                st(o("input", {
                  "onUpdate:modelValue": c[7] || (c[7] = (m) => J.title_cn = m),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [pt, J.title_cn]
                ])
              ]),
              o("label", null, [
                c[28] || (c[28] = fe("原文名", -1)),
                st(o("input", {
                  "onUpdate:modelValue": c[8] || (c[8] = (m) => J.title_jp = m),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [pt, J.title_jp]
                ])
              ]),
              o("label", null, [
                c[29] || (c[29] = fe("开发商", -1)),
                st(o("input", {
                  "onUpdate:modelValue": c[9] || (c[9] = (m) => J.dev = m),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [pt, J.dev]
                ])
              ]),
              o("label", null, [
                c[30] || (c[30] = fe("发售日期", -1)),
                st(o("input", {
                  "onUpdate:modelValue": c[10] || (c[10] = (m) => J.release = m),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [pt, J.release]
                ])
              ]),
              o("label", vp, [
                c[31] || (c[31] = fe("类型", -1)),
                st(o("input", {
                  "onUpdate:modelValue": c[11] || (c[11] = (m) => J.genres = m),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [pt, J.genres]
                ])
              ]),
              o("label", hp, [
                c[32] || (c[32] = fe("作品简介", -1)),
                st(o("textarea", {
                  "onUpdate:modelValue": c[12] || (c[12] = (m) => J.desc = m),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [pt, J.desc]
                ])
              ])
            ])
          ]),
          D.value ? (y(), w("p", mp, R(D.value), 1)) : ne("", !0),
          o("div", gp, [
            o("button", {
              type: "button",
              disabled: C.value,
              onClick: Se
            }, "跳过这部", 8, yp),
            c[33] || (c[33] = o("span", { class: "impSpacer" }, null, -1)),
            o("button", {
              type: "button",
              class: "impGhost",
              disabled: C.value,
              onClick: c[13] || (c[13] = (m) => i.value = "detected")
            }, "返回列表", 8, bp),
            o("button", {
              type: "button",
              class: "accent",
              disabled: C.value,
              onClick: $e
            }, R(C.value ? "导入中…" : "确认并导入"), 9, kp)
          ])
        ], 64)) : i.value === "importing" ? (y(), w(ve, { key: 4 }, [
          o("div", wp, [
            o("div", _p, [
              c[34] || (c[34] = o("span", null, "正在导入收藏", -1)),
              o("b", null, R(G.value) + " / " + R(j.value.length), 1)
            ]),
            o("div", xp, [
              o("i", {
                style: Je({ width: le.value + "%" })
              }, null, 4)
            ])
          ]),
          o("p", $p, [
            ee(te(vi), { class: "spin" }),
            c[35] || (c[35] = fe(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (y(), w(ve, { key: 5 }, [
          o("div", Cp, [
            o("span", Sp, [
              ee(te(hn))
            ]),
            o("h3", null, "已导入 " + R(q.value) + " 部作品", 1),
            z.value || N.value ? (y(), w("p", Mp, "跳过 " + R(z.value) + " 部" + R(N.value ? "，失败 " + N.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (y(), w("p", Ep, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          o("div", { class: "impFoot" }, [
            o("button", {
              type: "button",
              onClick: E
            }, "继续导入"),
            c[36] || (c[36] = o("span", { class: "impSpacer" }, null, -1)),
            o("button", {
              type: "button",
              class: "accent",
              onClick: W
            }, "完成")
          ])
        ], 64)) : ne("", !0)
      ])
    ], 544));
  }
});
function Ap(e, t) {
  let n, s, l = 0, i = 500, r = !1;
  const a = /* @__PURE__ */ new Map();
  function u() {
    if (r = !0, n) return;
    clearTimeout(s);
    const p = new WebSocket("ws://" + location.host + "/api/assistant/ws");
    n = p, p.onmessage = (g) => {
      const C = JSON.parse(g.data);
      if (C.type === "session" || C.type === "job") {
        i = 500, e(C);
        return;
      }
      const q = a.get(C.seq);
      q && (clearTimeout(q.timer), a.delete(C.seq), C.error ? q.reject(Error(C.error)) : q.resolve(C.result));
    }, p.onclose = () => {
      if (p === n) {
        n = null;
        for (const g of a.values())
          clearTimeout(g.timer), g.reject(Error("连接中断，正在恢复任务状态"));
        a.clear(), r && (t(), s = setTimeout(u, i), i = Math.min(i * 2, 1e4));
      }
    };
  }
  function f(p, g) {
    return n?.readyState !== WebSocket.OPEN ? null : new Promise((C, q) => {
      const z = ++l, N = setTimeout(() => {
        a.delete(z), q(Error("请求超时，请核对任务状态")), n?.close();
      }, 3e4);
      a.set(z, { resolve: C, reject: q, timer: N }), n.send(JSON.stringify({ seq: z, action: p, body: g }));
    });
  }
  return {
    connect: u,
    send: f,
    online: () => n?.readyState === WebSocket.OPEN,
    close() {
      r = !1, clearTimeout(s), n?.close();
    }
  };
}
const Pp = { class: "termHead" }, Lp = { class: "termWindowActions" }, Op = ["aria-label", "title"], Ip = { class: "termStatus" }, Rp = { class: "termLive" }, Dp = ["title"], jp = { class: "termScope" }, Fp = ["title"], Np = ["disabled"], Vp = ["disabled"], Hp = ["disabled"], Bp = ["disabled"], zp = {
  key: 0,
  class: "termBoot"
}, qp = {
  key: 1,
  class: "termSetup"
}, Up = {
  key: 2,
  class: "termError"
}, Wp = {
  key: 0,
  class: "termNotice"
}, Kp = {
  key: 1,
  class: "imageCandidates",
  open: ""
}, Gp = { class: "candidateGrid" }, Jp = ["href"], Yp = ["src"], Xp = ["href"], Zp = ["href"], Qp = {
  key: 2,
  class: "termNotice"
}, ev = {
  key: 3,
  class: "termProgress"
}, tv = {
  key: 4,
  class: "termNotice",
  title: "按当前模型公开单价估算，未计缓存折扣，仅供参考"
}, nv = {
  class: "termProgress",
  "aria-live": "polite"
}, sv = {
  key: 5,
  class: "termTrace"
}, lv = { key: 0 }, iv = { class: "termGlyph" }, ov = { class: "termDetail" }, rv = {
  key: 6,
  class: "termConfirm",
  role: "alert"
}, av = { key: 0 }, uv = ["disabled"], cv = ["disabled"], dv = {
  key: 7,
  class: "termError",
  role: "alert"
}, fv = {
  key: 8,
  class: "termDone"
}, pv = ["disabled", "onClick"], vv = ["disabled", "onClick"], hv = { key: 2 }, mv = {
  key: 3,
  class: "termHelp"
}, gv = {
  key: 4,
  class: "termNotice"
}, yv = {
  key: 5,
  class: "termError",
  role: "alert"
}, bv = { class: "termComposer" }, kv = {
  key: 0,
  class: "termMenu",
  role: "listbox",
  "aria-label": "命令"
}, wv = ["aria-selected", "onClick"], _v = { key: 0 }, xv = {
  key: 1,
  class: "pictureTag"
}, $v = { class: "termInput" }, Cv = ["disabled"], Sv = ["disabled", "title"], Mv = { class: "termHints" }, Ev = ["disabled"], Tv = ["disabled"], Av = /* @__PURE__ */ zt({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ Z(), r = /* @__PURE__ */ Z(), a = /* @__PURE__ */ Z(), u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(null), p = /* @__PURE__ */ Z();
    function g(P) {
      if (!(!P || $e.value || M.value)) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(P.type) || P.size > 6e6) {
          D.value = "请选择不超过 6 MB 的 PNG、JPEG 或 WebP 图片。", I();
          return;
        }
        f.value = P, D.value = "", ue.value = "", a.value?.focus();
      }
    }
    function C(P) {
      const O = P.clipboardData?.files[0];
      O && (P.preventDefault(), g(O));
    }
    function q(P) {
      return new Promise((O, se) => {
        const de = new FileReader();
        de.onload = () => O(String(de.result).split(",")[1]), de.onerror = () => se(Error("无法读取图片")), de.readAsDataURL(P);
      });
    }
    function z(P) {
      return P.steps.filter((O) => O.name === "image_search").flatMap((O) => (O.result?.candidates || []).filter((de) => /^https?:\/\//i.test(de.source) && /^https?:\/\//i.test(de.image))).slice(0, 8);
    }
    const N = /* @__PURE__ */ Z([]), _ = /* @__PURE__ */ Z({ configured: !1, has_key: !1, base_url: "", model: "" }), V = /* @__PURE__ */ Z(null), M = /* @__PURE__ */ Z(!1), G = /* @__PURE__ */ Z(!1), D = /* @__PURE__ */ Z(""), ue = /* @__PURE__ */ Z(""), J = /* @__PURE__ */ Z(!1), re = /* @__PURE__ */ Z(!1), K = /* @__PURE__ */ Z(0), j = /* @__PURE__ */ Z(""), U = /* @__PURE__ */ Z([]);
    let F = 0, L = null, ae = 0;
    const me = {
      "/scan": "只读识别所选目录或 EXE",
      "/import": "导入所选作品",
      "/missing": "查看收藏缺少哪些资料",
      "/new": "开始新对话",
      "/clear": "清屏，保留上下文",
      "/undo": "撤销最近任务的改动",
      "/model": "查看当前模型",
      "/help": "查看快捷键与命令"
    }, le = Object.keys(me), X = /* @__PURE__ */ Z(0), Q = /* @__PURE__ */ Z(!1), T = /* @__PURE__ */ Z(Math.min(23, Math.max(13, Number(localStorage.terminalFont) || 16))), S = _e(() => {
      const P = u.value.trim();
      return !Q.value && P.startsWith("/") && !le.includes(P) ? le.filter((O) => O.startsWith(P)) : [];
    });
    ht(u, () => {
      X.value = 0, Q.value = !1;
    }, { flush: "sync" });
    function B(P) {
      u.value = "", m(P);
    }
    function ce() {
      T.value = 16, localStorage.terminalFont = "16";
    }
    function pe(P) {
      if (!P.isComposing) {
        if (P.key === "Escape" && S.value.length) {
          P.preventDefault(), P.stopPropagation(), Q.value = !0;
          return;
        }
        !P.ctrlKey && !P.metaKey || (["=", "+", "-", "0"].includes(P.key) && (P.preventDefault(), P.stopPropagation(), T.value = P.key === "0" ? 16 : Math.max(13, Math.min(23, T.value + (P.key === "-" ? -1 : 1))), localStorage.terminalFont = String(T.value)), P.key.toLowerCase() === "c" && $e.value && !window.getSelection()?.toString() && (P.preventDefault(), P.stopPropagation(), ie()));
      }
    }
    const Ce = {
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
    function Fe(P) {
      if (!P || !P.calls) return "";
      const O = (Pe) => Math.max(0, Number(Pe) || 0), se = (Pe) => Pe >= 1e6 ? (Pe / 1e6).toFixed(2) + "M" : Pe >= 1e3 ? (Pe / 1e3).toFixed(Pe >= 1e5 ? 0 : 1) + "k" : String(Pe), de = [`输入 ${se(O(P.input_tokens))}`, `输出 ${se(O(P.output_tokens))}`];
      if (P.vision_calls && de.push("含视觉 " + P.vision_calls + " 次"), P.cost_known) {
        const Pe = O(P.cost_usd);
        de.push(`估算 $${Pe >= 0.01 ? Pe.toFixed(4) : Pe.toFixed(6)}`);
      }
      if (O(P.context_tokens) > 0 && O(P.context_limit) > 0) {
        const Pe = Math.min(100, Math.round(O(P.context_tokens) / O(P.context_limit) * 100));
        de.push(`上下文 ${Pe}% (${se(O(P.context_tokens))}/${se(O(P.context_limit))})`);
      } else O(P.context_tokens) > 0 && de.push(`本轮上下文 ${se(O(P.context_tokens))}`);
      return "模型用量：" + de.join(" · ");
    }
    function Be(P) {
      const O = P.steps.at(-1);
      if (!O) return "正在准备回复…";
      const se = [...P.steps].reverse().find((Xe) => Xe.status === "success");
      let de = "";
      if (se) {
        const Xe = se.result;
        if (se.name === "web_search" && Array.isArray(Xe)) de = "找到 " + Xe.length + " 条网页线索";
        else if (se.name === "web_fetch" && Xe?.title) de = (Xe.notice ? "读到页面标题" : "已阅读") + "《" + String(Xe.title).slice(0, 54) + "》";
        else if (se.name === "import_scan" && typeof Xe?.total == "number") de = "发现 " + Xe.total + " 个游戏目录";
        else if (se.name === "vault_missing") de = "已检查收藏资料";
        else if (se.name === "import_probe") de = Xe?.exe_name ? "找到主程序 " + Xe.exe_name : "暂未识别出主程序";
        else if (se.name === "import_confirm" && Array.isArray(Xe?.ids)) de = "已导入 " + Xe.ids.length + " 部作品";
        else if (se.name === "vault_card" && Xe?.dry_run) de = "已生成名片预览，尚未保存";
        else if (se.name === "find_game" && Array.isArray(Xe)) {
          const Sl = Xe.filter((Ml) => Ml && !Ml.error).length;
          de = Sl ? "找到 " + Sl + " 个候选作品" : "暂时没有匹配的作品";
        }
      }
      const Pe = O.status === "running" ? Ce[O.name] || "正在处理" + O.label : O.status === "error" ? "这一步没成功，正在检查原因" : "正在整理结果";
      return de ? de + "，" + Pe : Pe;
    }
    const Ie = /* @__PURE__ */ Z("");
    try {
      V.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      V.value = null;
    }
    const Se = _e(() => N.value.at(-1) || null), Ve = _e(() => N.value.slice(K.value));
    ht(() => !M.value && !["queued", "running", "needs_confirmation"].includes(Se.value?.status || ""), (P) => {
      P && i.value?.open && vt(() => a.value?.focus({ preventScroll: !0 }));
    });
    const $e = _e(() => !!Se.value && ["queued", "running", "needs_confirmation"].includes(Se.value.status)), Me = _e(() => V.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[V.value.kind] + " · " + V.value.path : "当前收藏");
    async function v(P, O) {
      if (O !== void 0) {
        const Pe = x.send(P, O);
        if (Pe) return Pe;
      }
      const se = await fetch("/api/assistant/" + P, O === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(O)
      }), de = await se.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!se.ok) throw Error(de.error || "助手请求失败");
      return de;
    }
    async function b() {
      try {
        _.value = await v("status");
      } catch (P) {
        D.value = P.message;
      }
    }
    function E(P) {
      Ie.value !== P.session_id && (U.value = P.jobs.flatMap((O) => O.messages.filter((se) => se.role === "user").map((se) => se.content)), F = U.value.length, j.value = ""), Ie.value = P.session_id, N.value = P.jobs, K.value = j.value ? N.value.findIndex((O) => O.id === j.value) + 1 : 0;
    }
    async function W() {
      const P = ae;
      try {
        const O = await v("session");
        ae === P && E(O), h(), await I();
      } catch (O) {
        D.value = O.message, h();
      }
    }
    function h() {
      L && clearTimeout(L), !x.online() && $e.value && (L = setTimeout(W, 1800));
    }
    const x = Ap((P) => {
      ae++, L && clearTimeout(L);
      const O = r.value, se = !O || O.scrollHeight - O.scrollTop - O.clientHeight < 72;
      P.type === "session" ? E(P) : P.job.session_id === Ie.value && A(P.job), !$e.value && Se.value?.changed.length && (re.value = !0, window.dispatchEvent(new Event("vault-changed"))), se && I();
    }, h);
    co(() => {
      x.close(), L && clearTimeout(L);
    });
    async function I() {
      await vt(), r.value?.scrollTo({ top: r.value.scrollHeight, behavior: "smooth" });
    }
    function A(P) {
      const O = N.value.findIndex((se) => se.id === P.id);
      O < 0 ? N.value.push(P) : N.value[O] = P;
    }
    async function $() {
      D.value = "", ue.value = "", i.value?.open || i.value?.showModal(), x.connect(), await Promise.all([b(), W()]), a.value?.focus();
    }
    function c() {
      j.value = Se.value?.id || "", K.value = N.value.length, J.value = !1, ue.value = "屏幕已清空；会话上下文仍保留。";
    }
    async function m(P) {
      if (P === "/new") {
        await d();
        return;
      }
      if (P === "/clear") {
        c();
        return;
      }
      if (P === "/help") {
        J.value = !J.value, await I();
        return;
      }
      if (P === "/model") {
        ue.value = _.value.configured ? `当前模型：${_.value.model} · ${_.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (P === "/undo") {
        await ke();
        return;
      }
      if (P.startsWith("/")) {
        if (!le.includes(P)) {
          ue.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(P) && !V.value) {
          ue.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!_.value.configured) {
        ue.value = "请先完成模型配置。";
        return;
      }
      const O = P;
      M.value = !0, D.value = "", ue.value = "", J.value = !1;
      try {
        const se = f.value ? await q(f.value) : void 0;
        await v("run", { message: O, session_id: Ie.value || void 0, scope: V.value, image: se }), f.value = null, x.online() || await W();
      } catch (se) {
        D.value = se.message;
      } finally {
        M.value = !1;
      }
    }
    async function d() {
      if (!($e.value || M.value)) {
        M.value = !0;
        try {
          E(await v("new", {})), f.value = null, u.value = "", U.value = [], F = 0, ue.value = "已开始新会话", D.value = "", J.value = !1, a.value?.focus();
        } catch (P) {
          D.value = P.message;
        } finally {
          M.value = !1;
        }
      }
    }
    async function H() {
      const P = u.value.trim() || (f.value ? "请识别这张截图中的游戏，给出线索，不要写入。" : "");
      if (!(!P || M.value || $e.value)) {
        if (S.value.length) {
          u.value = "", await m(S.value[X.value]);
          return;
        }
        U.value = [...U.value.filter((O) => O !== P), P].slice(-50), F = U.value.length, u.value = "", await m(P), $e.value || await I();
      }
    }
    async function ie() {
      if (Se.value) {
        M.value = !0, D.value = "";
        try {
          A(await v("stop", { id: Se.value.id })), ue.value = "已请求停止；当前网络请求结束后生效。";
        } catch (P) {
          D.value = P.message;
        } finally {
          M.value = !1;
        }
      }
    }
    async function ge(P) {
      if (!$e.value) {
        M.value = !0, D.value = "";
        try {
          await v("retry", { id: P.id }), x.online() || await W();
        } catch (O) {
          D.value = O.message;
        } finally {
          M.value = !1;
        }
      }
    }
    async function ye(P) {
      if (Se.value) {
        M.value = !0, D.value = "";
        try {
          A(await v("confirm", { id: Se.value.id, approved: P })), h();
        } catch (O) {
          D.value = O.message;
        } finally {
          M.value = !1;
        }
      }
    }
    async function ke(P = Se.value) {
      if (!$e.value) {
        if (!P || !P.changed.length) {
          ue.value = "这次任务没有可撤销的改动。";
          return;
        }
        if (window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
          M.value = !0, D.value = "";
          try {
            await v("undo", { id: P.id }), window.dispatchEvent(new Event("vault-changed")), re.value = !0, await W(), ue.value = "本次任务的已记录改动已撤销。";
          } catch (O) {
            D.value = O.message;
          } finally {
            M.value = !1;
          }
        }
      }
    }
    async function Y(P) {
      if (!(!s.desktop || $e.value)) {
        D.value = "", ue.value = "";
        try {
          const O = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: P }) }), se = await O.json();
          if (!O.ok) throw Error(se.error || "目录选择失败");
          if (!se.path) return;
          V.value = { path: se.path, kind: P }, localStorage.aiTerminalScope = JSON.stringify(V.value), ue.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (O) {
          D.value = O.message;
        }
      }
    }
    function k() {
      V.value = null, localStorage.removeItem("aiTerminalScope"), ue.value = "作用域已切换为当前收藏。";
    }
    function Ee() {
      i.value?.close(), l("configure");
    }
    function oe() {
      i.value?.close();
    }
    function xe() {
      f.value = null, re.value && (re.value = !1, window.dispatchEvent(new Event("vault-changed")));
    }
    function It(P) {
      P.target === i.value && oe();
    }
    function et(P) {
      if (!P.isComposing) {
        if (S.value.length && !P.shiftKey) {
          if (["ArrowDown", "ArrowUp"].includes(P.key)) {
            P.preventDefault(), X.value = (X.value + (P.key === "ArrowDown" ? 1 : -1) + S.value.length) % S.value.length, vt(() => i.value?.querySelector(".termMenu .chosen")?.scrollIntoView({ block: "nearest" }));
            return;
          }
          if (P.key === "Tab" || P.key === "Enter") {
            P.preventDefault(), B(S.value[X.value]);
            return;
          }
        }
        if (P.ctrlKey && P.key.toLowerCase() === "c") {
          if (a.value?.selectionStart !== a.value?.selectionEnd || window.getSelection()?.toString()) return;
          P.preventDefault(), $e.value ? ie() : u.value && (u.value = "");
          return;
        }
        if (P.ctrlKey && P.key.toLowerCase() === "l") {
          P.preventDefault(), u.value = "", c();
          return;
        }
        if (P.key === "Enter" && !P.shiftKey) {
          P.preventDefault(), H();
          return;
        }
        if (P.key !== "Tab" && !u.value.includes(`
`)) {
          if (P.key === "ArrowUp" && !P.shiftKey) {
            P.preventDefault(), F = Math.max(0, F - 1), u.value = U.value[F] || "";
            return;
          }
          P.key === "ArrowDown" && !P.shiftKey && (P.preventDefault(), F = Math.min(U.value.length, F + 1), u.value = U.value[F] || "");
        }
      }
    }
    function ot(P) {
      return P == null || P === "" ? "—" : typeof P == "string" ? P : JSON.stringify(P, null, 2);
    }
    return t({ open: $ }), (P, O) => (y(), w("dialog", {
      ref_key: "dialog",
      ref: i,
      class: qe(["assistant terminalPanel", { expanded: G.value }]),
      onDragover: O[11] || (O[11] = Le(() => {
      }, ["prevent"])),
      onDrop: O[12] || (O[12] = Le((se) => g(se.dataTransfer?.files[0]), ["prevent"])),
      style: Je({ "--term-size": T.value + "px" }),
      onKeydownCapture: pe,
      "aria-label": "AI 收藏任务终端",
      onClose: xe,
      onCancel: Le(oe, ["prevent"]),
      onClick: It
    }, [
      o("header", Pp, [
        o("div", null, [
          o("h2", null, [
            ee(te(Zo)),
            O[13] || (O[13] = fe("GAMEVAULT ", -1)),
            O[14] || (O[14] = o("span", null, "/ AGENT", -1))
          ]),
          O[15] || (O[15] = o("small", null, "输入 / 查看命令 · Ctrl 加减键调整字号", -1))
        ]),
        o("div", Lp, [
          o("button", {
            class: "termFont",
            title: "重置字号 Ctrl+0",
            onClick: ce
          }, R(T.value) + "px", 1),
          o("button", {
            type: "button",
            "aria-label": G.value ? "退出全屏" : "全屏终端",
            title: G.value ? "退出全屏" : "全屏终端",
            onClick: O[0] || (O[0] = (se) => G.value = !G.value)
          }, [
            G.value ? (y(), Ge(te(Qu), { key: 0 })) : (y(), Ge(te(Zu), { key: 1 }))
          ], 8, Op),
          o("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: oe
          }, [
            ee(te(At))
          ])
        ])
      ]),
      o("div", Ip, [
        o("span", Rp, [
          O[16] || (O[16] = o("i", null, null, -1)),
          fe(R(_.value.model || "未配置模型"), 1)
        ]),
        o("span", null, R(e.count) + " 项收藏", 1),
        o("span", {
          class: "termRuntime",
          title: _.value.runtime?.name + " " + (_.value.runtime?.version || "")
        }, "/new 新对话", 8, Dp)
      ]),
      o("div", jp, [
        o("div", null, [
          O[17] || (O[17] = o("small", null, "SCOPE", -1)),
          o("span", { title: Me.value }, R(Me.value), 9, Fp)
        ]),
        o("button", {
          type: "button",
          disabled: !e.desktop || $e.value,
          title: "选择单个游戏目录",
          onClick: O[1] || (O[1] = (se) => Y("folder"))
        }, [
          ee(te(Cl)),
          O[18] || (O[18] = fe("选择目录", -1))
        ], 8, Np),
        o("button", {
          type: "button",
          disabled: !e.desktop || $e.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: O[2] || (O[2] = (se) => Y("root"))
        }, "批量根目录", 8, Vp),
        o("button", {
          type: "button",
          disabled: !e.desktop || $e.value,
          onClick: O[3] || (O[3] = (se) => Y("exe"))
        }, [
          ee(te(Wo)),
          O[19] || (O[19] = fe("选择 EXE", -1))
        ], 8, Hp),
        V.value ? (y(), w("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          disabled: $e.value,
          title: "清除目录作用域",
          onClick: k
        }, [
          ee(te(At))
        ], 8, Bp)) : ne("", !0)
      ]),
      o("section", {
        ref_key: "terminal",
        ref: r,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        !Ve.value.length && _.value.configured && !ue.value ? (y(), w("div", zp, [...O[20] || (O[20] = [
          o("span", null, "想找哪部游戏？", -1),
          o("span", null, "可以直接描述你记得的线索，或选个目录让我看看。", -1)
        ])])) : ne("", !0),
        _.value.configured ? ne("", !0) : (y(), w("div", qp, [
          O[22] || (O[22] = o("p", null, [
            o("span", null, "!"),
            fe(" 先连接一个模型")
          ], -1)),
          O[23] || (O[23] = o("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。", -1)),
          o("button", {
            type: "button",
            onClick: Ee
          }, [
            O[21] || (O[21] = fe("打开模型设置", -1)),
            ee(te(cn))
          ])
        ])),
        _.value.runtime && !_.value.runtime.available ? (y(), w("div", Up, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : ne("", !0),
        (y(!0), w(ve, null, De(Ve.value, (se) => (y(), w(ve, {
          key: se.id
        }, [
          (y(!0), w(ve, null, De(se.messages.filter((de) => de.role === "user"), (de, Pe) => (y(), w("div", {
            key: "u" + Pe,
            class: "termUser"
          }, [
            O[24] || (O[24] = o("span", null, "›", -1)),
            o("pre", null, R(de.content), 1)
          ]))), 128)),
          se.has_image ? (y(), w("p", Wp, "附图 · 原图未保存在对话中")) : ne("", !0),
          z(se).length ? (y(), w("details", Kp, [
            o("summary", null, R(z(se).length) + " 张候选图片 · 点击图片查看出处", 1),
            o("div", Gp, [
              (y(!0), w(ve, null, De(z(se), (de, Pe) => (y(), w("figure", {
                key: Pe,
                class: "candidateCard"
              }, [
                o("a", {
                  href: de.source,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, [
                  o("img", {
                    src: "/api/assistant/image?url=" + encodeURIComponent(de.image),
                    loading: "lazy",
                    referrerpolicy: "no-referrer",
                    alt: ""
                  }, null, 8, Yp)
                ], 8, Jp),
                o("figcaption", null, [
                  o("a", {
                    href: de.source,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, R(de.title || "来源页") + " ↗", 9, Xp),
                  o("a", {
                    href: de.image,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, "原图 ↗", 8, Zp)
                ])
              ]))), 128))
            ])
          ])) : ne("", !0),
          se.compacted ? (y(), w("p", Qp, R(se.compacted === "restored" ? "已恢复上次对话摘要，可继续追问。" : "对话较长，已保留最近几轮问答节选。"), 1)) : ne("", !0),
          ["queued", "running"].includes(se.status) ? (y(), w("p", ev, R(Be(se)), 1)) : ne("", !0),
          Fe(se.usage) ? (y(), w("p", tv, R(Fe(se.usage)), 1)) : ne("", !0),
          o("div", nv, [
            (y(!0), w(ve, null, De(se.messages.filter((de) => de.role === "progress"), (de, Pe) => (y(), w("p", {
              key: Pe,
              class: qe({ failed: de.failure })
            }, R(de.content), 3))), 128))
          ]),
          se.steps.length ? (y(), w("details", sv, [
            o("summary", null, [
              fe(R(se.steps.length) + " 步操作", 1),
              se.steps.some((de) => de.status === "error") ? (y(), w("span", lv, " · " + R(se.steps.filter((de) => de.status === "error").length) + " 步未成功", 1)) : ne("", !0)
            ]),
            (y(!0), w(ve, null, De(se.steps, (de, Pe) => (y(), w("details", {
              key: se.id + "s" + Pe,
              class: qe(["termStep", de.status])
            }, [
              o("summary", null, [
                o("span", iv, R(de.status === "success" ? "✓" : de.status === "error" ? "✗" : de.status === "waiting" ? "!" : "●"), 1),
                o("b", null, R(de.label), 1),
                o("small", null, R(de.summary), 1)
              ]),
              o("div", ov, [
                O[25] || (O[25] = o("label", null, "工具", -1)),
                o("pre", null, R(de.name), 1),
                O[26] || (O[26] = o("label", null, "调用参数", -1)),
                o("pre", null, R(ot(de.arguments)), 1),
                O[27] || (O[27] = o("label", null, "返回结果", -1)),
                o("pre", null, R(ot(de.result)), 1)
              ])
            ], 2))), 128))
          ])) : ne("", !0),
          se.status === "needs_confirmation" && se.confirmation ? (y(), w("div", rv, [
            O[28] || (O[28] = o("strong", null, "需要确认 [Y/n]", -1)),
            o("p", null, R(se.confirmation.summary), 1),
            se.confirmation.details?.service ? (y(), w("pre", av, R(ot(se.confirmation.details)), 1)) : ne("", !0),
            o("div", null, [
              o("button", {
                type: "button",
                disabled: M.value,
                onClick: O[4] || (O[4] = (de) => ye(!0))
              }, "Y / 批准", 8, uv),
              o("button", {
                type: "button",
                disabled: M.value,
                onClick: O[5] || (O[5] = (de) => ye(!1))
              }, "n / 拒绝", 8, cv)
            ])
          ])) : ne("", !0),
          (y(!0), w(ve, null, De(se.messages.filter((de) => de.role === "assistant"), (de, Pe) => (y(), w("div", {
            key: "a" + Pe,
            class: "termAnswer"
          }, [
            O[29] || (O[29] = o("span", null, "✓", -1)),
            o("pre", null, R(de.content), 1)
          ]))), 128)),
          se.error ? (y(), w("p", dv, "✗ " + R(se.error), 1)) : ne("", !0),
          ["completed", "error", "stopped"].includes(se.status) && (se.changed.length || se.status !== "completed") ? (y(), w("div", fv, [
            se.status !== "completed" && !se.has_image ? (y(), w("button", {
              key: 0,
              type: "button",
              disabled: M.value,
              onClick: (de) => ge(se)
            }, [
              ee(te(Yo)),
              O[30] || (O[30] = fe("重试", -1))
            ], 8, pv)) : ne("", !0),
            se.changed.length ? (y(), w("button", {
              key: 1,
              type: "button",
              disabled: M.value,
              onClick: (de) => ke(se)
            }, [
              ee(te(uc)),
              O[31] || (O[31] = fe("撤销本次任务", -1))
            ], 8, vv)) : ne("", !0),
            se.changed.length ? (y(), w("span", hv, R(se.changed.length) + " 项变更已记录", 1)) : ne("", !0)
          ])) : ne("", !0)
        ], 64))), 128)),
        J.value ? (y(), w("div", mv, [
          (y(!0), w(ve, null, De(te(le), (se) => (y(), w("p", { key: se }, [
            fe(R(se), 1),
            o("span", null, R(me[se]), 1)
          ]))), 128)),
          O[32] || (O[32] = o("p", null, [
            fe("Ctrl+L"),
            o("span", null, "清屏"),
            fe("　Ctrl+0"),
            o("span", null, "重置字号")
          ], -1))
        ])) : ne("", !0),
        ue.value ? (y(), w("p", gv, R(ue.value), 1)) : ne("", !0),
        D.value ? (y(), w("p", yv, "✗ " + R(D.value), 1)) : ne("", !0)
      ], 512),
      o("div", bv, [
        S.value.length ? (y(), w("div", kv, [
          (y(!0), w(ve, null, De(S.value, (se, de) => (y(), w("button", {
            key: se,
            type: "button",
            role: "option",
            "aria-selected": de === X.value,
            class: qe({ chosen: de === X.value }),
            onMousedown: O[6] || (O[6] = Le(() => {
            }, ["prevent"])),
            onClick: (Pe) => B(se)
          }, [
            o("b", null, R(se), 1),
            o("span", null, R(me[se]), 1),
            X.value === de ? (y(), w("small", _v, "Tab")) : ne("", !0)
          ], 42, wv))), 128))
        ])) : ne("", !0),
        f.value ? (y(), w("div", xv, [
          o("span", null, R(f.value.name) + " · 由当前模型识别", 1),
          o("button", {
            type: "button",
            "aria-label": "移除截图",
            onClick: O[7] || (O[7] = (se) => f.value = null)
          }, [
            ee(te(At))
          ])
        ])) : ne("", !0),
        o("input", {
          ref_key: "picker",
          ref: p,
          type: "file",
          accept: "image/jpeg,image/png,image/webp",
          hidden: "",
          onChange: O[8] || (O[8] = (se) => {
            g(p.value?.files?.[0]), p.value && (p.value.value = "");
          })
        }, null, 544),
        o("div", $v, [
          O[33] || (O[33] = o("span", null, "›", -1)),
          st(o("textarea", {
            onPaste: C,
            ref_key: "input",
            ref: a,
            "onUpdate:modelValue": O[9] || (O[9] = (se) => u.value = se),
            rows: "1",
            maxlength: "12000",
            disabled: !_.value.configured || $e.value || M.value,
            "aria-label": "任务终端输入",
            placeholder: "直接提问，或输入 / 选择命令",
            onKeydown: et
          }, null, 40, Cv), [
            [pt, u.value]
          ]),
          _.value.configured ? (y(), w("button", {
            key: 0,
            class: "attachShot",
            type: "button",
            disabled: $e.value || M.value,
            title: _.value.vision_model ? "附加截图，也可粘贴" : "设置截图识别",
            "aria-label": "附加截图",
            onClick: O[10] || (O[10] = (se) => _.value.vision_model ? p.value?.click() : Ee())
          }, [
            ee(te(Ko))
          ], 8, Sv)) : ne("", !0)
        ]),
        o("div", Mv, [
          o("span", null, R($e.value ? "Ctrl+C 停止" : S.value.length ? "↑↓ 选择 · Tab 补全 · Esc 收起" : "Enter 发送 · Shift+Enter 换行 · ↑↓ 历史"), 1),
          $e.value ? (y(), w("button", {
            key: 0,
            type: "button",
            disabled: M.value,
            onClick: ie
          }, [
            ee(te(Xo)),
            O[34] || (O[34] = fe("停止", -1))
          ], 8, Ev)) : (y(), w("button", {
            key: 1,
            type: "button",
            disabled: !u.value.trim() && !f.value || M.value || !_.value.configured,
            onClick: H
          }, [
            O[35] || (O[35] = fe("发送", -1)),
            ee(te(hn))
          ], 8, Tv))
        ]),
        O[36] || (O[36] = o("small", null, "对话和工具结果会发送给所选模型。游戏目录只读。", -1))
      ])
    ], 38));
  }
}), Qo = matchMedia("(prefers-reduced-motion: reduce)"), er = () => !Qo.matches && !document.documentElement.classList.contains("masked"), Xs = /* @__PURE__ */ new WeakMap();
function Pv(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Xs.has(e)) return Xs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let a = 0; a < s.length; a += 4) {
    const u = s.subarray(a, a + 3), f = Math.max(...u), p = (f - Math.min(...u)) * s[a + 3];
    f < 45 || !p || (i += p, u.forEach((g, C) => l[C] += p * g));
  }
  const r = i ? l.map((a) => Math.round(32 + a * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Xs.set(e, r), r;
}
function Lv(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!er() || i.pointerType === "touch") return l();
    const r = i.target.closest(".game"), a = r?.querySelector(".box");
    if (!a) return l();
    if (n !== a) {
      l(), n = a;
      const u = Pv(a.querySelector(":scope > img"));
      a.style.setProperty("--light", u), t.style.backgroundColor = "rgb(" + u + ")", a.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const u = r.getBoundingClientRect(), f = (C) => Math.min(1, Math.max(0, C)), p = f((i.clientX - u.left) / u.width), g = f((i.clientY - u.top) / a.offsetHeight);
      a.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), a.style.setProperty("--tiltY", (p - 0.5) * 6 + "deg"), a.style.setProperty("--spot", p * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (u.left + u.width / 2) + "px," + (u.top + a.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), Qo.addEventListener("change", l);
}
let Cn;
function hi(e, t, n = !1) {
  const s = !!Cn;
  if (Cn?.(), s || !er() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const r = i.getBoundingClientRect();
  if (r.bottom < 0 || r.top >= innerHeight || !r.height) return;
  const a = l.parentElement;
  a.classList.add("landing");
  const u = l.getBoundingClientRect();
  if (a.classList.remove("landing"), u.bottom < 0 || u.top > innerHeight || !u.width || !r.width) return;
  const f = l.naturalWidth / l.naturalHeight, p = (D) => Math.min(D.width, D.height * f), g = p(u) / p(r);
  if (!Number.isFinite(g) || !g) return;
  const C = u.left + u.width / 2 - r.left - r.width / 2, q = u.top + u.height / 2 - r.top - r.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const D = l.cloneNode();
    D.alt = "", D.loading = "eager", i.after(D), i.decode().then(() => D.remove(), () => D.remove());
  }
  const z = (i.naturalWidth ? i : l).cloneNode();
  z.decoding = "sync", z.className = "flyingCover", z.alt = "", z.loading = "eager", Object.assign(z.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(z);
  const N = [{ transform: "translate(" + C + "px," + q + "px) scale(" + g + ")" }, { transform: "none" }], _ = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, V = z.animate(n ? N.reverse() : N, _);
  a.classList.add("landing");
  const M = n ? l : i.parentElement;
  M.style.visibility = "hidden";
  function G() {
    Cn === G && (Cn = null, M.style.removeProperty("visibility"), z.remove(), a.classList.remove("landing"), window.removeEventListener("resize", G), t.removeEventListener("scroll", G), t.removeEventListener("close", G));
  }
  Cn = G, window.addEventListener("resize", G), n || (t.addEventListener("scroll", G), t.addEventListener("close", G)), V.finished.then(G, G);
}
const mi = (e) => document.getElementById(e), tr = {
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
}, nr = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), gi = [...nr], yi = Object.keys(tr).filter((e) => !nr.has(e)), bi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, ki = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Ov = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Zs = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Iv({ api: e, esc: t, series: n, meta: s, studios: l, href: i, refresh: r }) {
  const a = mi("editor");
  function u(f = null, p = !1) {
    const g = { ...f, aliases: f?.own_aliases || [], developers: f?.developers || [f?.dev || ""], publishers: f?.publishers || [f?.publisher || ""] }, C = (K, j) => '<option value="">未指定</option>' + K.map(([U, F]) => '<option value="' + t(U) + '" ' + (U === j ? "selected" : "") + ">" + t(F) + "</option>").join(""), q = (K, j) => K === "series_id" ? '<select name="series_id">' + C(n.map((U) => [U.id, U.name || U.id]), j) + "</select>" : K === "lookup_id" ? '<select name="lookup_id">' + C(s.lookup_ids.map((U) => [U, U]), j) + "</select>" : ki.has(K) || ["desc", "notes"].includes(K) ? '<textarea rows="' + (K === "desc" ? 4 : 2) + '" name="' + K + '">' + t(Array.isArray(j) ? j.join(`
`) : j) + "</textarea>" : '<input name="' + K + '" value="' + t(j) + '" ' + (K === "title_cn" ? "required" : "") + ">", z = (K) => '<div><label for="edit-' + K + '">' + tr[K] + "</label>" + q(K, g[K]).replace(" name=", ' id="edit-' + K + '" name=') + "</div>";
    let N = f?.assets?.cover ? "/img?id=" + encodeURIComponent(f.id) + "&f=" + encodeURIComponent(f.assets.cover) : "";
    a.innerHTML = '<form><div class="row"><h2>' + (f ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + gi.map(z).join("") + "</div></div>" + (f ? '<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div><div class="galleryGrid"></div><input type="file" hidden id="replaceShot" accept="image/png,image/jpeg,image/webp"><small>拖动调整顺序。图片操作立即保存，可撤销；移出画廊会保留已设为封面的图片。</small></div>' : "") + '<details class="extra"><summary>更多字段</summary><div class="formGrid">' + yi.map(z).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(bi).map(([K, j]) => "<label>" + j + '<input type="url" name="url-' + K + '" value="' + t(f?.links?.[K]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const _ = a.querySelector("form"), V = _.elements.cover, M = _.querySelector(".preview"), G = _.querySelector(".revert");
    function D(K) {
      if (M.textContent = "暂无封面", !K) return;
      const j = new Image();
      j.alt = "封面预览", j.src = K, M.replaceChildren(j);
    }
    if (D(N), G.onclick = () => {
      V.value = "", G.hidden = !0, _.querySelector("output").textContent = "", D(N);
    }, V.onchange = async () => {
      const K = V.files[0];
      if (!K) return G.click();
      try {
        const j = await Zs(K);
        if (V.files[0] !== K) return;
        D("data:" + K.type + ";base64," + j), G.hidden = !1, _.querySelector("output").textContent = "";
      } catch (j) {
        G.click(), _.querySelector("output").textContent = j.message;
      }
    }, f && _.querySelector(".galleryEdit")) {
      let Q = function(S, B) {
        const ce = [...L.shots];
        S === B || S < 0 || S >= ce.length || B < 0 || B >= ce.length || (ce.splice(B, 0, ce.splice(S, 1)[0]), X({ order: ce }));
      }, T = function() {
        j.innerHTML = (L.shots || []).map((S, B) => '<figure draggable="true" data-index="' + B + '"><img draggable="false" loading="lazy" alt="截图 ' + (B + 1) + '" src="' + t(le(S)) + '"><figcaption><button type="button" data-act="cover" ' + (L.cover === S ? "disabled>当前封面" : ">设为封面") + '</button><button type="button" data-act="replace">替换</button><button type="button" data-act="remove">移出</button></figcaption><div class="moveShot"><button type="button" aria-label="前移" data-act="left" ' + (B ? "" : "disabled") + '>←</button><button type="button" aria-label="后移" data-act="right" ' + (B === L.shots.length - 1 ? "disabled" : "") + ">→</button></div></figure>").join("");
      };
      var J = Q, re = T;
      const K = _.querySelector("output"), j = _.querySelector(".galleryGrid"), U = _.querySelector("#replaceShot");
      let F = f.revision, L = f.assets || {}, ae, me;
      const le = (S) => "/img?id=" + encodeURIComponent(f.id) + "&f=" + encodeURIComponent(S) + "&v=" + F, X = async (S) => {
        if (!_.dataset.writing) {
          _.dataset.writing = "1", K.textContent = "正在保存…";
          try {
            const B = await e("gallery", { id: f.id, expected: F, ...S });
            F = B.revision, L = B.assets, f = { ...f, revision: F, assets: L }, N = L.cover ? le(L.cover) : "", (S.cover || !V.files.length) && G.click(), T(), K.textContent = "图片已保存", window.dispatchEvent(new Event("vault-changed"));
          } catch (B) {
            K.textContent = B.message;
          } finally {
            delete _.dataset.writing;
          }
        }
      };
      T(), j.onclick = (S) => {
        const B = S.target.closest("button")?.dataset.act;
        if (!B) return;
        const ce = Number(S.target.closest("figure").dataset.index), pe = L.shots[ce];
        B === "cover" && X({ cover: pe }), B === "remove" && confirm("从画廊移出这张截图？") && X({ remove: [pe] }), B === "replace" && (ae = pe, U.click()), (B === "left" || B === "right") && Q(ce, ce + (B === "left" ? -1 : 1));
      }, j.ondragstart = (S) => {
        me = Number(S.target.closest("figure").dataset.index), S.dataTransfer.setData("text/plain", String(me));
      }, j.ondragend = () => {
        me = null;
      }, j.ondragover = (S) => {
        me != null && S.preventDefault();
      }, j.ondrop = (S) => {
        S.preventDefault();
        const B = S.target.closest("figure");
        me != null && B && Q(me, Number(B.dataset.index));
      }, U.onchange = _.querySelector("#galleryAdd").onchange = async (S) => {
        const B = Array.from(S.target.files);
        if (S.target.value = "", !!B.length)
          try {
            if (B.length > 16 || B.reduce((pe, Ce) => pe + Ce.size, 0) > 44e6) throw Error("请分批添加，每批最多 16 张、总计 44 MB");
            const ce = await Promise.all(B.map(Zs));
            await X(S.target === U ? { add: ce, replace: ae } : { add: ce });
          } catch (ce) {
            K.textContent = ce.message;
          }
      };
    }
    const ue = new FormData(_);
    _.onsubmit = async (K) => {
      if (K.preventDefault(), _.dataset.writing) return;
      const j = _.querySelector(".accent");
      j.disabled = !0;
      const U = new FormData(_), F = {};
      try {
        for (const le of [...gi, ...yi]) {
          const X = U.get(le).trim();
          X !== ue.get(le).trim() && (F[le] = ki.has(le) ? Ov(X) : X);
        }
        if ("developers" in F) {
          F.dev = F.developers.join(", "), F.studio_id = null;
          const le = F.developers[0], X = l.filter((Q) => !Q.id.startsWith("name-") && le && [Q.id, Q.name_cn, Q.name_jp, ...Q.aliases || []].includes(le));
          X.length === 1 && (F.studio_id = X[0].id);
        }
        "publishers" in F && (F.publisher = F.publishers.join(", "));
        for (const le of Object.keys(bi)) {
          const X = "url-" + le;
          ue.get(X) !== U.get(X) && ((F.links ??= {})[le] = U.get(X).trim());
        }
        const L = U.get("cover"), ae = await e("card", {
          action: f ? "edit" : "create",
          id: f?.id,
          expected: f?.revision,
          patch: F,
          cover: L.size ? await Zs(L) : null
        });
        a.close(), await r(!0);
        const me = i("game", ae.id);
        location.hash !== me && (location.hash = me);
      } catch (L) {
        _.querySelector("output").textContent = L.message, j.disabled = !1;
      }
    }, a.showModal(), a.scrollTop = 0, p && _.querySelector(".galleryEdit")?.scrollIntoView({ block: "start" });
  }
  return mi("addCard").onclick = () => u(), u;
}
const Qs = new URLSearchParams(location.search).has("desktop"), ze = (e) => document.getElementById(e), ls = encodeURIComponent, Re = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), gt = (e, t) => (e || []).map(t).join(""), Rv = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${Re(e)}">${Re(t)} ↗</a>` : "";
async function _t(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Dv(e) {
  const t = () => Promise.all("cards studios series groups meta".split(" ").map((h) => _t(h)));
  let n = (await _t("changes").catch(() => null))?.stamp, [s, l, i, r, a] = await t(), u = (h) => new Map(h.map((x) => [x.id, x])), f = u(s), p = u(l);
  const g = (h) => h.name_cn || h.name || h.name_jp || h.title_cn || h.id, C = (h) => p.get(h.studio_id), q = (h) => C(h) ? g(C(h)) : h.dev, z = (h, x) => "#/" + h + "/" + ls(x), N = Iv({ api: _t, esc: Re, series: i, meta: a, studios: l, href: z, refresh: B }), _ = (h, x, I) => "/" + (I ? "thumb" : "img") + "?id=" + ls(h.id) + "&f=" + ls(x) + "&v=" + ls(h.revision || n), V = (h, x = !0) => h?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${Re(g(h))}" src="${_(h, x ? h.thumbs.cover : h.assets.cover, x)}">` : "", M = ze("search"), G = ze("grid"), D = ze("detail"), ue = ze("options");
  let J = "", re = "", K = "#/", j = [], U = 0, F;
  Lv(G);
  let L = [], ae, me;
  function le() {
    const h = new Set(L.filter((A) => A.checked).map((A) => JSON.stringify([A.name, A.value]))), x = a.facets;
    me = l.filter((A) => !A.id.startsWith("name-"));
    const I = { 状态: ["收藏中", "全部", "待确认"], 语言: x.langs, 平台: x.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: x.genres, 厂商: me.map((A) => A.id) };
    ue.innerHTML = gt(Object.entries(I), ([A, $]) => `<h3>${A}</h3>` + gt($, (c, m) => `<label><input type="${["状态", "评分"].includes(A) ? "radio" : "checkbox"}" name="${A}" value="${Re(c)}" ${A === "状态" && !m ? "checked" : ""}>${Re(A === "厂商" ? g(p.get(c)) + " · " + p.get(c).card_count : c)}</label>`)), L = [...ue.querySelectorAll("input")], ae = L[0];
    for (const A of L) h.has(JSON.stringify([A.name, A.value])) && (A.checked = !0);
  }
  le();
  const X = (h) => h.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), Q = (h) => X(JSON.stringify(h)).includes(X(M.value));
  e.saveSort || (ze("sort").selectedIndex = Number(localStorage.wallSort) || 0);
  let T = Promise.resolve();
  const S = () => document.querySelector("#editor[open],#zoom[open],.firmEditor[open],.shelf[open],.importer[open]");
  function B(h = !1) {
    const x = T.then(async () => {
      if (!h && S()) return;
      const I = (await _t("changes").catch(() => null))?.stamp;
      if (!h && (!I || I === n)) return;
      const [A, $, c, m, d] = await t();
      if (!h && S()) return;
      s = A, l.splice(0, l.length, ...$), i.splice(0, i.length, ...c), r = m, Object.assign(a, d), f = u(s), p = u(l), n = I;
      const H = window.scrollY;
      if (le(), Ce(), window.scrollTo(0, H), D.open && F) {
        const ie = D.scrollTop, ge = U, ye = f.get(F.id);
        ye ? (v(ye), Fe(ge), D.scrollTop = ie) : D.close();
      }
    });
    return T = x.catch(() => {
    }), x;
  }
  const ce = () => {
    document.hidden || B().catch(() => {
    });
  };
  n !== void 0 && (setInterval(ce, 4e3), window.addEventListener("focus", ce), document.addEventListener("visibilitychange", ce), window.addEventListener("vault-changed", ce), document.addEventListener("close", ce, !0), window.addEventListener("vault-imported", async (h) => {
    await B(!0), h.detail && (location.hash = z("game", h.detail));
  })), ze("refresh").onclick = async () => {
    n !== void 0 && await _t("refresh", {}), await B(!0);
  };
  function pe() {
    L.forEach((h) => h.checked = h === ae), M.value = "", ze("sort").selectedIndex = 0, Ce();
  }
  function Ce() {
    const h = { studios: me, series: re ? null : i, groups: r }[J], x = u({ studio: l, series: i, group: r }[J] || []).get(re);
    e.firm.value = J === "studio" ? x : null, e.page.value = { route: J, title: x ? g(x) : { studios: "厂商", series: "系列", groups: "分组" }[J] || "我的收藏", list: !!h, homepage: /^https?:\/\//i.test(x?.homepage) ? x.homepage : "" };
    const I = (d, H = q(d)) => ({
      id: d.id,
      url: z("game", d.id),
      title: g(d),
      original: d.title_jp,
      dev: H,
      year: String(d.release || "").match(/^[0-9]{4}/)?.[0],
      ratio: d.cover_ratio,
      shots: (d.assets?.shots || []).map((ie) => _(d, ie, !1)),
      cover: d.assets?.cover ? _(d, d.thumbs.cover, !0) : null,
      art: d.assets?.cover ? _(d, d.assets.cover, !1) : null
    });
    if (e.collection.value = s.filter((d) => !d.archived && !d.duplicate_of && d.status !== "ignored").map((d) => I(d)), h) {
      e.items.value = h.filter((d) => Q(d)).map((d) => {
        const H = d.works || d.ids;
        return {
          id: d.id,
          title: g(d),
          url: z({ studios: "studio", series: "series", groups: "group" }[J], d.id),
          count: H.length,
          color: d.color,
          homepage: /^https?:\/\//i.test(d.homepage) ? d.homepage : null,
          roles: d.roles ? "开发 " + (d.roles.developer?.length || 0) + " · 发行 " + (d.roles.publisher?.length || 0) : d.type,
          pictures: H.map((ie) => f.get(ie)).filter((ie) => ie?.assets?.cover).slice(0, 4).map((ie) => _(ie, ie.thumbs.cover, !0))
        };
      });
      return;
    }
    const A = L.filter((d) => d.checked && d !== L[0]);
    e.filters.value = A.map((d) => ({ index: L.indexOf(d), label: d.parentNode.textContent }));
    const $ = (d, H) => A.some((ie) => ie.name === d && ie.value === H), c = (d, H) => !A.some((ie) => ie.name === d) || A.some((ie) => ie.name === d && H?.includes(ie.value));
    j = s.filter((d) => !d.archived && (!re || (x?.works || x?.ids || []).includes(d.id)) && ($("状态", "全部") || ($("状态", "待确认") ? !["verified", "ignored"].includes(d.status) : d.status !== "ignored")) && (!d.duplicate_of || $("其他", "显示重复副本")) && Q([d.id, d.title_cn, d.title_jp, d.aliases, d.dev, C(d)?.aliases, q(d), d.genres, d.publisher, d.developers, d.publishers, d.notes, d.lookup, d.clues, d.links_norm]) && c("厂商", d.companies?.map((H) => H.id) || [d.studio_id]) && c("语言", d.langs) && c("平台", d.platforms_norm) && c("类型", d.genres) && (!$("其他", "有 DLC") || d.dlcs?.length) && (!$("其他", "可更新") || d.update_available) && (!$("其他", "有本地副本") || d.copies.some((H) => H.folder_ok)) && (!$("其他", "已分组") || r.some((H) => H.ids.includes(d.id))) && (d.rating || 0) >= ($("评分", "≥4") ? 4 : $("评分", "≥3") ? 3 : 0));
    const m = [null, (d, H) => H.rating - d.rating, (d, H) => String(H.release || "").localeCompare(d.release || ""), (d, H) => g(d).localeCompare(g(H), "zh"), (d, H) => String(H.updated).localeCompare(d.updated), (d, H) => H.size_mb - d.size_mb][ze("sort").selectedIndex];
    if (m && j.sort(m), !J) {
      const d = new Map(e.pinned().map((H, ie) => [H, ie]));
      j.sort((H, ie) => (d.get(H.id) ?? 1 / 0) - (d.get(ie.id) ?? 1 / 0));
    }
    e.empty.value = !s.length, e.items.value = j.map((d) => I(d, J === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([H]) => x?.roles?.[H]?.includes(d.id)).map(([, H]) => H).join(" · ") : q(d)));
  }
  function Fe(h) {
    const x = F.assets?.shots || [];
    x.length && (U = (h + x.length) % x.length, ze("shot").innerHTML = `<img alt="截图 ${U + 1}" src="${_(F, x[U])}">`, ze("shotPosition").textContent = U + 1 + " / " + x.length, [...ze("film").children].forEach((I, A) => I.classList.toggle("active", A === U)), ze("film").scrollLeft = ze("film").children[U].offsetLeft - ze("film").children[0].offsetLeft);
  }
  function Be() {
    ze("members").innerHTML = gt(r, (h) => `<label><input type="checkbox" data-group="${Re(h.id)}" ${h.ids.includes(F.id) ? "checked" : ""}>${Re(h.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function Ie(h, x, I) {
    const A = h.companies?.filter(($) => $.role === x && p.has($.id)) || [];
    return A.length ? '<div class="company">' + I + "　" + gt(A, ($) => $.id.startsWith("name-") ? `<span>${Re(g(p.get($.id)))}</span>` : `<a href="${z("studio", $.id)}">${p.get($.id).logo ? `<img alt="" src="data:image/png;base64,${Re(p.get($.id).logo)}">` : ""}${Re(g(p.get($.id)))}</a>`) + "</div>" : "";
  }
  function Se(h) {
    try {
      const x = new URL(h).hostname.replace(/^www[.]/, ""), [I, A, $] = x === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : x === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : x.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [x, "↗", "web"];
      return /^https?:/.test(h) ? `<a class="platform ${$}" title="${Re(x)}" href="${Re(h)}" target="_blank" rel="noopener noreferrer"><b>${A}</b>${I}</a>` : "";
    } catch {
      return "";
    }
  }
  function Ve(h) {
    const x = gt([...new Set(Object.values(h.links_norm || {}))], Se);
    return x ? '<h3>作品出处</h3><div class="tools">' + x + "</div>" : "";
  }
  function $e(h) {
    const { assets: x, thumbs: I } = F, A = x.cover ? 1 : 0, $ = (m, d, H) => ({ url: _(F, m), thumb: _(F, d, !0), label: H }), c = (x.shots || []).map((m, d) => $(m, I.shots[d], "截图 " + (d + 1)));
    A && c.unshift($(x.cover, I.cover, "封面")), c.length && e.viewer.open(g(F), c, h ? 0 : U + A, (m) => {
      m >= A && Fe(m - A);
    });
  }
  let Me;
  function v(h) {
    const x = !D.open;
    x && (Me = { y: scrollY, link: [...G.querySelectorAll(".game")].find((d) => d.hash === location.hash) });
    const I = j.indexOf(h);
    F = h;
    const A = s.filter((d) => d !== h && (d.duplicate_of || d.id) === (h.duplicate_of || h.id)), $ = h.archived ? -1 : h.copies.findIndex((d) => d.exe_ok), c = h.series_id ? s.filter((d) => d.id !== h.id && d.series_id === h.series_id && !d.archived && !d.duplicate_of && d.status !== "ignored") : [], m = V(h, !1);
    D.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${I >= 0 && j.length > 1 ? I + 1 + " / " + j.length : ""}</span><button id="editCard">编辑资料</button>${e.shelf() && I >= 0 ? '<button id="shelfFromDetail">全屏浏览</button>' : ""}
    ${Qs || h.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Qs && !h.archived ? '<button id="bind">关联目录</button>' : ""}
    ${h.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${j.includes(h) && j.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${m ? "" : "noCover"}"><div class="haze" aria-hidden="true">${m}</div>
    ${m ? '<button class="art" aria-label="放大封面">' + m + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${Re([h.release, h.rating != null ? "★ " + h.rating : "", h.sales != null ? "销量 " + h.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${Re(g(h))}</h1><p>${h.title_jp !== g(h) ? Re(h.title_jp) : ""}</p>
    ${Ie(h, "developer", "开发商")}${Ie(h, "publisher", "发行商")}
    ${h.series_id ? `<a href="${z("series", h.series_id)}">查看系列 →</a>` : ""}
    <p>${gt([...h.langs || [], ...h.genres || []], (d) => '<span class="tag">' + Re(d) + "</span>")}</p>
    <div class="tools">${$ >= 0 ? `<button class="accent" data-run="launch" data-i="${$}">▶　启动游戏</button>` : ""}
    ${h.copies.some((d) => d.folder_ok) ? `<button data-run="folder" data-i="${h.copies.findIndex((d) => d.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${h.desc ? "<h3>作品简介</h3><p>" + Re(h.desc) + "</p>" : ""}
  <div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small><button id="manageShots">管理图片</button></div>
  ${h.thumbs.shots.length ? `<button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${gt(h.thumbs.shots, (d, H) => `<button data-slide="${H}"><img loading="lazy" alt="第 ${H + 1} 张" src="${_(h, d, !0)}"></button>`)}</div>` : ""}
  <p>${Re(h.notes)}</p>
  ${h.dlcs?.length ? "<h3>DLC · " + h.dlcs.length + "</h3>" : ""}
  ${gt(h.dlcs, (d) => `<p>${d.local ? "本地已有" : d.local === !1 ? "本地未收录" : "未知"} · ${Rv(d.link, d.title) || Re(d.title)}</p>`)}</div>
  <div>${Ve(h)}
  ${c.length ? "<h3>同系列收藏</h3>" + gt(c, (d) => `<a class="sibling" href="${z("game", d.id)}">${V(d)}<span>${Re(g(d))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${h.copies.length ? `<details><summary>本地副本 · ${h.copies.length}　${Re(h.version_local)}</summary>
  <p>最新 ${Re(h.version_latest || "未知")} · ${h.update_available == null ? "更新未知" : h.update_available ? "可更新" : "无更新"}</p>
  ${gt(h.copies, (d, H) => `<article><p>${Re(d.path)}<br>${Re(d.exe || "未指定主程序")} · ${Re(d.size_mb ?? "—")} MB · ${Re(d.version || "版本未知")}</p>
  <button data-run="launch" data-i="${H}" ${d.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${H}" ${d.folder_ok ? "" : "disabled"}>打开目录</button><p>${d.folder_ok ? d.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${A.length ? "<h3>同作品其他副本</h3>" + gt(A, (d) => `<a href="${z("game", d.id)}">${Re(d.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(D), Be(), D.showModal(), Fe(0), D.scrollTop = 0, x && hi(Me?.link, D);
  }
  function b() {
    const [h = "", x = ""] = location.hash.slice(2).split("/");
    if (h === "archive") {
      location.replace("#/");
      return;
    }
    const I = decodeURIComponent(x);
    if (h === "game" && f.has(I)) {
      G.children.length || Ce(), ze("zoom").close(), v(f.get(I));
      return;
    }
    ze("zoom").close(), D.close(), (J !== h || re !== I) && (M.value = "", L.forEach((A) => A.checked = A === ae), window.scrollTo(0, 0)), J = h, re = I, K = location.hash || "#/", Ce();
  }
  D.onclose = () => {
    D.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", K), Me && location.hash === K && (Me.link?.focus({ preventScroll: !0 }), window.scrollTo(0, Me.y)), Me = null);
  }, D.addEventListener("click", (h) => {
    h.target.closest('a[href^="#/"]') && !h.target.closest("a").hash.startsWith("#/game/") && pe();
  });
  function E() {
    hi(Me?.link, D, !0), D.close();
  }
  D.addEventListener("cancel", (h) => {
    h.preventDefault(), E();
  }), document.querySelectorAll("dialog").forEach((h) => h.addEventListener("click", (x) => {
    x.target === h && (h === D ? E() : h.close());
  })), window.onhashchange = b, M.oninput = Ce, ue.onchange = Ce, ze("sort").onchange = () => {
    const h = ze("sort").selectedIndex;
    e.saveSort ? e.saveSort(h) : localStorage.wallSort = String(h), Ce();
  }, ze("filter").onclick = () => ze("sheet").showModal();
  async function W(h) {
    r = await _t("groups", h), D.open && Be(), Ce();
  }
  return document.onchange = async (h) => {
    const x = h.target;
    if (x.type === "color" && await W({ action: "set_color", id: x.parentNode.dataset.id, color: x.value }), x.dataset.group) try {
      await W({ action: x.checked ? "add_game" : "remove_game", id: x.dataset.group, card_id: F.id });
    } finally {
      Be();
    }
  }, document.onclick = async (h) => {
    const x = h.target.closest("button");
    if (!x) return;
    const I = x.dataset;
    if ("close" in I && (x.closest("dialog") === D ? E() : x.closest("dialog").close()), "reset" in I && pe(), "index" in I && (L[I.index].checked = !1, L.some((A) => A.name === "状态" && A.checked) || (L[0].checked = !0), Ce()), I.next && location.replace(z("game", j[(j.indexOf(F) + Number(I.next) + j.length) % j.length].id)), (x.id === "editCard" || x.id === "manageShots") && N(F, x.id === "manageShots"), x.id === "shelfFromDetail" && (D.close(), e.shelf()?.open(F.id)), x.id === "bind" && (await _t("bind", { id: F.id })).changed && await B(!0), I.card === "undo" && (await _t("card", { action: I.card, id: F.id, expected: F.revision }), await B(!0)), (x.id === "shot" || x.classList.contains("art")) && $e(x.id !== "shot"), I.slide && Fe(+I.slide), !(I.run === "launch" && F.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + F.copies[+I.i].exe)) && (I.run && await _t("launch", { id: F.id, index: +I.i, action: I.run }), I.op)) {
      const A = I.op, $ = x.parentNode.dataset.id || "";
      if (A === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await W({ action: A, id: $ });
        return;
      }
      const c = prompt("分组名称")?.trim();
      if (!c) return;
      await W({ action: A, id: $, name: c }), D.open && A === "create" && await W({ action: "add_game", id: r.at(-1).id, card_id: F.id });
    }
  }, document.onkeydown = (h) => {
    D.open && !ze("zoom").open && !ze("editor").open && ["ArrowLeft", "ArrowRight"].includes(h.key) && (h.preventDefault(), Fe(U + (h.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (h.key === "/" && document.activeElement !== M && (h.preventDefault(), M.focus()), h.key === "Escape" && !document.querySelector(":popover-open") && (M.value = "", Ce()));
  }, b(), Qs && await _t("ready", {}), Ce;
}
const jv = {
  key: 2,
  id: "frame",
  class: "frame"
}, Fv = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Nv = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Vv = {
  "data-win": "close",
  "aria-label": "关闭"
}, Hv = ["href", "aria-label", "title"], Bv = { class: "heading" }, zv = { class: "titleLine" }, qv = {
  key: 0,
  class: "count"
}, Uv = { class: "search" }, Wv = { class: "controls" }, Kv = {
  class: "sort",
  title: "排序"
}, Gv = {
  class: "chooseView",
  popovertarget: "views",
  "aria-label": "视图",
  title: "视图"
}, Jv = {
  id: "views",
  popover: ""
}, Yv = { class: "viewTypes" }, Xv = ["aria-pressed"], Zv = ["aria-pressed"], Qv = ["aria-pressed"], eh = { key: 1 }, th = ["aria-pressed"], nh = ["aria-pressed"], sh = ["value"], lh = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, ih = { id: "addCard" }, oh = { id: "refresh" }, rh = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, ah = {
  key: 1,
  id: "chips"
}, uh = ["data-index"], ch = {
  key: 2,
  role: "alert"
}, dh = ["href"], fh = {
  key: 0,
  class: "strip"
}, ph = ["src"], vh = ["href"], hh = ["data-id"], mh = ["value"], gh = {
  key: 2,
  class: "welcome"
}, yh = {
  key: 1,
  "data-op": "create"
}, bh = {
  key: 2,
  "data-reset": ""
}, kh = { class: "row prefsHead" }, wh = ["aria-checked"], _h = ["aria-checked"], xh = { class: "aiSettings" }, $h = ["value"], Ch = ["placeholder"], Sh = ["placeholder"], Mh = { class: "aiModelRow" }, Eh = { id: "aiModelOptions" }, Th = ["value"], Ah = ["disabled"], Ph = { key: 0 }, Lh = { class: "optionalAI" }, Oh = { class: "row" }, Ih = ["disabled"], Rh = ["disabled"], Dh = ["disabled"], jh = { role: "status" }, Fh = { class: "help" }, Nh = { class: "row" }, Vh = ["disabled"], Hh = { role: "status" }, Bh = ["value"], zh = /* @__PURE__ */ zt({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ Z(), n = /* @__PURE__ */ Z(), s = /* @__PURE__ */ Z(), l = /* @__PURE__ */ fn(), i = /* @__PURE__ */ Z(), r = /* @__PURE__ */ Z(), a = /* @__PURE__ */ Z(), u = /* @__PURE__ */ fn({ route: "", title: "我的收藏", list: !1, homepage: "" }), f = /* @__PURE__ */ fn([]), p = /* @__PURE__ */ fn([]), g = /* @__PURE__ */ fn([]), C = [["", "收藏", dl], ["studios", "厂商", Bu], ["series", "系列", Xu], ["groups", "分组", Ku]], q = { studio: "studios", group: "groups" }, z = _e(() => q[u.value.route] ?? u.value.route), N = /* @__PURE__ */ Z(!1), _ = /* @__PURE__ */ Z(!1), V = /* @__PURE__ */ Z(""), M = /* @__PURE__ */ Z(), G = /* @__PURE__ */ Z(!1), D = /* @__PURE__ */ Z(!1), ue = new URLSearchParams(location.search).has("desktop"), J = (Y) => document.getElementById(Y);
    async function re(Y, k) {
      const Ee = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: Y, display: k }) });
      if (!Ee.ok) throw Error("窗口操作失败");
      return Ee.json();
    }
    function K(Y) {
      if (G.value) {
        const k = J("frame").cloneNode(!0);
        k.removeAttribute("id"), Y.prepend(k);
      }
    }
    function j(Y) {
      D.value = Y, document.documentElement.classList.toggle("masked", Y);
    }
    const U = /* @__PURE__ */ Z(localStorage.originalTitle === "true");
    async function F() {
      const Y = !U.value;
      G.value ? await re(Y ? "original" : "translated") : localStorage.originalTitle = String(Y), U.value = Y;
    }
    function L(Y) {
      const k = Array.isArray(Y?.pins) ? Y.pins.filter((Ee) => typeof Ee == "string") : [];
      return {
        rack: Y?.rack === !0,
        spot: Y?.spot === !0,
        dev: Y?.dev !== !1,
        scale: [85, 100, 115, 130].includes(Y?.scale) ? Y.scale : 100,
        mode: ["immersive", "flow", "album"].includes(Y?.mode) ? Y.mode : "immersive",
        pins: [...new Set(k)],
        poses: Y?.poses && typeof Y.poses == "object" ? Y.poses : null
      };
    }
    const ae = /* @__PURE__ */ Z(L(null));
    if (!ue) try {
      ae.value = L(JSON.parse(localStorage.gvDisplay || "null"));
    } catch {
    }
    let me, le = Promise.resolve();
    function X(Y) {
      const k = { ...ae.value, ...Y };
      ae.value = k, le = le.then(async () => {
        G.value ? await re("display", k) : localStorage.gvDisplay = JSON.stringify(k);
      }).catch(() => {
        V.value = "无法保存陈列偏好，请检查本地存储空间或目录权限。";
      });
    }
    function Q(Y) {
      n.value?.capture(), X({ pins: Y }), me?.();
    }
    function T(Y) {
      n.value?.capture(), X(Y);
    }
    const S = _e(() => {
      const Y = new Map(ae.value.pins.map((k, Ee) => [k, Ee]));
      return [...p.value].sort((k, Ee) => (Y.get(k.id) ?? 1 / 0) - (Y.get(Ee.id) ?? 1 / 0));
    }), B = /* @__PURE__ */ Z(localStorage.compactDisplay === "true"), ce = /* @__PURE__ */ Z(""), pe = /* @__PURE__ */ Z(""), Ce = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], Fe = /* @__PURE__ */ Z({ mcp_url: "", mcp_tools: "" }), Be = /* @__PURE__ */ Z(!1), Ie = /* @__PURE__ */ Z(!1), Se = /* @__PURE__ */ Z(""), Ve = /* @__PURE__ */ Z(""), $e = /* @__PURE__ */ Z("deepseek"), Me = /* @__PURE__ */ Z(""), v = /* @__PURE__ */ Z(""), b = /* @__PURE__ */ Z(!1), E = /* @__PURE__ */ Z(!1), W = /* @__PURE__ */ Z(!1), h = /* @__PURE__ */ Z([]);
    function x(Y) {
      return Ce.find((k) => k.id === Y)?.base || "";
    }
    function I(Y, k) {
      const Ee = (Y || "").toLowerCase(), oe = (k || "").toLowerCase();
      return Ee.includes("deepseek.com") ? "deepseek" : Ee.includes("openai.com") ? "openai" : Ee.includes("openrouter.ai") ? "openrouter" : oe.startsWith("deepseek/") ? "deepseek" : oe.startsWith("openai/") ? "openai" : oe.startsWith("openrouter/") ? "openrouter" : Y ? "custom" : "deepseek";
    }
    function A() {
      Se.value = x($e.value), h.value = [], v.value = "";
    }
    async function $() {
      try {
        const Y = await fetch("/api/assistant/status");
        if (!Y.ok) throw Error();
        const k = await Y.json();
        Fe.value = { mcp_url: k.mcp_url || "", mcp_tools: k.mcp_tools || "" }, Be.value = !!k.configured, Ie.value = !!k.has_key, Se.value = k.base_url || "", Ve.value = k.model || "", !Se.value && !Ve.value && !Ie.value ? ($e.value = "deepseek", Se.value = x("deepseek")) : $e.value = I(Se.value, Ve.value);
      } catch {
        Be.value = !1;
      }
    }
    async function c() {
      W.value = !0, v.value = "正在读取模型列表…";
      try {
        const Y = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: Se.value, api_key: Me.value }) }), k = await Y.json();
        if (!Y.ok) throw Error(k.error || "读取模型失败");
        h.value = Array.isArray(k.models) ? k.models : [], v.value = h.value.length ? `已读取 ${h.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
      } catch (Y) {
        v.value = Y.message;
      } finally {
        W.value = !1;
      }
    }
    async function m() {
      if (!Ve.value.trim()) {
        v.value = "请先选择或填写模型";
        return;
      }
      E.value = !0, v.value = "正在测试连接…";
      try {
        const Y = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: Se.value, model: Ve.value, api_key: Me.value }) }), k = await Y.json();
        if (!Y.ok) throw Error(k.error || "测试失败");
        v.value = "连接成功，模型可用";
      } catch (Y) {
        v.value = Y.message;
      } finally {
        E.value = !1;
      }
    }
    async function d() {
      b.value = !0, v.value = "";
      try {
        const Y = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Fe.value, base_url: Se.value, model: Ve.value, api_key: Me.value }) }), k = await Y.json();
        if (!Y.ok) throw Error(k.error || "保存失败");
        await $(), Me.value = "", Be.value = !!k.configured, Ie.value = !!k.has_key, v.value = k.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (Y) {
        v.value = Y.message;
      } finally {
        b.value = !1;
      }
    }
    async function H() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        b.value = !0, v.value = "";
        try {
          const Y = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), k = await Y.json();
          if (!Y.ok) throw Error(k.error || "停用失败");
          await $(), Me.value = "", Be.value = !1, Ie.value = !1, h.value = [], $e.value = "deepseek", Se.value = x("deepseek"), Ve.value = "", v.value = "已停用并清除 Key";
        } catch (Y) {
          v.value = Y.message;
        } finally {
          b.value = !1;
        }
      }
    }
    async function ie(Y) {
      G.value ? await re(Y ? "compact" : "standard") : localStorage.compactDisplay = String(Y), B.value = Y;
    }
    async function ge() {
      pe.value = "", v.value = "", Me.value = "", h.value = [], await $(), M.value?.showModal(), M.value.scrollTop = 0;
      try {
        const Y = await fetch("/api/mcp-config");
        if (!Y.ok) throw Error();
        ce.value = JSON.stringify(await Y.json(), null, 2);
      } catch {
        pe.value = "配置读取失败，请查看 README";
      }
    }
    async function ye() {
      try {
        await navigator.clipboard.writeText(ce.value), pe.value = "已复制";
      } catch {
        M.value?.querySelector("textarea")?.select(), pe.value = "请按 Ctrl+C 复制";
      }
    }
    async function ke() {
      const Y = !D.value;
      G.value ? await re(Y ? "hide" : "show") : localStorage.setItem("privateDisplay", String(Y)), j(Y);
    }
    return Ps(async () => {
      try {
        if ($(), ue)
          try {
            const xe = await re("init");
            G.value = !0, ae.value = L(xe.display), J("sort").selectedIndex = Number(xe.sort) || 0, B.value = !!xe.compact, U.value = !!xe.original, document.documentElement.classList.add("desktop"), j(xe.private);
          } catch {
            j(localStorage.privateDisplay === "true");
          }
        else j(localStorage.privateDisplay === "true");
        const Y = (xe) => xe.target instanceof Element && !!xe.target.closest(".drag");
        let k = null, Ee = !1;
        document.addEventListener("mousedown", (xe) => {
          if (!(xe.button !== 0 || !Y(xe))) {
            if (xe.detail >= 2) {
              k = null, re("maximize");
              return;
            }
            k = { x: xe.screenX, y: xe.screenY }, Ee = !1;
          }
        }), document.addEventListener("mousemove", (xe) => {
          !k || Ee || !(xe.buttons & 1) || Math.abs(xe.screenX - k.x) + Math.abs(xe.screenY - k.y) < 4 || (Ee = !0, k = null, re("start_dragging"));
        });
        const oe = () => {
          k = null, Ee = !1;
        };
        document.addEventListener("mouseup", oe), window.addEventListener("blur", oe), document.addEventListener("click", (xe) => {
          const It = xe.target.closest("[data-win]")?.dataset.win;
          It && re(It);
        }), await vt(), me = await Dv({
          pinned: () => ae.value.pins,
          page: u,
          firm: l,
          items: f,
          collection: p,
          empty: N,
          filters: g,
          attachWindow: K,
          viewer: i.value,
          shelf: () => s.value,
          saveSort: G.value ? (xe) => re("sort:" + xe) : null
        }), _.value = !0;
      } catch (Y) {
        V.value = String(Y);
      }
    }), (Y, k) => {
      const Ee = ua("EyeOff");
      return y(), w(ve, null, [
        ee($f, {
          ref_key: "viewer",
          ref: i
        }, null, 512),
        ee(Av, {
          ref_key: "assistant",
          ref: a,
          desktop: te(ue),
          count: p.value.length,
          onConfigure: ge
        }, null, 8, ["desktop", "count"]),
        ee(Tp, {
          ref_key: "importer",
          ref: r,
          desktop: te(ue)
        }, null, 8, ["desktop"]),
        D.value ? ne("", !0) : (y(), Ge(ed, {
          key: 0,
          ref_key: "room",
          ref: t,
          items: S.value,
          original: U.value,
          pins: ae.value.pins,
          saved: ae.value.poses,
          onSave: k[0] || (k[0] = (oe) => X({ poses: oe }))
        }, null, 8, ["items", "original", "pins", "saved"])),
        D.value ? ne("", !0) : (y(), Ge(pf, {
          key: 1,
          presentation: ae.value.mode,
          onPresentation: k[1] || (k[1] = (oe) => X({ mode: oe })),
          ref_key: "shelf",
          ref: s,
          native: G.value,
          command: re,
          items: f.value,
          original: U.value
        }, null, 8, ["presentation", "native", "items", "original"])),
        G.value ? (y(), w("div", jv, [
          k[23] || (k[23] = o("div", { class: "drag" }, null, -1)),
          o("button", Fv, [
            ee(te(Go))
          ]),
          o("button", Nv, [
            ee(te(Xo))
          ]),
          o("button", Vv, [
            ee(te(At))
          ])
        ])) : ne("", !0),
        o("nav", {
          "aria-label": "主导航",
          class: qe({ ivory: ae.value.rack && !u.value.list && !D.value })
        }, [
          k[27] || (k[27] = o("a", {
            class: "brand",
            href: "#/",
            "aria-label": "GameVault 首页",
            title: "GameVault"
          }, [
            o("b", null, "GV")
          ], -1)),
          k[28] || (k[28] = o("span", {
            class: "navRule",
            "aria-hidden": "true"
          }, null, -1)),
          (y(), w(ve, null, De(C, ([oe, xe, It]) => o("a", {
            key: oe,
            href: "#/" + oe,
            class: qe({ active: z.value === oe }),
            "aria-label": xe,
            title: xe
          }, [
            (y(), Ge(ca(It))),
            o("span", null, R(xe), 1)
          ], 10, Hv)), 64)),
          D.value ? ne("", !0) : (y(), w("button", {
            key: 0,
            id: "exhibition",
            title: "私人展厅",
            onClick: k[2] || (k[2] = (oe) => t.value?.open())
          }, [
            ee(te(tc)),
            k[24] || (k[24] = o("span", null, "展厅", -1))
          ])),
          o("button", {
            id: "assistant",
            "aria-label": "助手 / 任务终端",
            title: "助手 / 任务终端",
            onClick: k[3] || (k[3] = (oe) => a.value?.open())
          }, [
            ee(te(Zo)),
            k[25] || (k[25] = o("span", null, "终端", -1))
          ]),
          o("button", {
            id: "settings",
            onClick: ge,
            "aria-label": "设置",
            title: "设置"
          }, [
            ee(te(oc)),
            k[26] || (k[26] = o("span", null, "设置", -1))
          ])
        ], 2),
        o("main", {
          class: qe({ cabinet: ae.value.rack && !u.value.list && !D.value })
        }, [
          o("header", null, [
            o("div", Bv, [
              o("div", zv, [
                o("h1", null, R(u.value.title), 1),
                _.value ? (y(), w("span", qv, R(String(f.value.length).padStart(2, "0")), 1)) : ne("", !0)
              ])
            ]),
            o("div", Uv, [
              ee(te(ic)),
              k[29] || (k[29] = o("input", {
                type: "search",
                id: "search",
                placeholder: "搜索收藏",
                "aria-label": "搜索"
              }, null, -1)),
              k[30] || (k[30] = o("kbd", null, "/", -1))
            ]),
            st(o("div", Wv, [
              o("label", Kv, [
                ee(te(Hu)),
                k[31] || (k[31] = o("select", {
                  id: "sort",
                  "aria-label": "排序"
                }, [
                  o("option", null, "默认排序"),
                  o("option", null, "评分最高"),
                  o("option", null, "最新发售"),
                  o("option", null, "名称"),
                  o("option", null, "最近更新"),
                  o("option", null, "体积最大")
                ], -1))
              ]),
              o("button", {
                id: "filter",
                title: "筛选",
                "aria-label": "筛选",
                class: qe({ on: g.value.length })
              }, [
                ee(te(rc))
              ], 2),
              !D.value && f.value.length ? (y(), w("button", {
                key: 0,
                class: "shelfEntry",
                title: "全屏浏览",
                "aria-label": "全屏浏览",
                onClick: k[4] || (k[4] = (oe) => s.value?.open(n.value?.featuredId()))
              }, [
                ee(te(Gu)),
                k[32] || (k[32] = o("span", null, "全屏", -1))
              ])) : ne("", !0),
              o("button", Gv, [
                ee(te(Ju))
              ]),
              o("div", Jv, [
                k[37] || (k[37] = o("strong", null, "陈列样式", -1)),
                o("div", Yv, [
                  o("button", {
                    "aria-pressed": !ae.value.rack,
                    onClick: k[5] || (k[5] = (oe) => T({ rack: !1 }))
                  }, "画廊", 8, Xv),
                  o("button", {
                    "aria-pressed": ae.value.rack,
                    onClick: k[6] || (k[6] = (oe) => T({ rack: !0 }))
                  }, "藏品架", 8, Zv)
                ]),
                !u.value.route && !D.value ? (y(), w("button", {
                  key: 0,
                  "aria-pressed": ae.value.spot,
                  onClick: k[7] || (k[7] = (oe) => T({ spot: !ae.value.spot }))
                }, [
                  k[33] || (k[33] = fe("置顶主视觉", -1)),
                  ae.value.spot ? (y(), Ge(te(hn), { key: 0 })) : ne("", !0)
                ], 8, Qv)) : ne("", !0),
                !u.value.route && !D.value && !ae.value.pins.length ? (y(), w("small", eh, "悬停作品，点击图钉置顶")) : ne("", !0),
                o("button", {
                  "aria-pressed": ae.value.dev,
                  onClick: k[8] || (k[8] = (oe) => X({ dev: !ae.value.dev }))
                }, [
                  k[34] || (k[34] = fe("显示厂商", -1)),
                  ae.value.dev ? (y(), Ge(te(hn), { key: 0 })) : ne("", !0)
                ], 8, th),
                o("button", {
                  class: "density",
                  "aria-pressed": B.value,
                  onClick: k[9] || (k[9] = (oe) => {
                    n.value?.capture(), ie(!B.value);
                  })
                }, [
                  k[35] || (k[35] = fe("紧凑排列", -1)),
                  B.value ? (y(), Ge(te(hn), { key: 0 })) : ne("", !0)
                ], 8, nh),
                o("label", null, [
                  k[36] || (k[36] = fe("封面大小 ", -1)),
                  o("input", {
                    type: "range",
                    min: "85",
                    max: "130",
                    step: "15",
                    value: ae.value.scale,
                    onInput: k[10] || (k[10] = (oe) => T({ scale: Number(oe.target.value) }))
                  }, null, 40, sh)
                ])
              ]),
              o("button", lh, [
                ee(te(Dn))
              ]),
              o("div", {
                id: "addMenu",
                popover: "",
                onClick: k[12] || (k[12] = (oe) => oe.currentTarget.hidePopover())
              }, [
                te(ue) ? (y(), w("button", {
                  key: 0,
                  id: "importGames",
                  onClick: k[11] || (k[11] = (oe) => r.value?.open())
                }, [
                  ee(te(Cl)),
                  k[38] || (k[38] = fe("导入游戏…", -1))
                ])) : ne("", !0),
                o("button", ih, [
                  ee(te(Dn)),
                  k[39] || (k[39] = fe("添加作品", -1))
                ]),
                o("button", oh, [
                  ee(te(sc)),
                  k[40] || (k[40] = fe("刷新收藏", -1))
                ])
              ])
            ], 512), [
              [au, !u.value.list]
            ]),
            u.value.route === "groups" ? (y(), w("button", rh, [
              ee(te(Dn))
            ])) : ne("", !0)
          ]),
          l.value ? (y(), Ge(Oc, {
            key: l.value.id,
            firm: l.value,
            title: u.value.title,
            background: D.value ? void 0 : f.value.find((oe) => oe.cover)?.cover
          }, null, 8, ["firm", "title", "background"])) : ne("", !0),
          !u.value.list && g.value.length ? (y(), w("div", ah, [
            (y(!0), w(ve, null, De(g.value, (oe) => (y(), w("button", {
              "data-index": oe.index,
              key: oe.index
            }, R(oe.label) + " ×", 9, uh))), 128)),
            k[41] || (k[41] = o("button", { "data-reset": "" }, "重置", -1))
          ])) : ne("", !0),
          V.value ? (y(), w("p", ch, R(V.value), 1)) : ne("", !0),
          o("section", {
            id: "grid",
            class: qe({ list: u.value.list, compact: B.value && !u.value.list, laidOut: !u.value.list && f.value.length })
          }, [
            u.value.list ? (y(!0), w(ve, { key: 0 }, De(f.value, (oe) => (y(), w("article", {
              key: oe.id
            }, [
              o("a", {
                href: oe.url
              }, [
                oe.pictures?.length ? (y(), w("div", fh, [
                  (y(!0), w(ve, null, De(oe.pictures, (xe) => (y(), w("img", {
                    src: xe,
                    loading: "lazy",
                    alt: ""
                  }, null, 8, ph))), 256))
                ])) : ne("", !0),
                o("h2", null, R(oe.title), 1),
                o("small", null, R(oe.count) + " 部作品　" + R(oe.roles), 1)
              ], 8, dh),
              oe.homepage ? (y(), w("a", {
                key: 0,
                href: oe.homepage,
                target: "_blank",
                rel: "noreferrer",
                class: "gold"
              }, "官网 ↗", 8, vh)) : ne("", !0),
              u.value.route === "groups" ? (y(), w("div", {
                key: 1,
                class: "tools",
                "data-id": oe.id
              }, [
                o("input", {
                  type: "color",
                  "aria-label": "换色",
                  value: oe.color
                }, null, 8, mh),
                k[42] || (k[42] = o("button", { "data-op": "rename" }, "重命名", -1)),
                k[43] || (k[43] = o("button", { "data-op": "delete" }, "删除", -1))
              ], 8, hh)) : ne("", !0)
            ]))), 128)) : f.value.length ? (y(), Ge(yd, {
              key: 1,
              ref_key: "wall",
              ref: n,
              items: f.value,
              home: !u.value.route,
              original: U.value,
              masked: D.value,
              compact: B.value,
              display: ae.value,
              onPins: Q,
              onBrowse: k[13] || (k[13] = (oe) => s.value?.open(oe))
            }, null, 8, ["items", "home", "original", "masked", "compact", "display"])) : ne("", !0),
            _.value && !f.value.length ? (y(), w("article", gh, [
              ee(te(dl)),
              o("h2", null, R(N.value ? "收藏第一部作品" : u.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
              N.value && !u.value.list ? (y(), w(ve, { key: 0 }, [
                k[44] || (k[44] = o("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
                te(ue) ? (y(), w("button", {
                  key: 0,
                  class: "accent",
                  onClick: k[14] || (k[14] = (oe) => r.value?.open())
                }, "导入游戏")) : ne("", !0),
                o("button", {
                  class: qe({ accent: !te(ue) }),
                  onClick: k[15] || (k[15] = (oe) => J("addCard").click())
                }, "添加作品", 2)
              ], 64)) : u.value.route === "groups" ? (y(), w("button", yh, "新建分组")) : (y(), w("button", bh, "清空搜索和筛选"))
            ])) : ne("", !0)
          ], 2)
        ], 2),
        o("dialog", {
          ref_key: "settings",
          ref: M,
          class: "prefs"
        }, [
          o("div", kh, [
            k[45] || (k[45] = o("h2", null, "设置", -1)),
            o("button", {
              type: "button",
              onClick: k[16] || (k[16] = (oe) => M.value?.close()),
              "aria-label": "关闭设置"
            }, [
              ee(te(At))
            ])
          ]),
          o("section", null, [
            o("button", {
              role: "switch",
              "aria-checked": U.value,
              onClick: F
            }, [
              ee(te(Yu)),
              k[46] || (k[46] = fe("优先显示原名", -1)),
              k[47] || (k[47] = o("i", null, null, -1))
            ], 8, wh),
            k[50] || (k[50] = o("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
            o("button", {
              id: "privacy",
              role: "switch",
              "aria-checked": D.value,
              onClick: ke
            }, [
              ee(Ee),
              k[48] || (k[48] = fe("隐蔽模式", -1)),
              k[49] || (k[49] = o("i", null, null, -1))
            ], 8, _h),
            k[51] || (k[51] = o("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
          ]),
          o("details", xh, [
            k[63] || (k[63] = o("summary", null, "内置 AI 助手（可选）", -1)),
            o("form", {
              class: "aiConfig",
              onSubmit: Le(d, ["prevent"])
            }, [
              k[61] || (k[61] = o("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
              o("label", null, [
                k[52] || (k[52] = fe("服务商", -1)),
                st(o("select", {
                  "onUpdate:modelValue": k[17] || (k[17] = (oe) => $e.value = oe),
                  onChange: A
                }, [
                  (y(), w(ve, null, De(Ce, (oe) => o("option", {
                    key: oe.id,
                    value: oe.id
                  }, R(oe.label), 9, $h)), 64))
                ], 544), [
                  [Mu, $e.value]
                ])
              ]),
              o("label", null, [
                k[53] || (k[53] = fe("接口地址", -1)),
                st(o("input", {
                  "onUpdate:modelValue": k[18] || (k[18] = (oe) => Se.value = oe),
                  type: "url",
                  maxlength: "2048",
                  placeholder: $e.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
                }, null, 8, Ch), [
                  [pt, Se.value]
                ])
              ]),
              o("label", null, [
                k[54] || (k[54] = fe("API Key", -1)),
                st(o("input", {
                  "onUpdate:modelValue": k[19] || (k[19] = (oe) => Me.value = oe),
                  type: "password",
                  autocomplete: "new-password",
                  maxlength: "512",
                  placeholder: Ie.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
                }, null, 8, Sh), [
                  [pt, Me.value]
                ])
              ]),
              o("label", null, [
                k[55] || (k[55] = fe("模型 ", -1)),
                o("div", Mh, [
                  st(o("input", {
                    "onUpdate:modelValue": k[20] || (k[20] = (oe) => Ve.value = oe),
                    list: "aiModelOptions",
                    required: "",
                    maxlength: "200",
                    placeholder: "可手动输入，或点右侧读取模型列表"
                  }, null, 512), [
                    [pt, Ve.value]
                  ]),
                  o("datalist", Eh, [
                    (y(!0), w(ve, null, De(h.value, (oe) => (y(), w("option", {
                      key: oe.id,
                      value: oe.id
                    }, R(oe.name || oe.id), 9, Th))), 128))
                  ]),
                  o("button", {
                    type: "button",
                    disabled: W.value || b.value,
                    onClick: c
                  }, R(W.value ? "读取中…" : "读取模型"), 9, Ah)
                ])
              ]),
              h.value.length ? (y(), w("small", Ph, "已读取 " + R(h.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : ne("", !0),
              o("details", Lh, [
                k[58] || (k[58] = o("summary", null, "外部 MCP 工具", -1)),
                k[59] || (k[59] = o("p", null, "仅连接受信任的 Streamable HTTP 服务。助手可读取已选工具的说明，调用前会展示参数并请求确认。外部操作无法撤销。", -1)),
                o("label", null, [
                  k[56] || (k[56] = fe("服务地址", -1)),
                  st(o("input", {
                    type: "url",
                    "onUpdate:modelValue": k[21] || (k[21] = (oe) => Fe.value.mcp_url = oe),
                    placeholder: "http://127.0.0.1:8000/mcp"
                  }, null, 512), [
                    [
                      pt,
                      Fe.value.mcp_url,
                      void 0,
                      { trim: !0 }
                    ]
                  ])
                ]),
                o("label", null, [
                  k[57] || (k[57] = fe("允许的工具", -1)),
                  st(o("input", {
                    "onUpdate:modelValue": k[22] || (k[22] = (oe) => Fe.value.mcp_tools = oe),
                    placeholder: "以逗号分隔工具名"
                  }, null, 512), [
                    [
                      pt,
                      Fe.value.mcp_tools,
                      void 0,
                      { trim: !0 }
                    ]
                  ])
                ]),
                k[60] || (k[60] = o("small", null, "地址和工具名都清空后保存即可停用。", -1))
              ]),
              k[62] || (k[62] = o("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
              o("div", Oh, [
                o("button", {
                  class: "accent",
                  type: "submit",
                  disabled: b.value || E.value
                }, "保存配置", 8, Ih),
                o("button", {
                  type: "button",
                  disabled: b.value || E.value || !Ve.value.trim(),
                  onClick: m
                }, R(E.value ? "测试中…" : "测试连接"), 9, Rh),
                Ie.value ? (y(), w("button", {
                  key: 0,
                  type: "button",
                  disabled: b.value,
                  onClick: H
                }, "停用并清除 Key", 8, Dh)) : ne("", !0)
              ]),
              o("small", jh, R(v.value), 1)
            ], 32)
          ]),
          o("details", Fh, [
            k[72] || (k[72] = o("summary", null, "使用帮助 · GameVault 1.0", -1)),
            o("section", null, [
              k[67] || (k[67] = Va("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手可运行 PowerShell 和 Python。游戏目录只读是助手规则，系统不强制隔离。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
              o("div", Nh, [
                o("button", {
                  disabled: !ce.value,
                  onClick: ye
                }, "复制 MCP 配置", 8, Vh),
                o("small", Hh, R(pe.value), 1)
              ]),
              o("details", null, [
                k[64] || (k[64] = o("summary", null, "如何连接", -1)),
                k[65] || (k[65] = o("p", null, [
                  fe("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                  o("code", null, "python -m pip install -r requirements.txt"),
                  fe("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
                ], -1)),
                o("textarea", {
                  readonly: "",
                  "aria-label": "MCP 配置",
                  value: ce.value,
                  rows: "7"
                }, null, 8, Bh),
                k[66] || (k[66] = o("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
              ]),
              k[68] || (k[68] = o("h3", null, "备份与迁移", -1)),
              k[69] || (k[69] = o("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
              k[70] || (k[70] = o("h3", null, "常见问题", -1)),
              k[71] || (k[71] = o("ul", null, [
                o("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
                o("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
                o("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
              ], -1))
            ])
          ])
        ], 512)
      ], 64);
    };
  }
});
Iu(zh).mount("#app");
