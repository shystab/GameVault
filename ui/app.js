// @__NO_SIDE_EFFECTS__
function ol(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const $e = {}, tn = [], St = () => {
}, _i = () => !1, ps = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), hs = (e) => e.startsWith("onUpdate:"), Re = Object.assign, rl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Go = Object.prototype.hasOwnProperty, be = (e, t) => Go.call(e, t), ie = Array.isArray, Kt = (e) => pn(e) === "[object Map]", Ft = (e) => pn(e) === "[object Set]", Cl = (e) => pn(e) === "[object Date]", fe = (e) => typeof e == "function", Pe = (e) => typeof e == "string", Mt = (e) => typeof e == "symbol", xe = (e) => e !== null && typeof e == "object", ki = (e) => (xe(e) || fe(e)) && fe(e.then) && fe(e.catch), wi = Object.prototype.toString, pn = (e) => wi.call(e), Jo = (e) => pn(e).slice(8, -1), xi = (e) => pn(e) === "[object Object]", al = (e) => Pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wn = /* @__PURE__ */ ol(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Yo = 1e4, vs = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Yo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Xo = /-\w/g, et = /* @__PURE__ */ vs((e) => e.replace(Xo, (t) => t.slice(1).toUpperCase())), Zo = /\B([A-Z])/g, zt = /* @__PURE__ */ vs(
  (e) => e.replace(Zo, "-$1").toLowerCase()
), ms = /* @__PURE__ */ vs((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ms = /* @__PURE__ */ vs((e) => e ? `on${ms(e)}` : ""), wt = (e, t) => !Object.is(e, t), Zn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ci = (e, t, n, s = !1) => {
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
  const t = Pe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Sl;
const gs = () => Sl || (Sl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function $t(e) {
  if (ie(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = Pe(s) ? sr(s) : $t(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (Pe(e) || xe(e))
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
function ze(e) {
  let t = "";
  if (Pe(e))
    t = e;
  else if (ie(e))
    for (let n = 0; n < e.length; n++) {
      const s = ze(e[n]);
      s && (t += s + " ");
    }
  else if (xe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const lr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ir = /* @__PURE__ */ ol(lr);
function Si(e) {
  return !!e || e === "";
}
function or(e, t, n) {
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
function rr(e, t, n) {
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
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = Mt(e), l = Mt(t), s || l ? e === t : (s = ie(e), l = ie(t), s || l ? s && l ? Ml(e, t, n, or) : !1 : (s = xe(e), l = xe(t), s || l ? !s || !l ? !1 : Ml(e, t, n, rr) : String(e) === String(t))));
}
function ul(e, t) {
  return e.findIndex((n) => Nt(n, t));
}
function Tl(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? pn(e) : String(e);
}
const $i = (e) => !!(e && e.__v_isRef === !0), V = (e) => Pe(e) ? e : e == null ? "" : ie(e) || xe(e) && (e.toString === wi || !fe(e.toString)) ? $i(e) ? V(e.value) : JSON.stringify(e, Mi, 2) : String(e), Mi = (e, t) => $i(t) ? Mi(e, t.value) : Kt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[Ts(s, i) + " =>"] = l, n),
    {}
  )
} : Ft(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ts(n))
} : Mt(t) ? Ts(t) : xe(t) && !ie(t) && !xi(t) ? String(t) : t, Ts = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Mt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let je;
class Ti {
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
function Ai() {
  return je;
}
function ar(e, t = !1) {
  je && (je.active ? je.cleanups.push(e) : e());
}
let Ae;
const As = /* @__PURE__ */ new WeakSet();
class Ei {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, je && (je.active ? je.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, As.has(this) && (As.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Li(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Al(this), Oi(this);
    const t = Ae, n = vt;
    Ae = this, vt = !0;
    try {
      return this.fn();
    } finally {
      Ri(this), Ae = t, vt = n, this.flags &= -3;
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
    this.flags & 64 ? As.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ws(this) && this.run();
  }
  get dirty() {
    return Ws(this);
  }
}
let Pi = 0, xn, Cn;
function Li(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Cn, Cn = e;
    return;
  }
  e.next = xn, xn = e;
}
function cl() {
  Pi++;
}
function fl() {
  if (--Pi > 0)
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
function Oi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ri(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), dl(s), ur(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function Ws(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ii(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ii(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === En) || (e.globalVersion = En, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ws(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ae, s = vt;
  Ae = e, vt = !0;
  try {
    Oi(e);
    const l = e.fn(e._value);
    (t.version === 0 || wt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ae = n, vt = s, Ri(e), e.flags &= -3;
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
function ur(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let vt = !0;
const Di = [];
function Tt() {
  Di.push(vt), vt = !1;
}
function At() {
  const e = Di.pop();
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
let En = 0;
class cr {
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
      n = this.activeLink = new cr(Ae, this), Ae.deps ? (n.prevDep = Ae.depsTail, Ae.depsTail.nextDep = n, Ae.depsTail = n) : Ae.deps = Ae.depsTail = n, ji(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Ae.depsTail, n.nextDep = void 0, Ae.depsTail.nextDep = n, Ae.depsTail = n, Ae.deps === n && (Ae.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, En++, this.notify(t);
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
function ji(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ji(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const zs = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ Symbol(
  ""
), Gs = /* @__PURE__ */ Symbol(
  ""
), fn = /* @__PURE__ */ Symbol(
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
    En++;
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
        (w === "length" || w === fn || !Mt(w) && w >= h) && r(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), m && r(o.get(fn)), t) {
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
function rn(e) {
  const t = /* @__PURE__ */ ye(e);
  return t === e || (Ue(t, "iterate", fn), /* @__PURE__ */ rt(e)) ? t : /* @__PURE__ */ mt(e) ? /* @__PURE__ */ It(e) ? t.map((n) => qt(at(n))) : t.map(qt) : t.map(at);
}
function ys(e) {
  return Ue(e = /* @__PURE__ */ ye(e), "iterate", fn), e;
}
const fr = (e) => qt(at(e));
function Ot(e) {
  return /* @__PURE__ */ mt(e) ? /* @__PURE__ */ It(e) ? fr : qt : at;
}
const dr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Es(this, Symbol.iterator, Ot(this));
  },
  concat(...e) {
    return rn(this).concat(
      ...e.map((t) => ie(t) ? rn(t) : t)
    );
  },
  entries() {
    const e = Ot(this);
    return Es(this, "entries", (t) => (t[1] = e(t[1]), t));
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
    return rn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ps(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Et(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return vn(this, "pop");
  },
  push(...e) {
    return vn(this, "push", e);
  },
  reduce(e, ...t) {
    return Pl(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Pl(this, "reduceRight", e, t);
  },
  shift() {
    return vn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Et(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return vn(this, "splice", e);
  },
  toReversed() {
    return rn(this).toReversed();
  },
  toSorted(e) {
    return rn(this).toSorted(e);
  },
  toSpliced(...e) {
    return rn(this).toSpliced(...e);
  },
  unshift(...e) {
    return vn(this, "unshift", e);
  },
  values() {
    return Es(this, "values", Ot(this));
  }
};
function Es(e, t, n) {
  const s = ys(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ rt(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => El(i.next(), n), l !== Fi[t] && Object.defineProperties(o, {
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
const Fi = Array.prototype;
function Et(e, t, n, s, l, i) {
  const o = ys(e), r = o !== e && !/* @__PURE__ */ rt(e), a = o[t];
  if (a !== Fi[t]) {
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
function Pl(e, t, n, s) {
  const l = ys(e), i = l !== e && !/* @__PURE__ */ rt(e);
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
  Ue(s, "iterate", fn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ ml(n[0]) ? (n[0] = /* @__PURE__ */ ye(n[0]), s[t](...n)) : l;
}
function vn(e, t, n = []) {
  Tt(), cl();
  const s = (/* @__PURE__ */ ye(e))[t].apply(e, n);
  return fl(), At(), s;
}
const pr = /* @__PURE__ */ ol("__proto__,__v_isRef,__isVue"), Ni = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Mt)
);
function hr(e) {
  Mt(e) || (e = String(e));
  const t = /* @__PURE__ */ ye(this);
  return Ue(t, "has", e), t.hasOwnProperty(e);
}
class Vi {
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
      return s === (l ? i ? Cr : Ki : i ? Ui : Bi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ie(t);
    if (!l) {
      let a;
      if (o && (a = dr[n]))
        return a;
      if (n === "hasOwnProperty")
        return hr;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ve(t) ? t : s
    );
    if ((Mt(n) ? Ni.has(n) : pr(n)) || (l || Ue(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Ve(r)) {
      const a = o && al(n) ? r : r.value;
      return l && xe(a) ? /* @__PURE__ */ Ys(a) : a;
    }
    return xe(r) ? l ? /* @__PURE__ */ Ys(r) : /* @__PURE__ */ bs(r) : r;
  }
}
class Hi extends Vi {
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
    return (!Mt(n) || !Ni.has(n)) && Ue(t, "has", n), s;
  }
  ownKeys(t) {
    return Ue(
      t,
      "iterate",
      ie(t) ? "length" : nn
    ), Reflect.ownKeys(t);
  }
}
class vr extends Vi {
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
const mr = /* @__PURE__ */ new Hi(), gr = /* @__PURE__ */ new vr(), yr = /* @__PURE__ */ new Hi(!0);
const Js = (e) => e, Kn = (e) => Reflect.getPrototypeOf(e);
function br(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ ye(l), o = Kt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, m = l[e](...s), h = n ? Js : t ? qt : at;
    return !t && Ue(
      i,
      "iterate",
      a ? Gs : nn
    ), Re(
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
function _r(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ ye(i), r = /* @__PURE__ */ ye(l);
      e || (wt(l, r) && Ue(o, "get", l), Ue(o, "get", r));
      const { has: a } = Kn(o), m = t ? Js : e ? qt : at;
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
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ ye(r), m = t ? Js : e ? qt : at;
      return !e && Ue(a, "iterate", nn), r.forEach((h, g) => l.call(i, m(h), m(g), o));
    }
  };
  return Re(
    n,
    e ? {
      add: qn("add"),
      set: qn("set"),
      delete: qn("delete"),
      clear: qn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ ye(this), o = Kn(i), r = /* @__PURE__ */ ye(l), a = !t && !/* @__PURE__ */ rt(l) && !/* @__PURE__ */ mt(l) ? r : l;
        return o.has.call(i, a) || wt(l, a) && o.has.call(i, l) || wt(r, a) && o.has.call(i, r) || (i.add(a), Rt(i, "add", a, a)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ rt(i) && !/* @__PURE__ */ mt(i) && (i = /* @__PURE__ */ ye(i));
        const o = /* @__PURE__ */ ye(this), { has: r, get: a } = Kn(o);
        let m = r.call(o, l);
        m || (l = /* @__PURE__ */ ye(l), m = r.call(o, l));
        const h = a.call(o, l);
        return o.set(l, i), m ? wt(i, h) && Rt(o, "set", l, i) : Rt(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ ye(this), { has: o, get: r } = Kn(i);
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
    n[l] = br(l, e, t);
  }), n;
}
function hl(e, t) {
  const n = _r(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    be(n, l) && l in s ? n : s,
    l,
    i
  );
}
const kr = {
  get: /* @__PURE__ */ hl(!1, !1)
}, wr = {
  get: /* @__PURE__ */ hl(!1, !0)
}, xr = {
  get: /* @__PURE__ */ hl(!0, !1)
};
const Bi = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap();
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
  return /* @__PURE__ */ mt(e) ? e : vl(
    e,
    !1,
    mr,
    kr,
    Bi
  );
}
// @__NO_SIDE_EFFECTS__
function $r(e) {
  return vl(
    e,
    !1,
    yr,
    wr,
    Ui
  );
}
// @__NO_SIDE_EFFECTS__
function Ys(e) {
  return vl(
    e,
    !0,
    gr,
    xr,
    Ki
  );
}
function vl(e, t, n, s, l) {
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
function Mr(e) {
  return !be(e, "__v_skip") && Object.isExtensible(e) && Ci(e, "__v_skip", !0), e;
}
const at = (e) => xe(e) ? /* @__PURE__ */ bs(e) : e, qt = (e) => xe(e) ? /* @__PURE__ */ Ys(e) : e;
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
  return qi(e, !1);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
  return qi(e, !0);
}
function qi(e, t) {
  return /* @__PURE__ */ Ve(e) ? e : new Tr(e, t);
}
class Tr {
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
const Ar = {
  get: (e, t, n) => t === "__v_raw" ? e : ee(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Ve(l) && !/* @__PURE__ */ Ve(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Wi(e) {
  return /* @__PURE__ */ It(e) ? e : new Proxy(e, Ar);
}
class Er {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new pl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = En - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ae !== this)
      return Li(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ii(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Pr(e, t, n = !1) {
  let s, l;
  return fe(e) ? s = e : (s = e.get, l = e.set), new Er(s, l, n);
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
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: a, onStop: m } = n, h = (O) => l ? O : /* @__PURE__ */ rt(O) || l === !1 || l === 0 ? yt(O, 1) : yt(O);
  let g, w, F, R, j = !1, I = !1;
  if (/* @__PURE__ */ Ve(e) ? (w = () => e.value, j = /* @__PURE__ */ rt(e)) : /* @__PURE__ */ It(e) ? (w = () => h(e), j = !0) : ie(e) ? (I = !0, j = e.some((O) => /* @__PURE__ */ It(O) || /* @__PURE__ */ rt(O)), w = () => e.map((O) => {
    if (/* @__PURE__ */ Ve(O))
      return O.value;
    if (/* @__PURE__ */ It(O))
      return h(O);
    if (fe(O))
      return a ? a(O, 2) : O();
  })) : fe(e) ? t ? w = a ? () => a(e, 2) : e : w = () => {
    if (F) {
      Tt();
      try {
        F();
      } finally {
        At();
      }
    }
    const O = Qt;
    Qt = g;
    try {
      return a ? a(e, 3, [R]) : e(R);
    } finally {
      Qt = O;
    }
  } : w = St, t && l) {
    const O = w, G = l === !0 ? 1 / 0 : l;
    w = () => yt(O(), I ? G + 1 : G);
  }
  const Y = Ai(), L = () => {
    g.stop(), Y && Y.active && rl(Y.effects, g);
  };
  let X = !1;
  if (i && t) {
    const O = t;
    t = (...G) => {
      X = !0;
      try {
        return O(...G);
      } finally {
        L();
      }
    };
  }
  let C = I ? new Array(e.length).fill(Wn) : Wn;
  const H = (O) => {
    if (!(X || !(g.flags & 1) || !g.dirty && !O))
      if (t) {
        const G = g.run();
        if (O || l || j || (I ? G.some((K, N) => wt(K, C[N])) : wt(G, C))) {
          const K = Qt;
          Tt();
          try {
            F && F(), Qt = g;
            const N = [
              G,
              // pass undefined as the old value when it's changed for the first time
              C === Wn ? void 0 : I && C[0] === Wn ? [] : C,
              R
            ];
            C = G, a ? a(t, 3, N) : (
              // @ts-expect-error
              t(...N)
            );
          } finally {
            Qt = K, At();
          }
        }
      } else
        g.run();
  };
  return r && r(H), g = new Ei(w), g.scheduler = o ? () => o(H, !1) : H, R = (O) => Lr(O, !1, g), F = g.onStop = () => {
    const O = ts.get(g);
    if (O) {
      if (a)
        a(O, 4);
      else
        for (const G of O) G();
      ts.delete(g);
    }
  }, m && (g.onStop = () => {
    F(), m();
  }), t ? s ? H(!0) : C = g.run() : o ? o(H.bind(null, !0), !0) : g.run(), L.pause = g.pause.bind(g), L.resume = g.resume.bind(g), L.stop = L, L;
}
function yt(e, t = 1 / 0, n) {
  if (t <= 0 || !xe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ve(e))
    yt(e.value, t, n);
  else if (ie(e))
    if (/* @__PURE__ */ It(e) && !/* @__PURE__ */ mt(e) && !/* @__PURE__ */ rt(e)) {
      const s = /* @__PURE__ */ ye(e);
      Ue(s, "iterate", fn);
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
  else if (xi(e)) {
    for (const l in e)
      yt(e[l], t, n);
    const s = /* @__PURE__ */ ye(e);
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
function ft(e, t, n, s) {
  if (fe(e)) {
    const l = Hn(e, t, n, s);
    return l && ki(l) && l.catch((i) => {
      _s(i, t, n, void 0, !0);
    }), l;
  }
  if (ie(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(ft(e[i], t, n, s));
    return l;
  }
}
function _s(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || $e;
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
      Tt(), Hn(o, null, 10, [
        e,
        m,
        h
      ]), At();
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
let ht = -1;
const bt = [];
let Bt = null, un = 0;
const zi = /* @__PURE__ */ Promise.resolve();
let ns = null;
function Dt(e) {
  const t = ns || zi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ir(e) {
  let t = ht + 1, n = Qe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = Qe[s], i = Pn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ks(e) {
  if (!(e.flags & 1)) {
    const t = Pn(e), n = Qe[Qe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Pn(n) ? Qe.push(e) : Qe.splice(Ir(t), 0, e), e.flags |= 1, Gi();
  }
}
function Gi() {
  ns || (ns = zi.then(Xi));
}
function Dr(e) {
  if (!ie(e))
    Bt && e.id === -1 ? Bt.splice(un + 1, 0, e) : e.flags & 1 || (bt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      bt.push(e[t]);
  Gi();
}
function Ji(e, t, n, s = ht + 1) {
  for (; s < Qe.length; s++) {
    const l = Qe[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Qe.splice(s, 1), s = e ? s - 1 : ht, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Yi(e, t, n = 0) {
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
    Ji(void 0, t), Yi(void 0, n, t);
  } finally {
    Ls = !1;
  }
}
const Pn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Xi(e) {
  try {
    for (ht = 0; ht < Qe.length; ht++) {
      const t = Qe[ht];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Hn(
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
    ht = -1, Qe.length = 0, Yi(), ns = null, (Qe.length || bt.length) && Xi();
  }
}
let it = null, Zi = null;
function ss(e) {
  const t = it;
  return it = e, Zi = e && e.type.__scopeId || null, t;
}
function Xs(e, t = it, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && rs(-1);
    const i = ss(t), o = on.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let a = on.length; a > o; a--) $o();
      ss(i), s._d && rs(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ze(e, t) {
  if (it === null)
    return e;
  const n = $s(it), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], a = i[2], m = i[3] === void 0 ? $e : i[3];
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
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Re({}, a, { oldValue: void 0 }));
    let m = a.dir[s];
    m && (Tt(), ft(m, n, 8, [
      e.el,
      a,
      l,
      t
    ]), At());
  }
}
function Fr(e, t) {
  if (We) {
    let n = We.provides;
    const s = We.parent && We.parent.provides;
    s === n && (n = We.provides = Object.create(s)), n[e] = t;
  }
}
function Qn(e, t, n = !1) {
  const s = Eo();
  if (s || cn) {
    let l = cn ? cn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && fe(t) ? t.call(s && s.proxy) : t;
  }
}
const Nr = /* @__PURE__ */ Symbol.for("v-scx"), Vr = () => Qn(Nr);
function sn(e, t, n) {
  return Qi(e, t, n);
}
function Qi(e, t, n = $e) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Re({}, n), a = t && s || !t && i !== "post";
  let m;
  if (jn) {
    if (i === "sync") {
      const R = Vr();
      m = R.__watcherHandles || (R.__watcherHandles = []);
    } else if (!a) {
      const R = () => {
      };
      return R.stop = St, R.resume = St, R.pause = St, R;
    }
  }
  let h = We, g;
  if (h && Ai() !== h.scope)
    if (h.scope.active) {
      const R = h.scope.run(() => new Ti());
      R.run(
        () => ar(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              h = null, g && (g.i = null);
            })
          )
        )
      ), r.onStop = () => R.stop();
    } else
      h = null;
  r.call = (R, j, I) => ft(R, h, j, I);
  let w = !1;
  i === "post" ? r.scheduler = (R) => {
    R.i = h, Xe(R, h && h.suspense);
  } : i !== "sync" && (w = !0, r.scheduler = (R, j) => {
    j ? R() : ks(R);
  }), r.augmentJob = (R) => {
    g = R, t && (R.flags |= 4), w && (R.flags |= 2, h && (R.id = h.uid, R.i = h));
  };
  const F = Or(e, t, r);
  return jn && (m ? m.push(F) : a && F()), F;
}
function Hr(e, t, n) {
  const s = this.proxy, l = Pe(e) ? e.includes(".") ? eo(s, e) : () => s[e] : e.bind(s, s);
  let i;
  fe(t) ? i = t : (i = t.handler, n = t);
  const o = Bn(this), r = Qi(l, i.bind(s), n);
  return o(), r;
}
function eo(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const Br = /* @__PURE__ */ Symbol("_vte"), ws = (e) => e.__isTeleport, lt = /* @__PURE__ */ Symbol("_leaveCb"), mn = /* @__PURE__ */ Symbol("_enterCb");
function Ur() {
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
const ut = [Function, Array], to = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: ut,
  onEnter: ut,
  onAfterEnter: ut,
  onEnterCancelled: ut,
  // leave
  onBeforeLeave: ut,
  onLeave: ut,
  onAfterLeave: ut,
  onLeaveCancelled: ut,
  // appear
  onBeforeAppear: ut,
  onAppear: ut,
  onAfterAppear: ut,
  onAppearCancelled: ut
}, Kr = {
  name: "BaseTransition",
  props: to,
  setup(e, { slots: t }) {
    const n = Eo(), s = Ur();
    return () => {
      const l = t.default && lo(t.default(), !0), i = l && l.length ? no(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? te() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ ye(e), { mode: r } = o;
      if (s.isLeaving)
        return Os(i);
      const a = ls(i);
      if (!a)
        return Os(i);
      const m = Zs(
        a,
        o,
        s,
        n
      );
      a.type !== Ge && ln(a, m);
      let h = n.subTree && ls(n.subTree);
      if (h && h.type !== Ge && !en(h, a) && Ln(n.subTree)) {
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
                w.i = n, ks(w);
              } else
                n.update();
            delete g.afterLeave, h = void 0;
          }, Os(i);
        r === "in-out" && a.type !== Ge ? g.delayLeave = (w, F, R) => {
          const j = so(
            s,
            h
          );
          j[String(h.key)] = h, w[lt] = () => {
            F(), w[lt] = void 0, delete m.delayedLeave, delete g.delayLeave, h = void 0;
          }, m.delayedLeave = () => {
            R(), delete m.delayedLeave, delete g.delayLeave, h = void 0;
          };
        } : h = void 0;
      } else h && (h = void 0);
      return i;
    };
  }
};
function no(e) {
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
const qr = Kr;
function so(e, t) {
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
    onLeaveCancelled: R,
    onBeforeAppear: j,
    onAppear: I,
    onAfterAppear: Y,
    onAppearCancelled: L
  } = t, X = String(e.key), C = so(n, e), H = (K, N) => {
    K && ft(
      K,
      s,
      9,
      N
    );
  }, O = (K, N) => {
    const W = N[1];
    H(K, N), ie(K) ? K.every((q) => q.length <= 1) && W() : K.length <= 1 && W();
  }, G = {
    mode: i,
    persisted: o,
    beforeEnter(K) {
      let N = r;
      if (!n.isMounted)
        if (l)
          N = j || r;
        else
          return;
      K[lt] && K[lt](
        !0
        /* cancelled */
      );
      const W = C[X];
      if (W && en(e, W)) {
        let q = W.el[lt];
        if (!q) {
          const D = Ln(W);
          q = D && D.el[lt];
        }
        q && q();
      }
      H(N, [K]);
    },
    enter(K) {
      if (K[lt]) {
        G.delayedLeave && G.delayedLeave();
        return;
      }
      let N = a, W = m, q = h;
      if (!n.isMounted)
        if (l)
          N = I || a, W = Y || m, q = L || h;
        else
          return;
      let D = !1;
      K[mn] = (de) => {
        D || (D = !0, de ? H(q, [K]) : H(W, [K]), G.delayedLeave && G.delayedLeave(), K[mn] = void 0);
      };
      const se = K[mn].bind(null, !1);
      N ? O(N, [K, se]) : se();
    },
    leave(K, N) {
      const W = String(e.key);
      if (K[mn] && K[mn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return N();
      H(g, [K]);
      let q = !1;
      K[lt] = (se) => {
        q || (q = !0, N(), se ? H(R, [K]) : H(F, [K]), K[lt] = void 0, C[W] === e && delete C[W]);
      };
      const D = K[lt].bind(null, !1);
      C[W] = e, w ? O(w, [K, D]) : D();
    },
    clone(K) {
      const N = Zs(K, t, n, s);
      return N.afterLeave = () => {
        G.afterLeave && G.afterLeave();
      }, N.delayLeave = (W, q, D) => {
        G.delayLeave ? G.delayLeave(W, q, D) : D();
      }, N.delayedLeave = () => {
        G.delayedLeave && G.delayedLeave();
      }, N;
    }
  };
  return G;
}
function Os(e) {
  if (xs(e))
    return e = Wt(e), e.children = null, e;
}
function ls(e) {
  if (!xs(e))
    return ws(e.type) && e.children ? no(e.children) : e;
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
      ws(n.type) && ls(n) || n,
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
    const n = po(e.children, !1);
    n && ln(n, t);
  }
}
function lo(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === ce ? (o.patchFlag & 128 && l++, s = s.concat(
      lo(o.children, t, r)
    )) : (t || o.type !== Ge) && s.push(r != null ? Wt(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function Ln(e) {
  if (e.component)
    return Ln(e.component.subTree);
  if (e.type === ce) {
    const t = ie(e.children) && po(e.children, !1);
    return t ? Ln(t) : void 0;
  }
  if (e.type !== Ge)
    return e;
}
// @__NO_SIDE_EFFECTS__
function hn(e, t) {
  return fe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Re({ name: e.name }, t, { setup: e })
  ) : e;
}
function io(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ll(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const is = /* @__PURE__ */ new WeakMap();
function Sn(e, t, n, s, l = !1) {
  if (ie(e)) {
    e.forEach(
      (j, I) => Sn(
        j,
        t && (ie(t) ? t[I] : t),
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
  const i = s.shapeFlag & 4 ? $s(s.component) : s.el, o = l ? null : i, { i: r, r: a } = e, m = t && t.r, h = r.refs === $e ? r.refs = {} : r.refs, g = r.setupState, w = /* @__PURE__ */ ye(g), F = g === $e ? _i : (j) => Ll(h, j) ? !1 : be(w, j), R = (j, I) => !(I && Ll(h, I));
  if (m != null && m !== a) {
    if (Ol(t), Pe(m))
      h[m] = null, F(m) && (g[m] = null);
    else if (/* @__PURE__ */ Ve(m)) {
      const j = t;
      R(m, j.k) && (m.value = null), j.k && (h[j.k] = null);
    }
  }
  if (fe(a))
    Hn(a, r, 12, [o, h]);
  else {
    const j = Pe(a), I = /* @__PURE__ */ Ve(a);
    if (j || I) {
      const Y = () => {
        if (e.f) {
          const L = j ? F(a) ? g[a] : h[a] : R() || !e.k ? a.value : h[e.k];
          if (l)
            ie(L) && rl(L, i);
          else if (ie(L))
            L.includes(i) || L.push(i);
          else if (j)
            h[a] = [i], F(a) && (g[a] = h[a]);
          else {
            const X = [i];
            R(a, e.k) && (a.value = X), e.k && (h[e.k] = X);
          }
        } else j ? (h[a] = o, F(a) && (g[a] = o)) : I && (R(a, e.k) && (a.value = o), e.k && (h[e.k] = o));
      };
      if (o) {
        const L = () => {
          Y(), is.delete(e);
        };
        L.id = -1, is.set(e, L), Xe(L, n);
      } else
        Ol(e), Y();
    }
  }
}
function Ol(e) {
  const t = is.get(e);
  t && (t.flags |= 8, is.delete(e));
}
gs().requestIdleCallback;
gs().cancelIdleCallback;
const $n = (e) => !!e.type.__asyncLoader, xs = (e) => e.type.__isKeepAlive;
function Wr(e, t) {
  oo(e, "a", t);
}
function zr(e, t) {
  oo(e, "da", t);
}
function oo(e, t, n = We) {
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
    () => rl(s[t], l),
    n
  );
  i.flags = 16;
}
function On(e, t, n = We, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      Tt();
      const r = Bn(n), a = ft(t, n, e, o);
      return r(), At(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Vt = (e) => (t, n = We) => {
  (!jn || e === "sp") && On(e, (...s) => t(...s), n);
}, Jr = Vt("bm"), gl = Vt("m"), Yr = Vt(
  "bu"
), Xr = Vt("u"), yl = Vt(
  "bum"
), Zr = Vt("um"), Qr = Vt(
  "sp"
), ea = Vt("rtg"), ta = Vt("rtc");
function na(e, t = We) {
  On("ec", e, t);
}
const sa = "components", ro = /* @__PURE__ */ Symbol.for("v-ndc");
function la(e) {
  return Pe(e) ? ia(sa, e, !1) || e : e || ro;
}
function ia(e, t, n = !0, s = !1) {
  const l = it || We;
  if (l) {
    const i = l.type;
    {
      const r = Ka(
        i,
        !1
      );
      if (r && (r === t || r === et(t) || r === ms(et(t))))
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
  return e && (e[t] || e[et(t)] || e[ms(et(t))]);
}
function Ne(e, t, n, s) {
  let l;
  const i = n, o = ie(e);
  if (o || Pe(e)) {
    const r = o && /* @__PURE__ */ It(e);
    let a = !1, m = !1;
    r && (a = !/* @__PURE__ */ rt(e), m = /* @__PURE__ */ mt(e), e = ys(e)), l = new Array(e.length);
    for (let h = 0, g = e.length; h < g; h++)
      l[h] = t(
        a ? m ? qt(at(e[h])) : at(e[h]) : e[h],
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
  else if (xe(e))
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
const Qs = (e) => e ? Po(e) ? $s(e) : Qs(e.parent) : null, Mn = (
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
    $parent: (e) => Qs(e.parent),
    $root: (e) => Qs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => uo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ks(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Hr.bind(e)
  })
), Rs = (e, t) => e !== $e && !e.__isScriptSetup && be(e, t), oa = {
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
        if (Rs(s, t))
          return o[t] = 1, s[t];
        if (l !== $e && be(l, t))
          return o[t] = 2, l[t];
        if (be(i, t))
          return o[t] = 3, i[t];
        if (n !== $e && be(n, t))
          return o[t] = 4, n[t];
        el && (o[t] = 0);
      }
    }
    const m = Mn[t];
    let h, g;
    if (m)
      return t === "$attrs" && Ue(e.attrs, "get", ""), m(e);
    if (
      // css module (injected by vue-loader)
      (h = r.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== $e && be(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, be(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Rs(l, t) ? (l[t] = n, !0) : s !== $e && be(s, t) ? (s[t] = n, !0) : be(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== $e && r[0] !== "$" && be(e, r) || Rs(t, r) || be(i, r) || be(s, r) || be(Mn, r) || be(l.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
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
function ra(e) {
  const t = uo(e), n = e.proxy, s = e.ctx;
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
    updated: R,
    activated: j,
    deactivated: I,
    beforeDestroy: Y,
    beforeUnmount: L,
    destroyed: X,
    unmounted: C,
    render: H,
    renderTracked: O,
    renderTriggered: G,
    errorCaptured: K,
    serverPrefetch: N,
    // public API
    expose: W,
    inheritAttrs: q,
    // assets
    components: D,
    directives: se,
    filters: de
  } = t;
  if (m && aa(m, s, null), o)
    for (const ue in o) {
      const le = o[ue];
      fe(le) && (s[ue] = le.bind(n));
    }
  if (l) {
    const ue = l.call(n, n);
    xe(ue) && (e.data = /* @__PURE__ */ bs(ue));
  }
  if (el = !0, i)
    for (const ue in i) {
      const le = i[ue], ve = fe(le) ? le.bind(n, n) : fe(le.get) ? le.get.bind(n, n) : St, Te = !fe(le) && fe(le.set) ? le.set.bind(n) : St, ge = Le({
        get: ve,
        set: Te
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
      ao(r[ue], s, n, ue);
  if (a) {
    const ue = fe(a) ? a.call(n) : a;
    Reflect.ownKeys(ue).forEach((le) => {
      Fr(le, ue[le]);
    });
  }
  h && Dl(h, e, "c");
  function oe(ue, le) {
    ie(le) ? le.forEach((ve) => ue(ve.bind(n))) : le && ue(le.bind(n));
  }
  if (oe(Jr, g), oe(gl, w), oe(Yr, F), oe(Xr, R), oe(Wr, j), oe(zr, I), oe(na, K), oe(ta, O), oe(ea, G), oe(yl, L), oe(Zr, C), oe(Qr, N), ie(W))
    if (W.length) {
      const ue = e.exposed || (e.exposed = {});
      W.forEach((le) => {
        Object.defineProperty(ue, le, {
          get: () => n[le],
          set: (ve) => n[le] = ve,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  H && e.render === St && (e.render = H), q != null && (e.inheritAttrs = q), D && (e.components = D), se && (e.directives = se), N && io(e);
}
function aa(e, t, n = St) {
  ie(e) && (e = tl(e));
  for (const s in e) {
    const l = e[s];
    let i;
    xe(l) ? "default" in l ? i = Qn(
      l.from || s,
      l.default,
      !0
    ) : i = Qn(l.from || s) : i = Qn(l), /* @__PURE__ */ Ve(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Dl(e, t, n) {
  ft(
    ie(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ao(e, t, n, s) {
  let l = s.includes(".") ? eo(n, s) : () => n[s];
  if (Pe(e)) {
    const i = t[e];
    fe(i) && sn(l, i);
  } else if (fe(e))
    sn(l, e.bind(n));
  else if (xe(e))
    if (ie(e))
      e.forEach((i) => ao(i, t, n, s));
    else {
      const i = fe(e.handler) ? e.handler.bind(n) : t[e.handler];
      fe(i) && sn(l, i, e);
    }
}
function uo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (m) => os(a, m, o, !0)
  ), os(a, t, o)), xe(t) && i.set(t, a), a;
}
function os(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && os(e, i, n, !0), l && l.forEach(
    (o) => os(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = ua[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const ua = {
  data: jl,
  props: Fl,
  emits: Fl,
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
  watch: fa,
  // provide / inject
  provide: jl,
  inject: ca
};
function jl(e, t) {
  return t ? e ? function() {
    return Re(
      fe(e) ? e.call(this, this) : e,
      fe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ca(e, t) {
  return _n(tl(e), tl(t));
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
function _n(e, t) {
  return e ? Re(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Fl(e, t) {
  return e ? ie(e) && ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Re(
    /* @__PURE__ */ Object.create(null),
    Il(e),
    Il(t ?? {})
  ) : t;
}
function fa(e, t) {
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
      isNativeTag: _i,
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
let da = 0;
function pa(e, t) {
  return function(s, l = null) {
    fe(s) || (s = Re({}, s)), l != null && !xe(l) && (l = null);
    const i = co(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const m = i.app = {
      _uid: da++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Wa,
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
          return F.appContext = i, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(F, h, w), a = !0, m._container = h, h.__vue_app__ = m, $s(F.component);
        }
      },
      onUnmount(h) {
        r.push(h);
      },
      unmount() {
        a && (ft(
          r,
          m._instance,
          16
        ), e(null, m._container), delete m._container.__vue_app__);
      },
      provide(h, g) {
        return i.provides[h] = g, m;
      },
      runWithContext(h) {
        const g = cn;
        cn = m;
        try {
          return h();
        } finally {
          cn = g;
        }
      }
    };
    return m;
  };
}
let cn = null;
const ha = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${et(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function va(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || $e;
  let l = n;
  const i = t.startsWith("update:"), o = i && ha(s, t.slice(7));
  o && (o.trim && (l = n.map((h) => Pe(h) ? h.trim() : h)), o.number && (l = l.map(Vn)));
  let r, a = s[r = Ms(t)] || // also try camelCase event handler (#2249)
  s[r = Ms(et(t))];
  !a && i && (a = s[r = Ms(zt(t))]), a && ft(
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
    e.emitted[r] = !0, ft(
      m,
      e,
      6,
      l
    );
  }
}
const ma = /* @__PURE__ */ new WeakMap();
function fo(e, t, n = !1) {
  const s = n ? ma : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!fe(e)) {
    const a = (m) => {
      const h = fo(m, t, !0);
      h && (r = !0, Re(o, h));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (xe(e) && s.set(e, null), null) : (ie(i) ? i.forEach((a) => o[a] = null) : Re(o, i), xe(e) && s.set(e, o), o);
}
function Cs(e, t) {
  return !e || !ps(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), be(e, t[0].toLowerCase() + t.slice(1)) || be(e, zt(t)) || be(e, t));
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
    ctx: R,
    inheritAttrs: j
  } = e, I = ss(e);
  let Y, L;
  try {
    if (n.shapeFlag & 4) {
      const C = l || s, H = C;
      Y = _t(
        m.call(
          H,
          C,
          h,
          g,
          F,
          w,
          R
        )
      ), L = r;
    } else {
      const C = t;
      Y = _t(
        C.length > 1 ? C(
          g,
          { attrs: r, slots: o, emit: a }
        ) : C(
          g,
          null
        )
      ), L = t.props ? r : ga(r);
    }
  } catch (C) {
    on.length = 0, _s(C, e, 1), Y = Z(Ge);
  }
  let X = Y;
  if (L && j !== !1) {
    const C = Object.keys(L), { shapeFlag: H } = X;
    C.length && H & 7 && (i && C.some(hs) && (L = ya(
      L,
      i
    )), X = Wt(X, L, !1, !0));
  }
  if (n.dirs && (X = Wt(X, null, !1, !0), X.dirs = X.dirs ? X.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const C = ws(X.type) && ls(X) || X;
    ln(C, n.transition);
  }
  return Y = X, ss(I), Y;
}
function po(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (In(l)) {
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
const ga = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ps(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ya = (e, t) => {
  const n = {};
  for (const s in e)
    (!hs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ba(e, t, n) {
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
        if (ho(o, s, w) && !Cs(m, w))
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
    if (!be(e, i) || ho(t, e, i) && !Cs(n, i))
      return !0;
  }
  return !1;
}
function ho(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && xe(s) && xe(l) ? !Nt(s, l) : s !== l;
}
function _a({ vnode: e, parent: t, suspense: n }, s) {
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
function ka(e, t, n, s = !1) {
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
        if (Cs(e.emitsOptions, w))
          continue;
        const F = t[w];
        if (a)
          if (be(i, w))
            F !== i[w] && (i[w] = F, m = !0);
          else {
            const R = et(w);
            l[R] = nl(
              a,
              r,
              R,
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
    yo(e, t, l, i) && (m = !0);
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
function yo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (wn(a))
        continue;
      const m = t[a];
      let h;
      l && be(l, h = et(a)) ? !i || !i.includes(h) ? n[h] = m : (r || (r = {}))[h] = m : Cs(e.emitsOptions, a) || (!(a in s) || m !== s[a]) && (s[a] = m, o = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ ye(n), m = r || $e;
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
          const h = Bn(l);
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
const xa = /* @__PURE__ */ new WeakMap();
function bo(e, t, n = !1) {
  const s = n ? xa : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!fe(e)) {
    const h = (g) => {
      a = !0;
      const [w, F] = bo(g, t, !0);
      Re(o, w), F && r.push(...F);
    };
    !n && t.mixins.length && t.mixins.forEach(h), e.extends && h(e.extends), e.mixins && e.mixins.forEach(h);
  }
  if (!i && !a)
    return xe(e) && s.set(e, tn), tn;
  if (ie(i))
    for (let h = 0; h < i.length; h++) {
      const g = et(i[h]);
      Hl(g) && (o[g] = $e);
    }
  else if (i)
    for (const h in i) {
      const g = et(h);
      if (Hl(g)) {
        const w = i[h], F = o[g] = ie(w) || fe(w) ? { type: w } : Re({}, w), R = F.type;
        let j = !1, I = !0;
        if (ie(R))
          for (let Y = 0; Y < R.length; ++Y) {
            const L = R[Y], X = fe(L) && L.name;
            if (X === "Boolean") {
              j = !0;
              break;
            } else X === "String" && (I = !1);
          }
        else
          j = fe(R) && R.name === "Boolean";
        F[
          0
          /* shouldCast */
        ] = j, F[
          1
          /* shouldCastTrue */
        ] = I, (j || be(F, "default")) && r.push(g);
      }
    }
  const m = [o, r];
  return xe(e) && s.set(e, m), m;
}
function Hl(e) {
  return e[0] !== "$" && !wn(e);
}
const bl = (e) => e === "_" || e === "_ctx" || e === "$stable", _l = (e) => ie(e) ? e.map(_t) : [_t(e)], Ca = (e, t, n) => {
  if (t._n)
    return t;
  const s = Xs((...l) => _l(t(...l)), n);
  return s._c = !1, s;
}, _o = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (bl(l)) continue;
    const i = e[l];
    if (fe(i))
      t[l] = Ca(l, i, s);
    else if (i != null) {
      const o = _l(i);
      t[l] = () => o;
    }
  }
}, ko = (e, t) => {
  const n = _l(t);
  e.slots.default = () => n;
}, wo = (e, t, n) => {
  for (const s in t)
    (n || !bl(s)) && (e[s] = t[s]);
}, Sa = (e, t, n) => {
  const s = e.slots = mo();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (wo(s, t, n), n && Ci(s, "_", l, !0)) : _o(t, s);
  } else t && ko(e, t);
}, $a = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = $e;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : wo(l, t, n) : (i = !t.$stable, _o(t, l)), o = t;
  } else t && (ko(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !bl(r) && o[r] == null && delete l[r];
}, Xe = La;
function Ma(e) {
  return Ta(e);
}
function Ta(e, t) {
  const n = gs();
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
    insertStaticContent: R
  } = e, j = (c, p, y, E = null, $ = null, A = null, v = void 0, b = null, f = !!p.dynamicChildren) => {
    if (c === p)
      return;
    c && !en(c, p) && (E = pe(c), Ce(c, $, A, !0), c = null), p.patchFlag === -2 && (f = !1, p.dynamicChildren = null), p.dynamicChildren && c && c.dynamicChildren && c.dynamicChildren.hasOnce && (p.dynamicChildren === tn && (p.dynamicChildren = []), p.dynamicChildren.hasOnce = !0);
    const { type: d, ref: k, shapeFlag: T } = p;
    switch (d) {
      case Ss:
        I(c, p, y, E);
        break;
      case Ge:
        Y(c, p, y, E);
        break;
      case An:
        c == null && L(p, y, E, v);
        break;
      case ce:
        D(
          c,
          p,
          y,
          E,
          $,
          A,
          v,
          b,
          f
        );
        break;
      default:
        T & 1 ? H(
          c,
          p,
          y,
          E,
          $,
          A,
          v,
          b,
          f
        ) : T & 6 ? se(
          c,
          p,
          y,
          E,
          $,
          A,
          v,
          b,
          f
        ) : (T & 64 || T & 128) && d.process(
          c,
          p,
          y,
          E,
          $,
          A,
          v,
          b,
          f,
          ke
        );
    }
    k != null && $ ? Sn(k, c && c.ref, A, p || c, !p) : k == null && c && c.ref != null && Sn(c.ref, null, A, c, !0);
  }, I = (c, p, y, E) => {
    if (c == null)
      s(
        p.el = r(p.children),
        y,
        E
      );
    else {
      const $ = p.el = c.el;
      p.children !== c.children && m($, p.children);
    }
  }, Y = (c, p, y, E) => {
    c == null ? s(
      p.el = a(p.children || ""),
      y,
      E
    ) : p.el = c.el;
  }, L = (c, p, y, E) => {
    [c.el, c.anchor] = R(
      c.children,
      p,
      y,
      E,
      c.el,
      c.anchor
    );
  }, X = ({ el: c, anchor: p }, y, E) => {
    let $;
    for (; c && c !== p; )
      $ = w(c), s(c, y, E), c = $;
    s(p, y, E);
  }, C = ({ el: c, anchor: p }) => {
    let y;
    for (; c && c !== p; )
      y = w(c), l(c), c = y;
    l(p);
  }, H = (c, p, y, E, $, A, v, b, f) => {
    if (p.type === "svg" ? v = "svg" : p.type === "math" && (v = "mathml"), c == null)
      O(
        p,
        y,
        E,
        $,
        A,
        v,
        b,
        f
      );
    else {
      const d = c.el && c.el._isVueCE ? c.el : null;
      try {
        d && d._beginPatch(), N(
          c,
          p,
          $,
          A,
          v,
          b,
          f
        );
      } finally {
        d && d._endPatch();
      }
    }
  }, O = (c, p, y, E, $, A, v, b) => {
    let f, d;
    const { props: k, shapeFlag: T, transition: Q, dirs: re } = c;
    if (f = c.el = o(
      c.type,
      A,
      k && k.is,
      k
    ), T & 8 ? h(f, c.children) : T & 16 && K(
      c.children,
      f,
      null,
      E,
      $,
      Is(c, A),
      v,
      b
    ), re && Gt(c, null, E, "created"), G(f, c, c.scopeId, v, E), k) {
      for (const we in k)
        we !== "value" && !wn(we) && i(f, we, null, k[we], A, E);
      "value" in k && i(f, "value", null, k.value, A), (d = k.onVnodeBeforeMount) && gt(d, E, c);
    }
    re && Gt(c, null, E, "beforeMount");
    const me = Aa($, Q);
    me ? Q.beforeEnter(f) : Q && !Q.persisted && (f[Pa] = !0), s(f, p, y), ((d = k && k.onVnodeMounted) || me || re) && Xe(() => {
      d && gt(d, E, c), me && Q.enter(f), re && Gt(c, null, E, "mounted");
    }, $);
  }, G = (c, p, y, E, $) => {
    if (y && F(c, y), E)
      for (let A = 0; A < E.length; A++)
        F(c, E[A]);
    if ($) {
      let A = $.subTree;
      if (p === A || So(A.type) && (A.ssContent === p || A.ssFallback === p)) {
        const v = $.vnode;
        G(
          c,
          v,
          v.scopeId,
          v.slotScopeIds,
          $.parent
        );
      }
    }
  }, K = (c, p, y, E, $, A, v, b, f = 0) => {
    for (let d = f; d < c.length; d++) {
      const k = c[d] = b ? kt(c[d]) : _t(c[d]);
      j(
        null,
        k,
        p,
        y,
        E,
        $,
        A,
        v,
        b
      );
    }
  }, N = (c, p, y, E, $, A, v) => {
    const b = p.el = c.el;
    let { patchFlag: f, dynamicChildren: d, dirs: k } = p;
    f |= c.patchFlag & 16;
    const T = c.props || $e, Q = p.props || $e;
    let re;
    if (y && Jt(y, !1), (re = Q.onVnodeBeforeUpdate) && gt(re, y, p, c), k && Gt(p, c, y, "beforeUpdate"), y && Jt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    d && (!c.dynamicChildren || c.dynamicChildren.length !== d.length) && (f = 0, v = !1, d = null), (T.innerHTML && Q.innerHTML == null || T.textContent && Q.textContent == null) && h(b, ""), d ? W(
      c.dynamicChildren,
      d,
      b,
      y,
      E,
      Is(p, $),
      A
    ) : v || le(
      c,
      p,
      b,
      null,
      y,
      E,
      Is(p, $),
      A,
      !1
    ), f > 0) {
      if (f & 16)
        q(b, T, Q, y, $);
      else if (f & 2 && T.class !== Q.class && i(b, "class", null, Q.class, $), f & 4 && i(b, "style", T.style, Q.style, $), f & 8) {
        const me = p.dynamicProps;
        for (let we = 0; we < me.length; we++) {
          const _e = me[we], Ee = T[_e], Fe = Q[_e];
          (Fe !== Ee || _e === "value") && i(b, _e, Ee, Fe, $, y);
        }
      }
      f & 1 && c.children !== p.children && h(b, p.children);
    } else !v && d == null && q(b, T, Q, y, $);
    ((re = Q.onVnodeUpdated) || k) && Xe(() => {
      re && gt(re, y, p, c), k && Gt(p, c, y, "updated");
    }, E);
  }, W = (c, p, y, E, $, A, v) => {
    for (let b = 0; b < p.length; b++) {
      const f = c[b], d = p[b], k = f.el || Tn(f), T = (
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
        T,
        null,
        E,
        $,
        A,
        v,
        !0
      );
    }
  }, q = (c, p, y, E, $) => {
    if (p !== y) {
      if (p !== $e)
        for (const A in p)
          !wn(A) && !(A in y) && i(
            c,
            A,
            p[A],
            null,
            $,
            E
          );
      for (const A in y) {
        if (wn(A)) continue;
        const v = y[A], b = p[A];
        v !== b && A !== "value" && i(c, A, b, v, $, E);
      }
      "value" in y && i(c, "value", p.value, y.value, $);
    }
  }, D = (c, p, y, E, $, A, v, b, f) => {
    const d = p.el = c ? c.el : r(""), k = p.anchor = c ? c.anchor : r("");
    let { patchFlag: T, dynamicChildren: Q, slotScopeIds: re } = p;
    re && (b = b ? b.concat(re) : re), c == null ? (s(d, y, E), s(k, y, E), K(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      y,
      k,
      $,
      A,
      v,
      b,
      f
    )) : T > 0 && T & 64 && Q && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === Q.length ? (W(
      c.dynamicChildren,
      Q,
      y,
      $,
      A,
      v,
      b
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || $ && p === $.subTree) && xo(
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
      A,
      v,
      b,
      f
    );
  }, se = (c, p, y, E, $, A, v, b, f) => {
    p.slotScopeIds = b, c == null ? p.shapeFlag & 512 ? $.ctx.activate(
      p,
      y,
      E,
      v,
      f
    ) : de(
      p,
      y,
      E,
      $,
      A,
      v,
      f
    ) : Me(c, p, f);
  }, de = (c, p, y, E, $, A, v) => {
    const b = c.component = Na(
      c,
      E,
      $
    );
    if (xs(c) && (b.ctx.renderer = ke), Va(b, !1, v), b.asyncDep) {
      if ($ && $.registerDep(
        b,
        oe,
        v,
        A
      ), !c.el) {
        const f = b.subTree = Z(Ge);
        Y(null, f, p, y), c.placeholder = f.el;
      }
    } else
      oe(
        b,
        c,
        p,
        y,
        $,
        A,
        v
      );
  }, Me = (c, p, y) => {
    const E = p.component = c.component;
    if (ba(c, p, y))
      if (E.asyncDep && !E.asyncResolved) {
        p.el = c.el, p.placeholder = c.placeholder, ue(E, p, y);
        return;
      } else
        E.next = p, E.update();
    else
      p.el = c.el, p.placeholder = c.placeholder, E.vnode = p;
  }, oe = (c, p, y, E, $, A, v) => {
    const b = () => {
      if (c.isMounted) {
        let { next: T, bu: Q, u: re, parent: me, vnode: we } = c;
        {
          const nt = Co(c);
          if (nt) {
            T && (T.el = we.el, ue(c, T, v)), nt.asyncDep.then(() => {
              const dt = () => {
                c.job.flags & 8 || ($ && $.pendingBranch ? Xe(dt, $) : d());
              };
              dt.flags = 48, Xe(dt, $);
            });
            return;
          }
        }
        let _e = T, Ee;
        Jt(c, !1), T ? (T.el = we.el, ue(c, T, v)) : T = we, Q && Zn(Q), (Ee = T.props && T.props.onVnodeBeforeUpdate) && gt(Ee, me, T, we), Jt(c, !0);
        const Fe = Nl(c), tt = c.subTree;
        c.subTree = Fe, j(
          tt,
          Fe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            tt.el || Tn(tt)
          ),
          // anchor may have changed if it's in a fragment
          pe(tt),
          c,
          $,
          A
        ), T.el = Fe.el, _e === null && _a(c, Fe.el), re && Xe(re, $), (Ee = T.props && T.props.onVnodeUpdated) && Xe(
          () => gt(Ee, me, T, we),
          $
        );
      } else {
        let T;
        const { el: Q, props: re } = p, { bm: me, m: we, parent: _e, root: Ee, type: Fe } = c, tt = $n(p);
        Jt(c, !1), me && Zn(me), !tt && (T = re && re.onVnodeBeforeMount) && gt(T, _e, p), Jt(c, !0);
        {
          Ee.ce && Ee.ce._hasShadowRoot() && Ee.ce._injectChildStyle(
            Fe,
            c.parent ? c.parent.type : void 0
          );
          const nt = c.subTree = Nl(c);
          j(
            null,
            nt,
            y,
            E,
            c,
            $,
            A
          ), p.el = nt.el;
        }
        if (we && Xe(we, $), !tt && (T = re && re.onVnodeMounted)) {
          const nt = p;
          Xe(
            () => gt(T, _e, nt),
            $
          );
        }
        (p.shapeFlag & 256 || _e && $n(_e.vnode) && _e.vnode.shapeFlag & 256) && c.a && Xe(c.a, $), c.isMounted = !0, p = y = E = null;
      }
    };
    c.scope.on();
    const f = c.effect = new Ei(b);
    c.scope.off();
    const d = c.update = f.run.bind(f), k = c.job = f.runIfDirty.bind(f);
    k.i = c, k.id = c.uid, f.scheduler = () => ks(k), Jt(c, !0), d();
  }, ue = (c, p, y) => {
    p.component = c;
    const E = c.vnode.props;
    c.vnode = p, c.next = null, wa(c, p.props, E, y), $a(c, p.children, y), Tt(), Ji(c), At();
  }, le = (c, p, y, E, $, A, v, b, f = !1) => {
    const d = c && c.children, k = c ? c.shapeFlag : 0, T = p.children, { patchFlag: Q, shapeFlag: re } = p;
    if (Q > 0) {
      if (Q & 128) {
        Te(
          d,
          T,
          y,
          E,
          $,
          A,
          v,
          b,
          f
        );
        return;
      } else if (Q & 256) {
        ve(
          d,
          T,
          y,
          E,
          $,
          A,
          v,
          b,
          f
        );
        return;
      }
    }
    re & 8 ? (k & 16 && U(d, $, A), T !== d && h(y, T)) : k & 16 ? re & 16 ? Te(
      d,
      T,
      y,
      E,
      $,
      A,
      v,
      b,
      f
    ) : U(d, $, A, !0) : (k & 8 && h(y, ""), re & 16 && K(
      T,
      y,
      E,
      $,
      A,
      v,
      b,
      f
    ));
  }, ve = (c, p, y, E, $, A, v, b, f) => {
    c = c || tn, p = p || tn;
    const d = c.length, k = p.length, T = Math.min(d, k);
    let Q;
    for (Q = 0; Q < T; Q++) {
      const re = p[Q] = f ? kt(p[Q]) : _t(p[Q]);
      j(
        c[Q],
        re,
        y,
        null,
        $,
        A,
        v,
        b,
        f
      );
    }
    d > k ? U(
      c,
      $,
      A,
      !0,
      !1,
      T
    ) : K(
      p,
      y,
      E,
      $,
      A,
      v,
      b,
      f,
      T
    );
  }, Te = (c, p, y, E, $, A, v, b, f) => {
    let d = 0;
    const k = p.length;
    let T = c.length - 1, Q = k - 1;
    for (; d <= T && d <= Q; ) {
      const re = c[d], me = p[d] = f ? kt(p[d]) : _t(p[d]);
      if (en(re, me))
        j(
          re,
          me,
          y,
          null,
          $,
          A,
          v,
          b,
          f
        );
      else
        break;
      d++;
    }
    for (; d <= T && d <= Q; ) {
      const re = c[T], me = p[Q] = f ? kt(p[Q]) : _t(p[Q]);
      if (en(re, me))
        j(
          re,
          me,
          y,
          null,
          $,
          A,
          v,
          b,
          f
        );
      else
        break;
      T--, Q--;
    }
    if (d > T) {
      if (d <= Q) {
        const re = Q + 1, me = re < k ? p[re].el : E;
        for (; d <= Q; )
          j(
            null,
            p[d] = f ? kt(p[d]) : _t(p[d]),
            y,
            me,
            $,
            A,
            v,
            b,
            f
          ), d++;
      }
    } else if (d > Q)
      for (; d <= T; )
        Ce(c[d], $, A, !0), d++;
    else {
      const re = d, me = d, we = /* @__PURE__ */ new Map();
      for (d = me; d <= Q; d++) {
        const Je = p[d] = f ? kt(p[d]) : _t(p[d]);
        Je.key != null && we.set(Je.key, d);
      }
      let _e, Ee = 0;
      const Fe = Q - me + 1;
      let tt = !1, nt = 0;
      const dt = new Array(Fe);
      for (d = 0; d < Fe; d++) dt[d] = 0;
      for (d = re; d <= T; d++) {
        const Je = c[d];
        if (Ee >= Fe) {
          Ce(Je, $, A, !0);
          continue;
        }
        let st;
        if (Je.key != null)
          st = we.get(Je.key);
        else
          for (_e = me; _e <= Q; _e++)
            if (dt[_e - me] === 0 && en(Je, p[_e])) {
              st = _e;
              break;
            }
        st === void 0 ? Ce(Je, $, A, !0) : (dt[st - me] = d + 1, st >= nt ? nt = st : tt = !0, j(
          Je,
          p[st],
          y,
          null,
          $,
          A,
          v,
          b,
          f
        ), Ee++);
      }
      const Un = tt ? Ea(dt) : tn;
      for (_e = Un.length - 1, d = Fe - 1; d >= 0; d--) {
        const Je = me + d, st = p[Je], P = p[Je + 1], M = Je + 1 < k ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          P.el || Tn(P)
        ) : E;
        dt[d] === 0 ? j(
          null,
          st,
          y,
          M,
          $,
          A,
          v,
          b,
          f
        ) : tt && (_e < 0 || d !== Un[_e] ? ge(st, y, M, 2) : _e--);
      }
    }
  }, ge = (c, p, y, E, $ = null) => {
    const { el: A, type: v, transition: b, children: f, shapeFlag: d } = c;
    if (d & 6) {
      ge(c.component.subTree, p, y, E);
      return;
    }
    if (d & 128) {
      c.suspense.move(p, y, E);
      return;
    }
    if (d & 64) {
      v.move(c, p, y, ke);
      return;
    }
    if (v === ce) {
      s(A, p, y);
      for (let T = 0; T < f.length; T++)
        ge(f[T], p, y, E);
      s(c.anchor, p, y);
      return;
    }
    if (v === An) {
      X(c, p, y);
      return;
    }
    if (E !== 2 && d & 1 && b)
      if (E === 0)
        b.persisted && !A[lt] ? s(A, p, y) : (b.beforeEnter(A), s(A, p, y), Xe(() => b.enter(A), $));
      else {
        const { leave: T, delayLeave: Q, afterLeave: re } = b, me = () => {
          c.ctx.isUnmounted ? l(A) : s(A, p, y);
        }, we = () => {
          const _e = A._isLeaving || !!A[lt];
          A._isLeaving && A[lt](
            !0
            /* cancelled */
          ), b.persisted && !_e ? me() : T(A, () => {
            me(), re && re();
          });
        };
        Q ? Q(A, me, we) : we();
      }
    else
      s(A, p, y);
  }, Ce = (c, p, y, E = !1, $ = !1) => {
    const {
      type: A,
      props: v,
      ref: b,
      children: f,
      dynamicChildren: d,
      shapeFlag: k,
      patchFlag: T,
      dirs: Q,
      cacheIndex: re,
      memo: me
    } = c;
    if ((T === -2 || d && d.hasOnce) && ($ = !1), b != null && (Tt(), Sn(b, null, y, c, !0), At()), re != null && (!c.ctx || c.ctx === p) && (p.renderCache[re] = void 0), k & 256 && p.ctx.deactivate(c))
      return;
    const we = k & 1 && Q, _e = !$n(c);
    let Ee;
    if (_e && (Ee = v && v.onVnodeBeforeUnmount) && gt(Ee, p, c), k & 6)
      B(c.component, y, E);
    else {
      if (k & 128) {
        c.suspense.unmount(y, E);
        return;
      }
      we && Gt(c, null, p, "beforeUnmount"), k & 64 ? c.type.remove(
        c,
        p,
        y,
        ke,
        E
      ) : d && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !d.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (A !== ce || T > 0 && T & 64) ? U(
        d,
        p,
        y,
        !1,
        !0
      ) : (A === ce && T & 384 || !$ && k & 16) && U(f, p, y), E && He(c);
    }
    const Fe = me != null && re == null;
    (_e && (Ee = v && v.onVnodeUnmounted) || we || Fe) && Xe(() => {
      Ee && gt(Ee, p, c), we && Gt(c, null, p, "unmounted"), Fe && (c.el = null);
    }, y);
  }, He = (c) => {
    const { type: p, el: y, anchor: E, transition: $ } = c, A = p === ce;
    if (A && !$) {
      Ke(y, E);
      return;
    }
    if (p === An) {
      C(c), $ && !$.persisted && $.afterLeave && $.afterLeave();
      return;
    }
    const v = A ? Ln(c) : c, b = () => {
      A ? g(y) && Ke(y, E) : l(y), $ && !$.persisted && $.afterLeave && $.afterLeave();
    };
    if (v && v.shapeFlag & 1 && $ && !$.persisted) {
      const { leave: f, delayLeave: d } = $, k = v.el, T = () => f(k, b);
      d ? d(k, b, T) : T();
    } else
      b();
  }, Ke = (c, p) => {
    let y;
    for (; c !== p; )
      y = w(c), l(c), c = y;
    l(p);
  }, B = (c, p, y) => {
    const { bum: E, scope: $, job: A, subTree: v, um: b, m: f, a: d } = c;
    Bl(f), Bl(d), E && Zn(E), $.stop(), A ? (A.flags |= 8, Ce(v, c, p, y)) : v && (v.transition = c.vnode.transition, Ce(v, c, p, y)), b && Xe(b, p);
    const k = () => {
      c.isUnmounted = !0;
    };
    k.flags = 16, Xe(k, p);
  }, U = (c, p, y, E = !1, $ = !1, A = 0) => {
    for (let v = A; v < c.length; v++)
      Ce(c[v], p, y, E, $);
  }, pe = (c) => {
    if (c.shapeFlag & 6)
      return pe(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const p = w(c.anchor || c.el), y = p && p[Br];
    return y ? w(y) : p;
  }, Ie = (c, p, y) => {
    const E = c && p._vnode ? void 0 : c && c.component ? c.component.uid : Fa();
    jr(() => {
      c == null ? p._vnode && Ce(p._vnode, null, null, !0) : j(
        p._vnode || null,
        c,
        p,
        null,
        null,
        null,
        y
      ), p._vnode = c;
    }, E);
  }, ke = {
    p: j,
    um: Ce,
    m: ge,
    r: He,
    mt: de,
    mc: K,
    pc: le,
    pbc: W,
    n: pe,
    o: e
  };
  return {
    render: Ie,
    hydrate: void 0,
    createApp: pa(Ie)
  };
}
function Is({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Jt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Aa(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function xo(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (ie(s) && ie(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = kt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && xo(o, r)), r.type === Ss && (r.patchFlag === -1 && (r = l[i] = kt(r)), r.el = o.el), r.type === An && (r = l[i] = kt(r), r.el = o.el, r.anchor = o.anchor), r.type === Ge && !r.el && (r.el = o.el);
    }
}
function Ea(e) {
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
function Co(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Co(t);
}
function Bl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Tn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Tn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Tn(n.activeBranch) : null;
}
const So = (e) => e.__isSuspense, Pa = /* @__PURE__ */ Symbol("_deferredEnter");
function La(e, t) {
  t && t.pendingBranch ? ie(e) ? t.effects.push(...e) : t.effects.push(e) : Dr(e);
}
const ce = /* @__PURE__ */ Symbol.for("v-fgt"), Ss = /* @__PURE__ */ Symbol.for("v-txt"), Ge = /* @__PURE__ */ Symbol.for("v-cmt"), An = /* @__PURE__ */ Symbol.for("v-stc"), on = [];
let ot = null;
function x(e = !1) {
  on.push(ot = e ? null : []);
}
function $o() {
  on.pop(), ot = on[on.length - 1] || null;
}
let Rn = 1;
function rs(e, t = !1) {
  Rn += e, e < 0 && ot && t && (ot.hasOnce = !0);
}
function Mo(e) {
  return e.dynamicChildren = Rn > 0 ? ot || tn : null, $o(), Rn > 0 && ot && ot.push(e), e;
}
function S(e, t, n, s, l, i) {
  return Mo(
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
  return Mo(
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
function In(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function en(e, t) {
  return e.type === t.type && e.key === t.key;
}
const To = ({ key: e }) => e ?? null, es = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Pe(e) || /* @__PURE__ */ Ve(e) || fe(e) ? { i: it, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, l = null, i = e === ce ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && To(t),
    ref: t && es(t),
    scopeId: Zi,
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
  return r ? (as(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Pe(n) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  ot && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && ot.push(a), a;
}
const Z = Oa;
function Oa(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === ro) && (e = Ge), In(e)) {
    const r = Wt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && as(r, n), Rn > 0 && !i && ot) {
      const a = r.shapeFlag & 6 ? ot.indexOf(e) : -1;
      a > -1 ? ot[a] = r : ot.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (qa(e) && (e = e.__vccOpts), t) {
    t = Ra(t);
    let { class: r, style: a } = t;
    r && !Pe(r) && (t.class = ze(r)), xe(a) && (/* @__PURE__ */ ml(a) && !ie(a) && (a = Re({}, a)), t.style = $t(a));
  }
  const o = Pe(e) ? 1 : So(e) ? 128 : ws(e) ? 64 : xe(e) ? 4 : fe(e) ? 2 : 0;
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
function Ra(e) {
  return e ? /* @__PURE__ */ ml(e) ? Re({}, e) : go(e) ? Re({}, e[Oo] || e) : e : null;
}
function Wt(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: a } = e, m = t ? Da(l || {}, t) : l, h = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: m,
    key: m && To(m),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? ie(i) ? i.concat(es(t)) : [i, es(t)] : es(t)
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
    ssContent: e.ssContent && Wt(e.ssContent),
    ssFallback: e.ssFallback && Wt(e.ssFallback),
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
function ae(e = " ", t = 0) {
  return Z(Ss, null, e, t);
}
function Ia(e, t) {
  const n = Z(An, null, e);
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
  ) : In(e) ? kt(e) : Z(Ss, null, String(e));
}
function kt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Wt(e);
}
function as(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ie(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), as(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !go(t) ? t._ctx = it : l === 3 && it && (it.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (fe(t)) {
    if (s & 65) {
      as(e, { default: t });
      return;
    }
    t = { default: t, _ctx: it }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [ae(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Da(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = ze([t.class, s.class]));
      else if (l === "style")
        t.style = $t([t.style, s.style]);
      else if (ps(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(ie(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !hs(l) && (t[l] = o);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function gt(e, t, n, s = null) {
  ft(e, t, 7, [
    n,
    s
  ]);
}
const ja = /* @__PURE__ */ co();
let Ao = 0;
function Fa() {
  return Ao;
}
function Na(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || ja, i = {
    uid: Ao++,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = va.bind(null, i), e.ce && e.ce(i), i;
}
let We = null;
const Eo = () => We || it;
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
    (n) => We = n
  ), Dn = t(
    "__VUE_SSR_SETTERS__",
    (n) => jn = n
  );
}
const Bn = (e) => {
  const t = We;
  return us(e), e.scope.on(), () => {
    e.scope.off(), us(t);
  };
}, Ul = () => {
  We && We.scope.off(), us(null);
};
function Po(e) {
  return e.vnode.shapeFlag & 4;
}
let jn = !1;
function Va(e, t = !1, n = !1) {
  t && Dn(t);
  const { props: s, children: l } = e.vnode, i = Po(e);
  ka(e, s, i, t), Sa(e, l, n || t);
  const o = i ? Ha(e, t) : void 0;
  return t && Dn(!1), o;
}
function Ha(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, oa);
  const { setup: s } = n;
  if (s) {
    Tt();
    const l = e.setupContext = s.length > 1 ? Ua(e) : null, i = Bn(e), o = Hn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = ki(o);
    if (At(), i(), (r || e.sp) && !$n(e) && io(e), r) {
      if (o.then(Ul, Ul), t)
        return o.then((a) => {
          Dn(!0);
          try {
            Kl(e, a, t);
          } finally {
            Dn(!1);
          }
        }).catch((a) => {
          _s(a, e, 0, void 0, !0), e.ssrRender = (m, h) => h("<!---->");
        });
      e.asyncDep = o;
    } else
      Kl(e, o);
  } else
    Lo(e);
}
function Kl(e, t, n) {
  fe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : xe(t) && (e.setupState = Wi(t)), Lo(e);
}
function Lo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || St);
  {
    const l = Bn(e);
    Tt();
    try {
      ra(e);
    } finally {
      At(), l();
    }
  }
}
const Oo = /* @__PURE__ */ Symbol(), Ba = {
  get(e, t) {
    return Ue(e, "get", ""), t === Oo ? e : e[t];
  }
};
function Ua(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ba),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function $s(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Wi(Mr(e.exposed)), {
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
function Ka(e, t = !0) {
  return fe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function qa(e) {
  return fe(e) && "__vccOpts" in e;
}
const Le = (e, t) => /* @__PURE__ */ Pr(e, t, jn);
function cs(e, t, n) {
  try {
    rs(-1);
    const s = arguments.length;
    return s === 2 ? xe(t) && !ie(t) ? In(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && In(n) && (n = [n]), Z(e, t, n));
  } finally {
    rs(1);
  }
}
const Wa = "3.5.48";
let sl;
const ql = typeof window < "u" && window.trustedTypes;
if (ql)
  try {
    sl = /* @__PURE__ */ ql.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ro = sl ? (e) => sl.createHTML(e) : (e) => e, za = "http://www.w3.org/2000/svg", Ga = "http://www.w3.org/1998/Math/MathML", Lt = typeof document < "u" ? document : null, Wl = Lt && /* @__PURE__ */ Lt.createElement("template"), Ja = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? Lt.createElementNS(za, e) : t === "mathml" ? Lt.createElementNS(Ga, e) : n ? Lt.createElement(e, { is: n }) : Lt.createElement(e);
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
      Wl.innerHTML = Ro(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Wl.content;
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
}, Ya = /* @__PURE__ */ Re(
  {},
  to,
  Io
), Xa = (e) => (e.displayName = "Transition", e.props = Ya, e), zl = /* @__PURE__ */ Xa(
  (e, { slots: t }) => cs(qr, Za(e), t)
), Yt = (e, t = []) => {
  ie(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Gl = (e) => e ? ie(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Za(e) {
  const t = {};
  for (const D in e)
    D in Io || (t[D] = e[D]);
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
  } = e, R = Qa(l), j = R && R[0], I = R && R[1], {
    onBeforeEnter: Y,
    onEnter: L,
    onEnterCancelled: X,
    onLeave: C,
    onLeaveCancelled: H,
    onBeforeAppear: O = Y,
    onAppear: G = L,
    onAppearCancelled: K = X
  } = t, N = (D, se, de, Me) => {
    D._enterResolve = void 0, D._enterCancelled = Me, Xt(D, se ? h : r), Xt(D, se ? m : o), de && de();
  }, W = (D, se) => {
    D._leaveResolve = void 0, D._isLeaving = !1, Xt(D, g), Xt(D, F), Xt(D, w), se && se();
  }, q = (D) => (se, de) => {
    const Me = D ? G : L, oe = () => {
      se._enterResolve === oe && N(se, D, de);
    };
    se._enterResolve = oe, Yt(Me, [se, oe]), Jl(() => {
      Xt(se, D ? a : i), se._enterResolve === oe && (Pt(se, D ? h : r), Gl(Me) || Yl(se, s, j, oe));
    });
  };
  return Re(t, {
    onBeforeEnter(D) {
      Yt(Y, [D]), Pt(D, i), Pt(D, o);
    },
    onBeforeAppear(D) {
      Yt(O, [D]), Pt(D, a), Pt(D, m);
    },
    onEnter: q(!1),
    onAppear: q(!0),
    onLeave(D, se) {
      D._isLeaving = !0;
      const de = () => {
        D._leaveResolve === de && W(D, se);
      };
      D._leaveResolve = de, Pt(D, g), D._enterCancelled ? (Pt(D, w), Ql(D)) : (Ql(D), Pt(D, w)), Jl(() => {
        D._leaveResolve === de && (Xt(D, g), Pt(D, F), Gl(C) || Yl(D, s, I, de));
      }), Yt(C, [D, de]);
    },
    onEnterCancelled(D) {
      N(D, !1, void 0, !0), Yt(X, [D]);
    },
    onAppearCancelled(D) {
      N(D, !0, void 0, !0), Yt(K, [D]);
    },
    onLeaveCancelled(D) {
      W(D), Yt(H, [D]);
    }
  });
}
function Qa(e) {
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
function Xt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Fn];
  n && (n.delete(t), n.size || (e[Fn] = void 0));
}
function Jl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let eu = 0;
function Yl(e, t, n, s) {
  const l = e._endId = ++eu, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: a } = tu(e, t);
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
function tu(e, t) {
  const n = window.getComputedStyle(e), s = (R) => (n[R] || "").split(", "), l = s(`${Ht}Delay`), i = s(`${Ht}Duration`), o = Xl(l, i), r = s(`${gn}Delay`), a = s(`${gn}Duration`), m = Xl(r, a);
  let h = null, g = 0, w = 0;
  t === Ht ? o > 0 && (h = Ht, g = o, w = i.length) : t === gn ? m > 0 && (h = gn, g = m, w = a.length) : (g = Math.max(o, m), h = g > 0 ? o > m ? Ht : gn : null, w = h ? h === Ht ? i.length : a.length : 0);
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
function nu(e, t, n) {
  const s = e[Fn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const fs = /* @__PURE__ */ Symbol("_vod"), Do = /* @__PURE__ */ Symbol("_vsh"), su = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[fs] = lu(e, n);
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
function lu(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (jo(zn || (zn = document.createElement("div")), null, s), n = zn.style.display, zn.style.cssText = ""), n === "none" ? "" : n;
}
const iu = /* @__PURE__ */ Symbol(""), ou = /(?:^|;)\s*display\s*:/;
function jo(e, t, n) {
  const s = e.style, l = Pe(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (Pe(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && kn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && kn(s, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const r = n[o];
      r != null ? au(
        e,
        o,
        !Pe(t) && t ? t[o] : void 0,
        r
      ) || kn(s, o, r) : kn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[iu];
      o && (n += ";" + o), s.cssText = n, i = ou.test(n);
    }
  } else t && e.removeAttribute("style");
  fs in e && ((!l || t !== n) && (e[fs] = i ? s.display : ""), e[Do] && (s.display = "none"));
}
const Gn = /\s*!important$/;
function kn(e, t, n) {
  if (ie(n))
    n.forEach((s) => kn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Gn.test(n) ? e.setProperty(t, n.replace(Gn, ""), "important") : e.setProperty(t, n);
  else {
    const s = ru(e, t);
    Gn.test(n) ? e.setProperty(
      zt(s),
      n.replace(Gn, ""),
      "important"
    ) : e[s] = n;
  }
}
const ei = ["Webkit", "Moz", "ms"], js = {};
function ru(e, t) {
  const n = js[t];
  if (n)
    return n;
  let s = et(t);
  if (s !== "filter" && s in e)
    return js[t] = s;
  s = ms(s);
  for (let l = 0; l < ei.length; l++) {
    const i = ei[l] + s;
    if (i in e)
      return js[t] = i;
  }
  return t;
}
function au(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Pe(s) && n === s;
}
const ti = "http://www.w3.org/1999/xlink";
function ni(e, t, n, s, l, i = ir(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ti, t.slice(6, t.length)) : e.setAttributeNS(ti, t, n) : n == null || i && !Si(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Mt(n) ? String(n) : n
  );
}
function si(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ro(n) : n);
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
    r === "boolean" ? n = Si(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
function uu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const li = /* @__PURE__ */ Symbol("_vei");
function cu(e, t, n, s, l = null) {
  const i = e[li] || (e[li] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = pu(t);
    if (s) {
      const m = i[t] = mu(
        s,
        l
      );
      Ut(e, r, m, a);
    } else o && (uu(e, r, o, a), i[t] = void 0);
  }
}
const fu = /(Once|Passive|Capture)$/, du = /^on:?(?:Once|Passive|Capture)$/;
function pu(e) {
  let t, n;
  for (; (n = e.match(fu)) && !du.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let Fs = 0;
const hu = /* @__PURE__ */ Promise.resolve(), vu = () => Fs || (hu.then(() => Fs = 0), Fs = Date.now());
function mu(e, t) {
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
        m && ft(
          m,
          t,
          5,
          r
        );
      }
    } else
      ft(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = vu(), n;
}
const ii = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, gu = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? nu(e, s, o) : t === "style" ? jo(e, n, s) : ps(t) ? hs(t) || cu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : yu(e, t, s, o)) ? (si(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ni(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (bu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Pe(s))) ? si(e, et(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ni(e, t, s, o));
};
function yu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ii(t) && fe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return ii(t) && Pe(n) ? !1 : t in e;
}
function bu(e, t) {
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
  return ie(t) ? (n) => Zn(t, n) : t;
};
function _u(e) {
  e.target.composing = !0;
}
function oi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ct = /* @__PURE__ */ Symbol("_assign"), Jn = /* @__PURE__ */ Symbol("_initialValue");
function Ns(e, t, n) {
  return t && (e = e.trim()), n && (e = Vn(e)), e;
}
const ct = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Jn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Jn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Ct] = dn(l);
    const i = s || l.props && l.props.type === "number";
    Ut(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Ct](Ns(e.value, n, i));
    }), (n || i) && Ut(e, "change", () => {
      e.value = Ns(e.value, n, i);
    }), t || (Ut(e, "compositionstart", _u), Ut(e, "compositionend", oi), Ut(e, "change", oi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Jn];
    delete e[Jn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Ct](Ns(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[Ct] = dn(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Vn(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const m = e.getRootNode();
    (m instanceof Document || m instanceof ShadowRoot) && m.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a);
  }
}, ku = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ct] = dn(n), Ut(e, "change", () => {
      const s = e._modelValue, l = Nn(e), i = e.checked, o = e[Ct];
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
        o(Fo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ri,
  beforeUpdate(e, t, n) {
    e[Ct] = dn(n), ri(e, t, n);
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
    l = Nt(t, Fo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const wu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, Ut(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? Vn(Nn(a)) : Nn(a)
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
    }), e[Ct] = dn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    ai(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Ct] = dn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !xu(t, s[1], s[0])) && ai(e, t, n);
  }
};
function xu(e, t, n) {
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
      const r = e.options[i], a = Nn(r);
      if (s)
        if (l) {
          const m = typeof a;
          m === "string" || m === "number" ? r.selected = t.some((h) => String(h) === String(a)) : r.selected = ul(t, a) > -1;
        } else
          r.selected = t.has(a) || n && typeof a == "string" && t.has(Vn(a));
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
const Cu = ["ctrl", "shift", "alt", "meta"], Su = {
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
  exact: (e, t) => Cu.some((n) => e[`${n}Key`] && !t.includes(n))
}, qe = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = Su[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, $u = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Yn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = zt(o.key);
    if (t.some(
      (a) => a === r || $u[a] === r
    ))
      return e(o);
  });
}, Mu = /* @__PURE__ */ Re({ patchProp: gu }, Ja);
let ui;
function Tu() {
  return ui || (ui = Ma(Mu));
}
const Au = ((...e) => {
  const t = Tu().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Pu(s);
    if (!l) return;
    const i = t._component;
    !fe(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, Eu(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function Eu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Pu(e) {
  return Pe(e) ? document.querySelector(e) : e;
}
const ci = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Lu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Ou = (e) => {
  const t = Lu(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Ru = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Xn = {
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
const Iu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: a }) => cs(
  "svg",
  {
    ...Xn,
    width: e || Xn.width,
    height: e || Xn.height,
    stroke: s || Xn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Ru(
      "lucide",
      ...i ? [`lucide-${ci(Ou(i))}-icon`, `lucide-${ci(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((m) => cs(...m)), ...a.default ? [a.default()] : []]
);
const he = (e, t) => (n, { slots: s }) => cs(
  Iu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Du = he("arrow-down-wide-narrow", [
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
const ll = he("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const ju = he("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const No = he("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const il = he("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const ds = he("chevron-right", [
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
const kl = he("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Fu = he("folder-search", [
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
const Nu = he("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Vu = he("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Hu = he("grid-3x3", [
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
const Bu = he("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Uu = he("layers", [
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
const Ku = he("maximize-2", [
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
const Wu = he("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const zu = he("pencil", [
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
const Gu = he("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Ju = he("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Yu = he("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Xu = he("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Zu = he("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Qu = he("sliders-horizontal", [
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
const ec = he("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const tc = he("volume-2", [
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
const nc = he("volume-x", [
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
const sc = he("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const lc = he("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), ic = { class: "firm" }, oc = ["src"], rc = { class: "monogram" }, ac = ["src"], uc = { class: "row" }, cc = {
  key: 0,
  class: "tag firmKind"
}, fc = { key: 0 }, dc = { key: 1 }, pc = { class: "tools" }, hc = ["href"], vc = ["href"], mc = { class: "row" }, gc = { class: "row" }, yc = ["src"], bc = ["value"], _c = ["value"], kc = { class: "row" }, wc = { role: "alert" }, xc = ["disabled"], Cc = /* @__PURE__ */ hn({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ z(), s = /* @__PURE__ */ z(!1), l = /* @__PURE__ */ z(""), i = /* @__PURE__ */ z(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Le(() => o[t.firm.type || ""] || ""), m = Le(() => Object.entries(t.firm.links || {}).filter(([, j]) => /^https?:\/\//i.test(j))), h = Le(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = Le(() => t.firm.aliases?.filter((j) => j !== t.title).join("  ·  "));
    function w() {
      const j = n.value.querySelector("form");
      j.reset(), j.elements.namedItem("desc").value = t.firm.desc || "", j.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = h.value, l.value = "", n.value.showModal();
    }
    async function F(j) {
      const I = j.target.files?.[0];
      if (!I) return;
      if (I.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const Y = new FileReader();
      Y.onload = () => {
        i.value = String(Y.result), l.value = "";
      }, Y.readAsDataURL(I);
    }
    async function R(j) {
      const I = new FormData(j.target), Y = { desc: I.get("desc"), homepage: I.get("homepage") };
      i.value !== h.value && (Y.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: L, revision: X } = t.firm, C = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: L, expected: X, patch: Y }) });
        if (!C.ok) throw Error((await C.json()).error);
        location.reload();
      } catch (L) {
        l.value = String(L), s.value = !1;
      }
    }
    return (j, I) => (x(), S(ce, null, [
      u("section", ic, [
        e.background ? (x(), S("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, oc)) : te("", !0),
        u("div", rc, [
          h.value ? (x(), S("img", {
            key: 0,
            src: h.value,
            alt: ""
          }, null, 8, ac)) : (x(), S(ce, { key: 1 }, [
            ae(V(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        u("div", null, [
          u("div", uc, [
            u("span", null, [
              I[2] || (I[2] = u("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (x(), S("span", cc, V(a.value), 1)) : te("", !0)
            ]),
            e.firm.revision ? (x(), S("button", {
              key: 0,
              class: "editFirm",
              onClick: w
            }, [
              Z(ee(zu), { size: 14 }),
              I[3] || (I[3] = ae(" 编辑资料", -1))
            ])) : te("", !0)
          ]),
          g.value ? (x(), S("small", fc, V(g.value), 1)) : te("", !0),
          e.firm.desc ? (x(), S("p", dc, V(e.firm.desc), 1)) : te("", !0),
          u("div", pc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (x(), S("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              I[4] || (I[4] = ae("官网 ", -1)),
              Z(ee(ll), { size: 14 })
            ], 8, hc)) : te("", !0),
            (x(!0), S(ce, null, Ne(m.value.filter(([, Y]) => Y !== e.firm.homepage), ([Y, L]) => (x(), S("a", {
              key: Y,
              href: L,
              target: "_blank",
              rel: "noreferrer"
            }, [
              ae(V(r[Y] || Y) + " ", 1),
              Z(ee(ll), { size: 14 })
            ], 8, vc))), 128))
          ])
        ])
      ]),
      u("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        u("form", {
          onSubmit: qe(R, ["prevent"])
        }, [
          u("div", mc, [
            u("h2", null, V(e.title), 1),
            u("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: I[0] || (I[0] = (Y) => n.value?.close())
            }, [
              Z(ee(jt))
            ])
          ]),
          u("div", gc, [
            i.value ? (x(), S("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, yc)) : te("", !0),
            u("label", null, [
              I[5] || (I[5] = ae("厂商标志", -1)),
              u("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: F
              }, null, 32)
            ]),
            i.value ? (x(), S("button", {
              key: 1,
              type: "button",
              onClick: I[1] || (I[1] = (Y) => i.value = "")
            }, "移除")) : te("", !0)
          ]),
          u("label", null, [
            I[6] || (I[6] = ae("厂商简介", -1)),
            u("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, bc)
          ]),
          u("label", null, [
            I[7] || (I[7] = ae("官网", -1)),
            u("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, _c)
          ]),
          u("div", kc, [
            u("output", wc, V(l.value), 1),
            u("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, xc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), Sc = ["src"], $c = ["src", "alt"], Mc = {
  key: 2,
  class: "immersivePlaceholder"
}, Tc = ["inert"], Ac = { class: "immersiveActions" }, Ec = ["aria-label", "title", "aria-pressed"], Pc = ["inert", "disabled"], Lc = ["inert", "disabled"], Oc = ["inert"], Rc = { key: 0 }, Ic = ["inert"], Dc = ["disabled"], jc = ["disabled"], Fc = ["inert"], Nc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Vc = /* @__PURE__ */ hn({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(0), i = /* @__PURE__ */ z(1), o = /* @__PURE__ */ z(!1), r = /* @__PURE__ */ z(!1), a = /* @__PURE__ */ z(!1), m = /* @__PURE__ */ z("1600px"), h = /* @__PURE__ */ z(!0), g = /* @__PURE__ */ z(!1), w = /* @__PURE__ */ z(localStorage.getItem("gamevault-immersive-muted") === "true"), F = Le(() => n.items[l.value]), R = (B) => n.original && B.original || B.title, j = Le(() => {
      if (!F.value) return "";
      const B = F.value.original;
      return B && B !== R(F.value) ? B : F.value.dev || "";
    }), I = (B) => B.art || B.cover || "", Y = (B) => String(B).padStart(2, "0"), L = Le(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let X, C = null, H = !1, O = 0;
    const G = globalThis;
    function K() {
      g.value || (h.value = !0, clearTimeout(X), X = setTimeout(() => {
        h.value = !1;
      }, 3200));
    }
    function N() {
      g.value = h.value, h.value = !g.value, g.value ? clearTimeout(X) : K();
    }
    function W() {
      if (w.value || document.hidden) return null;
      try {
        const B = G.__gvAudio;
        (!B || B.state === "closed") && (G.__gvAudio = new AudioContext());
        const U = G.__gvAudio;
        return U.state === "suspended" && U.resume(), U;
      } catch {
        return null;
      }
    }
    function q(B, U, pe, Ie = 0) {
      const ke = W();
      if (!ke) return;
      const _ = ke.currentTime + Ie, c = ke.createOscillator(), p = ke.createGain();
      c.type = "sine", c.frequency.setValueAtTime(B, _), p.gain.setValueAtTime(1e-4, _), p.gain.exponentialRampToValueAtTime(pe, _ + 0.018), p.gain.exponentialRampToValueAtTime(1e-4, _ + U), c.connect(p).connect(ke.destination), c.start(_), c.stop(_ + U + 0.02);
    }
    function D() {
      const B = W();
      if (!B) return;
      const U = Math.floor(B.sampleRate * 0.16), pe = B.createBuffer(1, U, B.sampleRate), Ie = pe.getChannelData(0);
      for (let y = 0; y < U; y++) Ie[y] = (Math.random() * 2 - 1) * (1 - y / U);
      const ke = B.createBufferSource(), _ = B.createBiquadFilter(), c = B.createGain(), p = B.currentTime;
      ke.buffer = pe, _.type = "bandpass", _.Q.value = 0.7, _.frequency.setValueAtTime(i.value > 0 ? 520 : 760, p), _.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, p + 0.15), c.gain.setValueAtTime(1e-4, p), c.gain.exponentialRampToValueAtTime(0.018, p + 0.025), c.gain.exponentialRampToValueAtTime(1e-4, p + 0.16), ke.connect(_).connect(c).connect(B.destination), ke.start(p), q(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function se() {
      w.value = !w.value, localStorage.setItem("gamevault-immersive-muted", String(w.value)), w.value || q(330, 0.16, 0.018), K();
    }
    function de(B) {
      if (!F.value || B.getAttribute("src") !== I(F.value)) return;
      const U = B.naturalWidth / B.naturalHeight, pe = innerWidth / innerHeight;
      r.value = B.naturalWidth >= 1280 && B.naturalHeight >= 720 && U > 1.35 && U < 2.25 && Math.abs(U - pe) < 0.55, r.value || (m.value = B.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, B.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function Me(B) {
      !F.value || B.getAttribute("src") !== I(F.value) || (a.value = !0, r.value = !1, o.value = !0);
    }
    function oe(B) {
      const U = Math.min(n.items.length - 1, Math.max(0, l.value + B));
      U !== l.value && (i.value = B > 0 ? 1 : -1, o.value = !1, a.value = !1, l.value = U, D(), K());
    }
    function ue(B) {
      B.button === 0 && (C = { x: B.clientX, y: B.clientY }), K();
    }
    function le(B) {
      if (!C) return;
      const U = B.clientX - C.x, pe = B.clientY - C.y;
      H = Math.abs(U) > 55 && Math.abs(U) > Math.abs(pe), H && oe(U < 0 ? 1 : -1), C = null;
    }
    function ve() {
      if (H) {
        H = !1;
        return;
      }
      N();
    }
    function Te(B) {
      const U = Math.abs(B.deltaX) > Math.abs(B.deltaY) ? B.deltaX : B.deltaY;
      Math.abs(U) < 3 || performance.now() - O < 380 || (O = performance.now(), oe(U > 0 ? 1 : -1), K());
    }
    function ge() {
      F.value && (location.hash = F.value.url);
    }
    function Ce(B) {
      const U = B.key.toLowerCase();
      if (U === "h") {
        B.preventDefault(), N();
        return;
      }
      if (U === "m") {
        B.preventDefault(), se();
        return;
      }
      if (B.key === "Enter" && !B.target.closest("button")) {
        B.preventDefault(), ge();
        return;
      }
      K();
    }
    async function He(B) {
      const U = B ? n.items.findIndex((Ie) => Ie.id === B) : -1;
      l.value = U >= 0 ? U : 0, i.value = 1, o.value = !1, a.value = !1, g.value = !1, h.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Dt();
      const pe = s.value?.querySelector(".immersiveArt");
      pe?.complete && pe.naturalWidth && de(pe), K(), q(220, 0.24, 0.012), q(330, 0.28, 9e-3, 0.055);
    }
    function Ke() {
      clearTimeout(X), g.value = !1, h.value = !0;
      const B = G.__gvAudio;
      B?.state === "running" && B.suspend();
    }
    return sn(() => n.items, () => {
      l.value = 0, s.value?.close();
    }), sn(l, async () => {
      await Dt(), requestAnimationFrame(() => {
        (!F.value || !I(F.value)) && (o.value = !0);
      });
    }), yl(() => {
      clearTimeout(X);
      const B = G.__gvAudio;
      B?.state === "running" && B.suspend();
    }), t({ open: He }), (B, U) => (x(), S("dialog", {
      class: ze(["shelf immersive", { interfaceHidden: !h.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: $t({ "--contain-width": m.value }),
      "aria-label": "全屏浏览",
      onWheel: qe(Te, ["prevent"]),
      onKeydown: [
        U[7] || (U[7] = Yn(qe((pe) => oe(-1), ["prevent"]), ["left"])),
        U[8] || (U[8] = Yn(qe((pe) => oe(1), ["prevent"]), ["right"])),
        U[9] || (U[9] = Yn(qe((pe) => oe(-e.items.length), ["prevent"]), ["home"])),
        U[10] || (U[10] = Yn(qe((pe) => oe(e.items.length), ["prevent"]), ["end"])),
        Ce
      ],
      onPointermove: K,
      onPointerdown: ue,
      onPointerup: le,
      onPointercancel: U[11] || (U[11] = (pe) => /* @__PURE__ */ Ve(C) ? C.value = null : C = null),
      onClose: Ke
    }, [
      F.value ? (x(), S(ce, { key: 0 }, [
        u("div", {
          class: "immersiveWorld",
          onClick: ve
        }, [
          Z(zl, { name: L.value }, {
            default: Xs(() => [
              (x(), S("div", {
                class: "immersiveScene",
                key: F.value.url
              }, [
                I(F.value) && !a.value ? (x(), S("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: I(F.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, Sc)) : te("", !0),
                I(F.value) && !a.value ? (x(), S("img", {
                  key: 1,
                  class: ze(["immersiveArt", { loaded: o.value }]),
                  src: I(F.value),
                  alt: R(F.value),
                  draggable: "false",
                  onLoad: U[0] || (U[0] = (pe) => de(pe.target)),
                  onError: U[1] || (U[1] = (pe) => Me(pe.target))
                }, null, 42, $c)) : (x(), S("div", Mc, V(R(F.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        U[17] || (U[17] = u("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        U[18] || (U[18] = u("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        u("header", {
          class: "immersiveTop chrome",
          inert: !h.value
        }, [
          u("div", Ac, [
            u("button", {
              class: "soundButton",
              "aria-label": w.value ? "开启音效" : "静音",
              title: w.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": w.value,
              onClick: qe(se, ["stop"])
            }, [
              w.value ? (x(), xt(ee(nc), { key: 0 })) : (x(), xt(ee(tc), { key: 1 }))
            ], 8, Ec),
            u("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: U[2] || (U[2] = (pe) => s.value?.close())
            }, [
              U[12] || (U[12] = ae("返回收藏", -1)),
              Z(ee(jt))
            ])
          ])
        ], 8, Tc),
        u("button", {
          class: "edgeStep previous chrome",
          inert: !h.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: U[3] || (U[3] = qe((pe) => oe(-1), ["stop"]))
        }, [
          Z(ee(il))
        ], 8, Pc),
        u("button", {
          class: "edgeStep next chrome",
          inert: !h.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: U[4] || (U[4] = qe((pe) => oe(1), ["stop"]))
        }, [
          Z(ee(ds))
        ], 8, Lc),
        Z(zl, {
          name: L.value,
          mode: "out-in"
        }, {
          default: Xs(() => [
            (x(), S("section", {
              class: "immersiveCaption chrome",
              key: F.value.url,
              inert: !h.value,
              "aria-live": "polite"
            }, [
              u("h1", null, V(R(F.value)), 1),
              j.value ? (x(), S("p", Rc, V(j.value), 1)) : te("", !0),
              u("button", {
                class: "enterWork",
                onClick: ge
              }, [
                U[13] || (U[13] = u("i", null, null, -1)),
                U[14] || (U[14] = u("span", null, "查看详情", -1)),
                Z(ee(ll))
              ])
            ], 8, Oc))
          ]),
          _: 1
        }, 8, ["name"]),
        u("aside", {
          class: "immersiveChapter chrome",
          inert: !h.value
        }, [
          u("div", null, [
            u("strong", null, V(Y(l.value + 1)), 1),
            u("span", null, "/ " + V(Y(e.items.length)), 1)
          ]),
          u("footer", null, [
            u("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: U[5] || (U[5] = (pe) => oe(-1))
            }, [
              Z(ee(il))
            ], 8, Dc),
            u("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: U[6] || (U[6] = (pe) => oe(1))
            }, [
              Z(ee(ds))
            ], 8, jc)
          ])
        ], 8, Ic),
        u("footer", {
          class: "immersiveFooter chrome",
          inert: !h.value
        }, [
          U[15] || (U[15] = u("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          u("div", Nc, [
            u("i", {
              style: $t({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          U[16] || (U[16] = u("div", { class: "immersiveHints" }, [
            u("span", null, [
              u("kbd", null, "H"),
              ae("隐藏界面")
            ]),
            u("span", null, [
              u("kbd", null, "M"),
              ae("静音")
            ]),
            u("span", null, [
              u("kbd", null, "Esc"),
              ae("返回")
            ])
          ], -1))
        ], 8, Fc)
      ], 64)) : te("", !0)
    ], 38));
  }
}), Hc = { class: "viewerTop" }, Bc = { "aria-live": "polite" }, Uc = ["disabled"], Kc = { key: 1 }, qc = ["disabled"], Wc = { class: "viewerBody" }, zc = { key: 0 }, Gc = ["src", "alt"], Jc = ["aria-current", "onClick"], Yc = ["src", "alt"], Xc = /* @__PURE__ */ hn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ z(), s = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(), i = /* @__PURE__ */ z(), o = /* @__PURE__ */ an([]), r = /* @__PURE__ */ z(0), a = /* @__PURE__ */ z(""), m = /* @__PURE__ */ z(!1), h = Le(() => o.value[r.value]), g = /* @__PURE__ */ z(1), w = /* @__PURE__ */ z(0), F = /* @__PURE__ */ z(0);
    let R, j;
    function I() {
      g.value = 1, w.value = 0, F.value = 0, j = void 0;
    }
    function Y(N, W) {
      const q = l.value, D = s.value;
      if (!q || !D) return;
      const se = (de, Me) => Math.sign(de) * Math.min(Math.abs(de), Math.max(0, Me / 2));
      w.value = se(N, q.clientWidth * g.value - D.clientWidth), F.value = se(W, q.clientHeight * g.value - D.clientHeight);
    }
    function L(N, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const q = s.value.getBoundingClientRect(), D = W ? W.clientX - q.left - q.width / 2 : 0, se = W ? W.clientY - q.top - q.height / 2 : 0, de = g.value;
      g.value = Math.max(1, Math.min(5, de + N)), Y(D + (w.value - D) * g.value / de, se + (F.value - se) * g.value / de);
    }
    function X(N) {
      N.button || g.value === 1 || (s.value?.setPointerCapture(N.pointerId), j = { id: N.pointerId, x: N.clientX - w.value, y: N.clientY - F.value });
    }
    function C() {
      j = void 0;
    }
    function H(N) {
      j?.id === N.pointerId && Y(N.clientX - j.x, N.clientY - j.y);
    }
    async function O(N) {
      o.value.length && (r.value = (N + o.value.length) % o.value.length, I(), m.value = !1, R(r.value), await Dt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function G(N, W, q, D) {
      a.value = N, o.value = W, R = D, O(q), n.value?.showModal();
    }
    function K(N) {
      if (N.key === "ArrowLeft") O(r.value - 1);
      else if (N.key === "ArrowRight") O(r.value + 1);
      else if (N.key === "+" || N.key === "=") L(0.5);
      else if (N.key === "-") L(-0.5);
      else if (N.key === "0") I();
      else return;
      N.preventDefault();
    }
    return t({ open: G }), (N, W) => (x(), S("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: qe(K, ["stop"]),
      onClose: W[8] || (W[8] = (q) => o.value = [])
    }, [
      u("div", Hc, [
        u("strong", null, V(a.value), 1),
        u("small", Bc, V(h.value?.label) + "　" + V(r.value + 1) + " / " + V(o.value.length), 1),
        u("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: W[0] || (W[0] = (q) => L(-0.5))
        }, [
          Z(ee(lc))
        ], 8, Uc),
        u("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: I
        }, [
          g.value === 1 ? (x(), xt(ee(Yu), { key: 0 })) : (x(), S("span", Kc, V(g.value) + "×", 1))
        ]),
        u("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: W[1] || (W[1] = (q) => L(0.5))
        }, [
          Z(ee(sc))
        ], 8, qc),
        u("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (q) => n.value?.close())
        }, [
          Z(ee(jt))
        ])
      ]),
      u("div", Wc, [
        o.value.length > 1 ? (x(), S("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (q) => O(r.value - 1))
        }, [
          Z(ee(il))
        ])) : te("", !0),
        u("div", {
          ref_key: "stage",
          ref: s,
          class: ze(["stage", { magnified: g.value > 1 }]),
          onWheel: W[5] || (W[5] = qe((q) => L(q.deltaY < 0 ? 0.5 : -0.5, q), ["prevent"])),
          onDblclick: W[6] || (W[6] = (q) => g.value === 1 ? L(1, q) : I()),
          onPointerdown: X,
          onPointermove: H,
          onLostpointercapture: C
        }, [
          m.value ? (x(), S("p", zc, "图片无法加载")) : h.value ? (x(), S("img", {
            ref_key: "image",
            ref: l,
            key: h.value.url,
            src: h.value.url,
            alt: h.value.label,
            draggable: "false",
            style: $t({ transform: "translate(" + w.value + "px," + F.value + "px) scale(" + g.value + ")" }),
            onError: W[4] || (W[4] = (q) => m.value = !0)
          }, null, 44, Gc)) : te("", !0)
        ], 34),
        o.value.length > 1 ? (x(), S("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (q) => O(r.value + 1))
        }, [
          Z(ee(ds))
        ])) : te("", !0)
      ]),
      o.value.length > 1 ? (x(), S("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (x(!0), S(ce, null, Ne(o.value, (q, D) => (x(), S("button", {
          key: D,
          "aria-current": r.value === D,
          onClick: (se) => O(D)
        }, [
          u("img", {
            src: q.thumb,
            alt: q.label,
            loading: "lazy"
          }, null, 8, Yc)
        ], 8, Jc))), 128))
      ], 512)) : te("", !0)
    ], 544));
  }
}), Zc = { class: "impHead" }, Qc = { key: 0 }, ef = { key: 1 }, tf = { key: 2 }, nf = { key: 3 }, sf = { key: 4 }, lf = { key: 5 }, of = ["disabled"], rf = { class: "impBody" }, af = { class: "impChoices" }, uf = { class: "impIcon" }, cf = { class: "impIcon" }, ff = { class: "impIcon" }, df = {
  key: 0,
  class: "impError",
  role: "alert"
}, pf = { class: "impProgress" }, hf = { class: "impProgressTop" }, vf = { class: "impBar" }, mf = {
  key: 0,
  class: "impCurrentName"
}, gf = { class: "impRows" }, yf = { class: "impRowMain" }, bf = {
  key: 0,
  class: "impBadge"
}, _f = {
  key: 1,
  class: "impBadge warn"
}, kf = { class: "impSummary" }, wf = { key: 0 }, xf = { key: 1 }, Cf = {
  key: 2,
  class: "impCheck"
}, Sf = { class: "impRows" }, $f = ["onUpdate:modelValue", "aria-label"], Mf = { class: "impRowMain" }, Tf = { class: "impPath" }, Af = {
  key: 0,
  class: "impError"
}, Ef = { class: "impFoot" }, Pf = ["disabled"], Lf = ["disabled"], Of = { class: "impProgress" }, Rf = { class: "impProgressTop" }, If = { class: "impBar" }, Df = { class: "impGameMeta" }, jf = { class: "impForm" }, Ff = { class: "impCover" }, Nf = { class: "impPreview" }, Vf = ["src"], Hf = { class: "impFields" }, Bf = { class: "wide" }, Uf = { class: "wide" }, Kf = {
  key: 0,
  class: "impError",
  role: "alert"
}, qf = { class: "impFoot" }, Wf = ["disabled"], zf = ["disabled"], Gf = ["disabled"], Jf = { class: "impProgress" }, Yf = { class: "impProgressTop" }, Xf = { class: "impBar" }, Zf = { class: "impLead" }, Qf = { class: "impDone" }, ed = { class: "impDoneIcon" }, td = { key: 0 }, nd = { key: 1 }, sd = /* @__PURE__ */ hn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(), i = /* @__PURE__ */ z("choose"), o = /* @__PURE__ */ z("batch"), r = /* @__PURE__ */ z(""), a = /* @__PURE__ */ z([]), m = /* @__PURE__ */ z(0), h = /* @__PURE__ */ z(""), g = /* @__PURE__ */ z(""), w = /* @__PURE__ */ z(!1), F = /* @__PURE__ */ z(0), R = /* @__PURE__ */ z(0), j = /* @__PURE__ */ z(0), I = /* @__PURE__ */ z(!1), Y = /* @__PURE__ */ z(""), L = /* @__PURE__ */ z(0), X = /* @__PURE__ */ z(0), C = /* @__PURE__ */ z("");
    let H = 0;
    const O = /* @__PURE__ */ bs({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), G = /* @__PURE__ */ z(null), K = Le(() => a.value.filter((f) => f.state === "ready")), N = Le(() => a.value.filter((f) => f.state === "ready" && f.included)), W = Le(() => a.value.filter((f) => f.state === "ready" && f.included)), q = Le(() => W.value[L.value]), D = Le(() => a.value.filter((f) => f.state === "existing").length), se = Le(() => a.value.filter((f) => f.state === "error").length), de = Le(() => a.value.length ? Math.round(m.value / a.value.length * 100) : 0), Me = Le(() => N.value.length ? Math.round(X.value / N.value.length * 100) : 0);
    function oe() {
      H++, i.value = "choose", o.value = "batch", r.value = "", a.value = [], m.value = 0, h.value = "", g.value = "", w.value = !1, F.value = 0, R.value = 0, j.value = 0, I.value = !1, Y.value = "", L.value = 0, X.value = 0, C.value = "", p();
    }
    function ue() {
      oe(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function le(f, d) {
      const k = await fetch("/api/import/" + f, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }), T = await k.json().catch(() => ({ error: "请求失败" }));
      if (!k.ok) throw Error(T.error || "请求失败");
      return T;
    }
    const ve = (f) => [...new Set(f.split(/[\n,，、]/).map((d) => d.trim()).filter(Boolean))];
    async function Te(f) {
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
            o.value = "batch", r.value = k.root, a.value = k.items.map((T) => ({
              path: T.path,
              folder: T.folder,
              name: T.name,
              title_cn: T.title_cn,
              title_jp: T.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: T.id,
              registered: T.registered,
              state: T.registered ? "existing" : "pending",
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
      const f = ++H, d = a.value;
      for (let k = 0; k < d.length; k++) {
        if (f !== H) return;
        const T = d[k];
        if (T.state === "existing") {
          m.value = k + 1;
          continue;
        }
        h.value = T.name || T.path;
        try {
          const Q = await le("probe", { path: T.path });
          if (f !== H) return;
          Object.assign(T, Q), T.state = Q.registered ? "existing" : "ready", T.included = !Q.registered && (!!Q.exe || o.value === "single");
        } catch (Q) {
          if (f !== H) return;
          T.state = "error", T.error = Q.message, T.included = !1;
        }
        m.value = k + 1;
      }
      f === H && (h.value = "", o.value === "single" && d[0]?.state === "ready" ? Ke() : i.value = "detected");
    }
    function Ce() {
      H++, i.value = "choose", a.value = [], m.value = 0, h.value = "";
    }
    function He(f) {
      K.value.forEach((d) => d.included = f);
    }
    function Ke() {
      W.value.length && (L.value = 0, B(), C.value = "", i.value = "review");
    }
    function B() {
      const f = q.value;
      f && (O.title_cn = f.title_cn || f.name, O.title_jp = f.title_jp || "", O.dev = "", O.release = "", O.genres = "", O.desc = "", C.value = "", p());
    }
    function U() {
      if (L.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      L.value++, B();
    }
    function pe() {
      w.value || (R.value++, U());
    }
    function Ie() {
      const f = { title_cn: O.title_cn.trim() };
      O.title_jp.trim() && (f.title_jp = O.title_jp.trim()), O.dev.trim() && (f.dev = O.dev.trim()), O.release.trim() && (f.release = O.release.trim()), O.desc.trim() && (f.desc = O.desc.trim());
      const d = ve(O.genres);
      return d.length && (f.genres = d), f;
    }
    async function ke() {
      const f = q.value;
      if (!(!f || w.value)) {
        if (!O.title_cn.trim()) {
          C.value = "请填写收藏标题";
          return;
        }
        w.value = !0, C.value = "";
        try {
          const d = await le("confirm", {
            path: f.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Ie(),
            cover: G.value?.base64 || null
          });
          F.value++, I.value = !0, Y.value = d.id, w.value = !1, U();
        } catch (d) {
          C.value = d.message || "导入失败", w.value = !1;
        }
      }
    }
    async function _() {
      const f = N.value;
      if (!f.length) return;
      i.value = "importing", X.value = 0, C.value = "", w.value = !0;
      let d = "";
      for (const k of f) {
        try {
          const T = await le("confirm", { path: k.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          F.value++, I.value = !0, d || (d = T.id);
        } catch {
          j.value++;
        }
        X.value++;
      }
      w.value = !1, Y.value = d, i.value = "done";
    }
    function c(f) {
      const d = f.target, k = d.files?.[0];
      if (!k) return;
      if (k.size > 8 * 1024 * 1024) {
        C.value = "封面请小于 8 MB", d.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(k.type)) {
        C.value = "请选择 PNG、JPEG 或 WebP 图片", d.value = "";
        return;
      }
      const T = new FileReader();
      T.onerror = () => {
        C.value = "读取封面失败";
      }, T.onload = () => {
        const Q = String(T.result);
        G.value = { base64: Q.split(",")[1], url: Q, name: k.name }, C.value = "";
      }, T.readAsDataURL(k), d.value = "";
    }
    function p() {
      G.value = null, l.value && (l.value.value = "");
    }
    function y() {
      if (w.value) return;
      const f = I.value;
      oe(), I.value = f;
    }
    function E() {
      I.value ? (F.value === 1 && Y.value && (location.hash = "#/game/" + encodeURIComponent(Y.value)), location.reload()) : s.value?.close();
    }
    function $() {
      I.value && location.reload();
    }
    function A(f) {
      f.target !== s.value || w.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function v(f) {
      return f >= 1024 ? (f / 1024).toFixed(1) + " GB" : f.toFixed(f >= 100 ? 0 : 1) + " MB";
    }
    function b(f) {
      return f.folder || f.path;
    }
    return t({ open: ue }), (f, d) => (x(), S("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: $,
      onClick: A
    }, [
      u("div", Zc, [
        u("div", null, [
          d[14] || (d[14] = u("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (x(), S("small", Qc, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (x(), S("small", ef, "选择要加入收藏的作品")) : i.value === "review" ? (x(), S("small", tf, "确认作品资料，可只填标题")) : i.value === "importing" ? (x(), S("small", nf, "正在写入收藏")) : i.value === "done" ? (x(), S("small", sf, "导入完成")) : (x(), S("small", lf, "目录只读，资料保存在 GameVault"))
        ]),
        u("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: w.value,
          onClick: d[0] || (d[0] = (k) => s.value?.close())
        }, [
          Z(ee(jt))
        ], 8, of)
      ]),
      u("div", rf, [
        i.value === "choose" ? (x(), S(ce, { key: 0 }, [
          d[18] || (d[18] = u("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          u("div", af, [
            u("button", {
              type: "button",
              class: "impChoice primary",
              onClick: d[1] || (d[1] = (k) => Te("root"))
            }, [
              u("span", uf, [
                Z(ee(Fu))
              ]),
              d[15] || (d[15] = u("span", null, [
                u("strong", null, "批量导入"),
                u("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              Z(ee(Vs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: d[2] || (d[2] = (k) => Te("folder"))
            }, [
              u("span", cf, [
                Z(ee(kl))
              ]),
              d[16] || (d[16] = u("span", null, [
                u("strong", null, "选择单个游戏文件夹"),
                u("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              Z(ee(Vs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: d[3] || (d[3] = (k) => Te("exe"))
            }, [
              u("span", ff, [
                Z(ee(Vo))
              ]),
              d[17] || (d[17] = u("span", null, [
                u("strong", null, "选择 exe 可执行文件"),
                u("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              Z(ee(Vs))
            ])
          ]),
          g.value ? (x(), S("p", df, V(g.value), 1)) : te("", !0)
        ], 64)) : i.value === "probing" ? (x(), S(ce, { key: 1 }, [
          u("div", pf, [
            u("div", hf, [
              u("span", null, "正在识别" + V(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              u("b", null, V(m.value) + " / " + V(a.value.length), 1)
            ]),
            u("div", vf, [
              u("i", {
                style: $t({ width: de.value + "%" })
              }, null, 4)
            ]),
            h.value ? (x(), S("p", mf, [
              Z(ee(pi), { class: "spin" }),
              u("span", null, V(h.value), 1)
            ])) : te("", !0)
          ]),
          u("div", gf, [
            (x(!0), S(ce, null, Ne(a.value, (k) => (x(), S("div", {
              key: k.path,
              class: ze(["impRow", k.state])
            }, [
              u("div", yf, [
                u("strong", null, V(k.name || k.path), 1),
                u("small", null, V(k.state === "pending" ? "等待识别" : k.state === "existing" ? "已在收藏" : k.state === "error" ? "识别失败" : (k.exe_name || "未找到主程序") + (k.size_mb ? " · " + v(k.size_mb) : "")), 1)
              ]),
              k.state === "existing" ? (x(), S("span", bf, "已有")) : k.state === "error" ? (x(), S("span", _f, "失败")) : te("", !0)
            ], 2))), 128))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: Ce
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (x(), S(ce, { key: 2 }, [
          u("div", kf, [
            u("span", null, [
              u("b", null, V(a.value.length), 1),
              d[19] || (d[19] = ae(" 个文件夹", -1))
            ]),
            u("span", null, [
              u("b", null, V(K.value.length), 1),
              d[20] || (d[20] = ae(" 部待确认", -1))
            ]),
            D.value ? (x(), S("span", wf, [
              u("b", null, V(D.value), 1),
              d[21] || (d[21] = ae(" 部已在收藏", -1))
            ])) : te("", !0),
            se.value ? (x(), S("span", xf, [
              u("b", null, V(se.value), 1),
              d[22] || (d[22] = ae(" 个失败", -1))
            ])) : te("", !0),
            o.value === "batch" && K.value.length ? (x(), S("span", Cf, [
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
          u("div", Sf, [
            (x(!0), S(ce, null, Ne(a.value, (k) => (x(), S("label", {
              key: k.path,
              class: ze(["impRow", [k.state, { picked: k.included }]])
            }, [
              k.state === "ready" ? Ze((x(), S("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (T) => k.included = T,
                "aria-label": "选择 " + k.name
              }, null, 8, $f)), [
                [ku, k.included]
              ]) : (x(), S("span", {
                key: 1,
                class: ze(["impBadge", { warn: k.state === "error" }])
              }, V(k.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              u("div", Mf, [
                u("strong", null, V(k.title_cn || k.name), 1),
                u("small", null, V(k.title_jp ? k.title_jp + " · " : "") + V(k.exe_name || (k.state === "error" ? k.error : "未找到主程序")) + V(k.size_mb ? " · " + v(k.size_mb) : ""), 1),
                u("small", Tf, V(b(k)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (x(), S("p", Af, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : te("", !0),
          u("div", Ef, [
            u("button", {
              type: "button",
              onClick: y
            }, "重新选择"),
            d[23] || (d[23] = u("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (x(), S("button", {
              key: 0,
              type: "button",
              disabled: !N.value.length,
              onClick: _
            }, "全部直接导入（" + V(N.value.length) + "）", 9, Pf)) : te("", !0),
            u("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: Ke
            }, "逐个确认导入（" + V(W.value.length) + "）", 9, Lf)
          ])
        ], 64)) : i.value === "review" && q.value ? (x(), S(ce, { key: 3 }, [
          u("div", Of, [
            u("div", Rf, [
              d[24] || (d[24] = u("span", null, "逐个确认", -1)),
              u("b", null, V(L.value + 1) + " / " + V(W.value.length), 1)
            ]),
            u("div", If, [
              u("i", {
                style: $t({ width: Math.round(L.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          u("div", Df, [
            u("strong", null, V(q.value.name), 1),
            u("small", null, V(b(q.value)), 1),
            u("small", null, V(q.value.exe_name ? "主程序 " + q.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + V(q.value.size_mb ? " · " + v(q.value.size_mb) : ""), 1)
          ]),
          u("div", jf, [
            u("div", Ff, [
              u("div", Nf, [
                G.value ? (x(), S("img", {
                  key: 0,
                  src: G.value.url,
                  alt: "封面预览"
                }, null, 8, Vf)) : (x(), S(ce, { key: 1 }, [
                  Z(ee(Ho)),
                  d[25] || (d[25] = u("span", null, "可选封面", -1))
                ], 64))
              ]),
              u("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: d[6] || (d[6] = (k) => l.value?.click())
              }, V(G.value ? "更换封面" : "选择封面"), 1),
              G.value ? (x(), S("button", {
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
            u("div", Hf, [
              u("label", null, [
                d[27] || (d[27] = ae("收藏标题", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[7] || (d[7] = (k) => O.title_cn = k),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ct, O.title_cn]
                ])
              ]),
              u("label", null, [
                d[28] || (d[28] = ae("原文名", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[8] || (d[8] = (k) => O.title_jp = k),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ct, O.title_jp]
                ])
              ]),
              u("label", null, [
                d[29] || (d[29] = ae("开发商", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[9] || (d[9] = (k) => O.dev = k),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ct, O.dev]
                ])
              ]),
              u("label", null, [
                d[30] || (d[30] = ae("发售日期", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[10] || (d[10] = (k) => O.release = k),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ct, O.release]
                ])
              ]),
              u("label", Bf, [
                d[31] || (d[31] = ae("类型", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (k) => O.genres = k),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ct, O.genres]
                ])
              ]),
              u("label", Uf, [
                d[32] || (d[32] = ae("作品简介", -1)),
                Ze(u("textarea", {
                  "onUpdate:modelValue": d[12] || (d[12] = (k) => O.desc = k),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ct, O.desc]
                ])
              ])
            ])
          ]),
          C.value ? (x(), S("p", Kf, V(C.value), 1)) : te("", !0),
          u("div", qf, [
            u("button", {
              type: "button",
              disabled: w.value,
              onClick: pe
            }, "跳过这部", 8, Wf),
            d[33] || (d[33] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "impGhost",
              disabled: w.value,
              onClick: d[13] || (d[13] = (k) => i.value = "detected")
            }, "返回列表", 8, zf),
            u("button", {
              type: "button",
              class: "accent",
              disabled: w.value,
              onClick: ke
            }, V(w.value ? "导入中…" : "确认并导入"), 9, Gf)
          ])
        ], 64)) : i.value === "importing" ? (x(), S(ce, { key: 4 }, [
          u("div", Jf, [
            u("div", Yf, [
              d[34] || (d[34] = u("span", null, "正在导入收藏", -1)),
              u("b", null, V(X.value) + " / " + V(N.value.length), 1)
            ]),
            u("div", Xf, [
              u("i", {
                style: $t({ width: Me.value + "%" })
              }, null, 4)
            ])
          ]),
          u("p", Zf, [
            Z(ee(pi), { class: "spin" }),
            d[35] || (d[35] = ae(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (x(), S(ce, { key: 5 }, [
          u("div", Qf, [
            u("span", ed, [
              Z(ee(No))
            ]),
            u("h3", null, "已导入 " + V(F.value) + " 部作品", 1),
            R.value || j.value ? (x(), S("p", td, "跳过 " + V(R.value) + " 部" + V(j.value ? "，失败 " + j.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (x(), S("p", nd, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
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
              onClick: E
            }, "完成")
          ])
        ], 64)) : te("", !0)
      ])
    ], 544));
  }
}), ld = { class: "termHead" }, id = { class: "termWindowActions" }, od = ["aria-label", "title"], rd = { class: "termStatus" }, ad = { class: "termLive" }, ud = ["title"], cd = { class: "termScope" }, fd = ["title"], dd = ["disabled"], pd = ["disabled"], hd = ["disabled"], vd = ["disabled"], md = {
  key: 0,
  class: "termBoot"
}, gd = {
  key: 1,
  class: "termSetup"
}, yd = {
  key: 2,
  class: "termError"
}, bd = {
  key: 0,
  class: "termNotice"
}, _d = {
  key: 1,
  class: "imageCandidates",
  open: ""
}, kd = { class: "candidateGrid" }, wd = ["href"], xd = ["src"], Cd = ["href"], Sd = ["href"], $d = {
  key: 2,
  class: "termNotice"
}, Md = {
  key: 3,
  class: "termProgress"
}, Td = {
  key: 4,
  class: "termTrace"
}, Ad = { key: 0 }, Ed = { class: "termGlyph" }, Pd = { class: "termDetail" }, Ld = {
  key: 5,
  class: "termConfirm",
  role: "alert"
}, Od = { key: 0 }, Rd = ["disabled"], Id = ["disabled"], Dd = {
  key: 6,
  class: "termError",
  role: "alert"
}, jd = {
  key: 7,
  class: "termDone"
}, Fd = ["disabled", "onClick"], Nd = ["disabled", "onClick"], Vd = { key: 2 }, Hd = {
  key: 3,
  class: "termHelp"
}, Bd = {
  key: 4,
  class: "termNotice"
}, Ud = {
  key: 5,
  class: "termError",
  role: "alert"
}, Kd = { class: "termComposer" }, qd = {
  key: 0,
  class: "termMenu",
  role: "listbox",
  "aria-label": "命令"
}, Wd = ["aria-selected", "onClick"], zd = { key: 0 }, Gd = {
  key: 1,
  class: "pictureTag"
}, Jd = { class: "termInput" }, Yd = ["disabled"], Xd = ["disabled", "title"], Zd = { class: "termHints" }, Qd = ["disabled"], ep = ["disabled"], tp = /* @__PURE__ */ hn({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ z(), o = /* @__PURE__ */ z(), r = /* @__PURE__ */ z(), a = /* @__PURE__ */ z(""), m = /* @__PURE__ */ z(null), h = /* @__PURE__ */ z();
    function g(P) {
      if (!(!P || c.value || L.value)) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(P.type) || P.size > 6e6) {
          C.value = "请选择不超过 6 MB 的 PNG、JPEG 或 WebP 图片。", A();
          return;
        }
        m.value = P, C.value = "", H.value = "", r.value?.focus();
      }
    }
    function w(P) {
      const M = P.clipboardData?.files[0];
      M && (P.preventDefault(), g(M));
    }
    function F(P) {
      return new Promise((M, J) => {
        const ne = new FileReader();
        ne.onload = () => M(String(ne.result).split(",")[1]), ne.onerror = () => J(Error("无法读取图片")), ne.readAsDataURL(P);
      });
    }
    function R(P) {
      return P.steps.filter((M) => M.name === "image_search").flatMap((M) => (M.result?.candidates || []).filter((ne) => /^https?:\/\//i.test(ne.source) && /^https?:\/\//i.test(ne.image))).slice(0, 8);
    }
    const j = /* @__PURE__ */ z([]), I = /* @__PURE__ */ z({ configured: !1, has_key: !1, base_url: "", model: "" }), Y = /* @__PURE__ */ z(null), L = /* @__PURE__ */ z(!1), X = /* @__PURE__ */ z(!1), C = /* @__PURE__ */ z(""), H = /* @__PURE__ */ z(""), O = /* @__PURE__ */ z(!1), G = /* @__PURE__ */ z(!1), K = /* @__PURE__ */ z(0), N = /* @__PURE__ */ z(""), W = /* @__PURE__ */ z([]);
    let q = 0, D = null, se = "";
    const de = {
      "/scan": "只读识别所选目录或 EXE",
      "/import": "导入所选作品",
      "/missing": "查看收藏缺少哪些资料",
      "/new": "开始新对话",
      "/clear": "清屏，保留上下文",
      "/undo": "撤销最近任务的改动",
      "/model": "查看当前模型",
      "/help": "查看快捷键与命令"
    }, Me = Object.keys(de), oe = /* @__PURE__ */ z(0), ue = /* @__PURE__ */ z(!1), le = /* @__PURE__ */ z(Math.min(23, Math.max(13, Number(localStorage.terminalFont) || 16))), ve = Le(() => {
      const P = a.value.trim();
      return !ue.value && P.startsWith("/") && !Me.includes(P) ? Me.filter((M) => M.startsWith(P)) : [];
    });
    sn(a, () => {
      oe.value = 0, ue.value = !1;
    }, { flush: "sync" });
    function Te(P) {
      a.value = "", k(P);
    }
    function ge() {
      le.value = 16, localStorage.terminalFont = "16";
    }
    function Ce(P) {
      if (!P.isComposing) {
        if (P.key === "Escape" && ve.value.length) {
          P.preventDefault(), P.stopPropagation(), ue.value = !0;
          return;
        }
        !P.ctrlKey && !P.metaKey || (["=", "+", "-", "0"].includes(P.key) && (P.preventDefault(), P.stopPropagation(), le.value = P.key === "0" ? 16 : Math.max(13, Math.min(23, le.value + (P.key === "-" ? -1 : 1))), localStorage.terminalFont = String(le.value)), P.key.toLowerCase() === "c" && c.value && !window.getSelection()?.toString() && (P.preventDefault(), P.stopPropagation(), re()));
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
    function Ke(P) {
      const M = P.steps.at(-1);
      if (!M) return "正在准备回复…";
      const J = [...P.steps].reverse().find((De) => De.status === "success");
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
      const Be = M.status === "running" ? He[M.name] || "正在处理" + M.label : M.status === "error" ? "这一步没成功，正在检查原因" : "正在整理结果";
      return ne ? ne + "，" + Be : Be;
    }
    const B = /* @__PURE__ */ z(localStorage.aiTerminalSession || crypto.randomUUID());
    localStorage.aiTerminalSession = B.value;
    try {
      Y.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      Y.value = null;
    }
    try {
      W.value = JSON.parse(localStorage.aiTerminalHistory || "[]");
    } catch {
      W.value = [];
    }
    q = W.value.length;
    const U = Le(() => j.value.at(-1) || null), pe = Le(() => j.value.slice(K.value));
    function Ie() {
      return "aiTerminalJobs:" + B.value;
    }
    function ke() {
      try {
        const P = JSON.parse(localStorage.getItem(Ie()) || "[]");
        return Array.isArray(P) ? P.filter((M) => M && typeof M.id == "string").map((M) => ["queued", "running", "needs_confirmation"].includes(M.status) ? { ...M, status: "stopped", error: "应用已重启，任务已中断", confirmation: null } : M) : [];
      } catch {
        return [];
      }
    }
    function _() {
      try {
        localStorage.setItem(Ie(), JSON.stringify(pe.value.slice(-12)));
      } catch {
      }
    }
    sn(() => !L.value && !["queued", "running", "needs_confirmation"].includes(U.value?.status || ""), (P) => {
      P && i.value?.open && Dt(() => r.value?.focus({ preventScroll: !0 }));
    });
    const c = Le(() => !!U.value && ["queued", "running", "needs_confirmation"].includes(U.value.status)), p = Le(() => Y.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[Y.value.kind] + " · " + Y.value.path : "当前收藏");
    async function y(P, M) {
      const J = await fetch("/api/assistant/" + P, M === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(M)
      }), ne = await J.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!J.ok) throw Error(ne.error || "助手请求失败");
      return ne;
    }
    async function E() {
      try {
        I.value = await y("status");
      } catch (P) {
        C.value = P.message;
      }
    }
    async function $() {
      try {
        let P = [];
        try {
          P = (await y("session?id=" + encodeURIComponent(B.value))).jobs || [];
        } catch {
        }
        const J = [...ke().filter((Be) => !P.some((De) => De.id === Be.id)), ...P].sort((Be, De) => String(Be.created_at || "").localeCompare(String(De.created_at || "")));
        j.value = J.slice(-12);
        const ne = N.value;
        K.value = ne ? j.value.findIndex((Be) => Be.id === ne) + 1 : 0, U.value && ["queued", "running", "needs_confirmation"].includes(U.value.status) && b(U.value.id), _(), await A();
      } catch (P) {
        C.value = P.message;
      }
    }
    async function A() {
      await Dt(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function v(P) {
      const M = j.value.findIndex((J) => J.id === P.id);
      M < 0 ? j.value.push(P) : j.value[M] = P, _();
    }
    async function b(P) {
      D && clearTimeout(D), se = P;
      try {
        const M = await y("job?id=" + encodeURIComponent(P));
        if (se !== P) return;
        const J = o.value, ne = !J || J.scrollHeight - J.scrollTop - J.clientHeight < 72;
        v(M), ne && await A(), ["queued", "running", "needs_confirmation"].includes(M.status) ? D = setTimeout(() => b(P), 600) : (M.changed.length && (G.value = !0), i.value?.open && (document.activeElement === document.body || document.activeElement === i.value) && r.value?.focus());
      } catch (M) {
        se === P && (C.value = M.message);
      }
    }
    async function f() {
      C.value = "", H.value = "", i.value?.open || i.value?.showModal(), await Promise.all([E(), $()]), r.value?.focus();
    }
    function d() {
      N.value = U.value?.id || "", K.value = j.value.length, O.value = !1, H.value = "屏幕已清空；会话上下文仍保留。";
    }
    async function k(P) {
      if (P === "/new") {
        T();
        return;
      }
      if (P === "/clear") {
        d();
        return;
      }
      if (P === "/help") {
        O.value = !O.value, await A();
        return;
      }
      if (P === "/model") {
        H.value = I.value.configured ? `当前模型：${I.value.model} · ${I.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (P === "/undo") {
        await _e();
        return;
      }
      if (P.startsWith("/")) {
        if (!Me.includes(P)) {
          H.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(P) && !Y.value) {
          H.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!I.value.configured) {
        H.value = "请先完成模型配置。";
        return;
      }
      const M = P;
      L.value = !0, C.value = "", H.value = "", O.value = !1;
      try {
        const J = m.value ? await F(m.value) : void 0, ne = await y("run", { message: M, session_id: B.value, scope: Y.value, image: J });
        m.value = null, await $(), await b(ne);
      } catch (J) {
        C.value = J.message;
      } finally {
        L.value = !1;
      }
    }
    function T() {
      c.value || L.value || (m.value = null, localStorage.removeItem(Ie()), se = "", a.value = "", W.value = [], q = 0, localStorage.removeItem("aiTerminalHistory"), B.value = crypto.randomUUID(), localStorage.aiTerminalSession = B.value, j.value = [], N.value = "", K.value = 0, H.value = "已开始新会话", C.value = "", O.value = !1, r.value?.focus());
    }
    async function Q() {
      const P = a.value.trim() || (m.value ? "请识别这张截图中的游戏，给出线索，不要写入。" : "");
      if (!(!P || L.value || c.value)) {
        if (ve.value.length) {
          a.value = "", await k(ve.value[oe.value]);
          return;
        }
        W.value = [...W.value.filter((M) => M !== P), P].slice(-50), localStorage.aiTerminalHistory = JSON.stringify(W.value), q = W.value.length, a.value = "", await k(P), c.value || await A();
      }
    }
    async function re() {
      if (U.value) {
        L.value = !0, C.value = "";
        try {
          v(await y("stop", { id: U.value.id })), H.value = "已请求停止；当前网络请求结束后生效。";
        } catch (P) {
          C.value = P.message;
        } finally {
          L.value = !1;
        }
      }
    }
    async function me(P) {
      if (!c.value) {
        L.value = !0, C.value = "";
        try {
          const M = await y("retry", { id: P.id });
          await $(), await b(M);
        } catch (M) {
          C.value = M.message;
        } finally {
          L.value = !1;
        }
      }
    }
    async function we(P) {
      if (U.value) {
        L.value = !0, C.value = "";
        try {
          v(await y("confirm", { id: U.value.id, approved: P })), b(U.value.id);
        } catch (M) {
          C.value = M.message;
        } finally {
          L.value = !1;
        }
      }
    }
    async function _e(P = U.value) {
      if (!c.value) {
        if (!P || !P.changed.length) {
          H.value = "这次任务没有可撤销的改动。";
          return;
        }
        if (window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
          L.value = !0, C.value = "";
          try {
            await y("undo", { id: P.id }), G.value = !0, await $(), H.value = "本次任务的已记录改动已撤销。";
          } catch (M) {
            C.value = M.message;
          } finally {
            L.value = !1;
          }
        }
      }
    }
    async function Ee(P) {
      if (!(!s.desktop || c.value)) {
        C.value = "", H.value = "";
        try {
          const M = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: P }) }), J = await M.json();
          if (!M.ok) throw Error(J.error || "目录选择失败");
          if (!J.path) return;
          Y.value = { path: J.path, kind: P }, localStorage.aiTerminalScope = JSON.stringify(Y.value), H.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (M) {
          C.value = M.message;
        }
      }
    }
    function Fe() {
      Y.value = null, localStorage.removeItem("aiTerminalScope"), H.value = "作用域已切换为当前收藏。";
    }
    function tt() {
      i.value?.close(), l("configure");
    }
    function nt() {
      i.value?.close();
    }
    function dt() {
      m.value = null, G.value && location.reload();
    }
    function Un(P) {
      P.target === i.value && nt();
    }
    function Je(P) {
      if (!P.isComposing) {
        if (ve.value.length && !P.shiftKey) {
          if (["ArrowDown", "ArrowUp"].includes(P.key)) {
            P.preventDefault(), oe.value = (oe.value + (P.key === "ArrowDown" ? 1 : -1) + ve.value.length) % ve.value.length, Dt(() => i.value?.querySelector(".termMenu .chosen")?.scrollIntoView({ block: "nearest" }));
            return;
          }
          if (P.key === "Tab" || P.key === "Enter") {
            P.preventDefault(), Te(ve.value[oe.value]);
            return;
          }
        }
        if (P.ctrlKey && P.key.toLowerCase() === "c") {
          if (r.value?.selectionStart !== r.value?.selectionEnd || window.getSelection()?.toString()) return;
          P.preventDefault(), c.value ? re() : a.value && (a.value = "");
          return;
        }
        if (P.ctrlKey && P.key.toLowerCase() === "l") {
          P.preventDefault(), a.value = "", d();
          return;
        }
        if (P.key === "Enter" && !P.shiftKey) {
          P.preventDefault(), Q();
          return;
        }
        if (P.key !== "Tab" && !a.value.includes(`
`)) {
          if (P.key === "ArrowUp" && !P.shiftKey) {
            P.preventDefault(), q = Math.max(0, q - 1), a.value = W.value[q] || "";
            return;
          }
          P.key === "ArrowDown" && !P.shiftKey && (P.preventDefault(), q = Math.min(W.value.length, q + 1), a.value = W.value[q] || "");
        }
      }
    }
    function st(P) {
      return P == null || P === "" ? "—" : typeof P == "string" ? P : JSON.stringify(P, null, 2);
    }
    return t({ open: f }), (P, M) => (x(), S("dialog", {
      ref_key: "dialog",
      ref: i,
      class: ze(["assistant terminalPanel", { expanded: X.value }]),
      onDragover: M[11] || (M[11] = qe(() => {
      }, ["prevent"])),
      onDrop: M[12] || (M[12] = qe((J) => g(J.dataTransfer?.files[0]), ["prevent"])),
      style: $t({ "--term-size": le.value + "px" }),
      onKeydownCapture: Ce,
      "aria-label": "AI 收藏任务终端",
      onClose: dt,
      onCancel: qe(nt, ["prevent"]),
      onClick: Un
    }, [
      u("header", ld, [
        u("div", null, [
          u("h2", null, [
            Z(ee(Uo)),
            M[13] || (M[13] = ae("GAMEVAULT ", -1)),
            M[14] || (M[14] = u("span", null, "/ AGENT", -1))
          ]),
          M[15] || (M[15] = u("small", null, "输入 / 查看命令 · Ctrl 加减键调整字号", -1))
        ]),
        u("div", id, [
          u("button", {
            class: "termFont",
            title: "重置字号 Ctrl+0",
            onClick: ge
          }, V(le.value) + "px", 1),
          u("button", {
            type: "button",
            "aria-label": X.value ? "退出全屏" : "全屏终端",
            title: X.value ? "退出全屏" : "全屏终端",
            onClick: M[0] || (M[0] = (J) => X.value = !X.value)
          }, [
            X.value ? (x(), xt(ee(qu), { key: 0 })) : (x(), xt(ee(Ku), { key: 1 }))
          ], 8, od),
          u("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: nt
          }, [
            Z(ee(jt))
          ])
        ])
      ]),
      u("div", rd, [
        u("span", ad, [
          M[16] || (M[16] = u("i", null, null, -1)),
          ae(V(I.value.model || "未配置模型"), 1)
        ]),
        u("span", null, V(e.count) + " 项收藏", 1),
        u("span", {
          class: "termRuntime",
          title: I.value.runtime?.name + " " + (I.value.runtime?.version || "")
        }, "/new 新对话", 8, ud)
      ]),
      u("div", cd, [
        u("div", null, [
          M[17] || (M[17] = u("small", null, "SCOPE", -1)),
          u("span", { title: p.value }, V(p.value), 9, fd)
        ]),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          title: "选择单个游戏目录",
          onClick: M[1] || (M[1] = (J) => Ee("folder"))
        }, [
          Z(ee(kl)),
          M[18] || (M[18] = ae("选择目录", -1))
        ], 8, dd),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: M[2] || (M[2] = (J) => Ee("root"))
        }, "批量根目录", 8, pd),
        u("button", {
          type: "button",
          disabled: !e.desktop || c.value,
          onClick: M[3] || (M[3] = (J) => Ee("exe"))
        }, [
          Z(ee(Vo)),
          M[19] || (M[19] = ae("选择 EXE", -1))
        ], 8, hd),
        Y.value ? (x(), S("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          disabled: c.value,
          title: "清除目录作用域",
          onClick: Fe
        }, [
          Z(ee(jt))
        ], 8, vd)) : te("", !0)
      ]),
      u("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        !pe.value.length && I.value.configured && !H.value ? (x(), S("div", md, [...M[20] || (M[20] = [
          u("span", null, "想找哪部游戏？", -1),
          u("span", null, "可以直接描述你记得的线索，或选个目录让我看看。", -1)
        ])])) : te("", !0),
        I.value.configured ? te("", !0) : (x(), S("div", gd, [
          M[22] || (M[22] = u("p", null, [
            u("span", null, "!"),
            ae(" 先连接一个模型")
          ], -1)),
          M[23] || (M[23] = u("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。", -1)),
          u("button", {
            type: "button",
            onClick: tt
          }, [
            M[21] || (M[21] = ae("打开模型设置", -1)),
            Z(ee(ds))
          ])
        ])),
        I.value.runtime && !I.value.runtime.available ? (x(), S("div", yd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : te("", !0),
        (x(!0), S(ce, null, Ne(pe.value, (J) => (x(), S(ce, {
          key: J.id
        }, [
          (x(!0), S(ce, null, Ne(J.messages.filter((ne) => ne.role === "user"), (ne, Be) => (x(), S("div", {
            key: "u" + Be,
            class: "termUser"
          }, [
            M[24] || (M[24] = u("span", null, "›", -1)),
            u("pre", null, V(ne.content), 1)
          ]))), 128)),
          J.has_image ? (x(), S("p", bd, "附图 · 原图未保存在对话中")) : te("", !0),
          R(J).length ? (x(), S("details", _d, [
            u("summary", null, V(R(J).length) + " 张候选图片 · 点击图片查看出处", 1),
            u("div", kd, [
              (x(!0), S(ce, null, Ne(R(J), (ne, Be) => (x(), S("figure", {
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
                  }, null, 8, xd)
                ], 8, wd),
                u("figcaption", null, [
                  u("a", {
                    href: ne.source,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, V(ne.title || "来源页") + " ↗", 9, Cd),
                  u("a", {
                    href: ne.image,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, "原图 ↗", 8, Sd)
                ])
              ]))), 128))
            ])
          ])) : te("", !0),
          J.compacted ? (x(), S("p", $d, "对话较长，已保留最近几轮的问答节选。")) : te("", !0),
          ["queued", "running"].includes(J.status) ? (x(), S("p", Md, V(Ke(J)), 1)) : te("", !0),
          J.steps.length ? (x(), S("details", Td, [
            u("summary", null, [
              ae(V(J.steps.length) + " 步操作", 1),
              J.steps.some((ne) => ne.status === "error") ? (x(), S("span", Ad, " · " + V(J.steps.filter((ne) => ne.status === "error").length) + " 步未成功", 1)) : te("", !0)
            ]),
            (x(!0), S(ce, null, Ne(J.steps, (ne, Be) => (x(), S("details", {
              key: J.id + "s" + Be,
              class: ze(["termStep", ne.status])
            }, [
              u("summary", null, [
                u("span", Ed, V(ne.status === "success" ? "✓" : ne.status === "error" ? "✗" : ne.status === "waiting" ? "!" : "●"), 1),
                u("b", null, V(ne.label), 1),
                u("small", null, V(ne.summary), 1)
              ]),
              u("div", Pd, [
                M[25] || (M[25] = u("label", null, "工具", -1)),
                u("pre", null, V(ne.name), 1),
                M[26] || (M[26] = u("label", null, "调用参数", -1)),
                u("pre", null, V(st(ne.arguments)), 1),
                M[27] || (M[27] = u("label", null, "返回结果", -1)),
                u("pre", null, V(st(ne.result)), 1)
              ])
            ], 2))), 128))
          ])) : te("", !0),
          J.status === "needs_confirmation" && J.confirmation ? (x(), S("div", Ld, [
            M[28] || (M[28] = u("strong", null, "需要确认 [Y/n]", -1)),
            u("p", null, V(J.confirmation.summary), 1),
            J.confirmation.details?.service ? (x(), S("pre", Od, V(st(J.confirmation.details)), 1)) : te("", !0),
            u("div", null, [
              u("button", {
                type: "button",
                disabled: L.value,
                onClick: M[4] || (M[4] = (ne) => we(!0))
              }, "Y / 批准", 8, Rd),
              u("button", {
                type: "button",
                disabled: L.value,
                onClick: M[5] || (M[5] = (ne) => we(!1))
              }, "n / 拒绝", 8, Id)
            ])
          ])) : te("", !0),
          (x(!0), S(ce, null, Ne(J.messages.filter((ne) => ne.role === "assistant"), (ne, Be) => (x(), S("div", {
            key: "a" + Be,
            class: "termAnswer"
          }, [
            M[29] || (M[29] = u("span", null, "✓", -1)),
            u("pre", null, V(ne.content), 1)
          ]))), 128)),
          J.error ? (x(), S("p", Dd, "✗ " + V(J.error), 1)) : te("", !0),
          ["completed", "error", "stopped"].includes(J.status) && (J.changed.length || J.status !== "completed") ? (x(), S("div", jd, [
            J.status !== "completed" && !J.has_image ? (x(), S("button", {
              key: 0,
              type: "button",
              disabled: L.value,
              onClick: (ne) => me(J)
            }, [
              Z(ee(Ju)),
              M[30] || (M[30] = ae("重试", -1))
            ], 8, Fd)) : te("", !0),
            J.changed.length ? (x(), S("button", {
              key: 1,
              type: "button",
              disabled: L.value,
              onClick: (ne) => _e(J)
            }, [
              Z(ee(ec)),
              M[31] || (M[31] = ae("撤销本次任务", -1))
            ], 8, Nd)) : te("", !0),
            J.changed.length ? (x(), S("span", Vd, V(J.changed.length) + " 项变更已记录", 1)) : te("", !0)
          ])) : te("", !0)
        ], 64))), 128)),
        O.value ? (x(), S("div", Hd, [
          (x(!0), S(ce, null, Ne(ee(Me), (J) => (x(), S("p", { key: J }, [
            ae(V(J), 1),
            u("span", null, V(de[J]), 1)
          ]))), 128)),
          M[32] || (M[32] = u("p", null, [
            ae("Ctrl+L"),
            u("span", null, "清屏"),
            ae("　Ctrl+0"),
            u("span", null, "重置字号")
          ], -1))
        ])) : te("", !0),
        H.value ? (x(), S("p", Bd, V(H.value), 1)) : te("", !0),
        C.value ? (x(), S("p", Ud, "✗ " + V(C.value), 1)) : te("", !0)
      ], 512),
      u("div", Kd, [
        ve.value.length ? (x(), S("div", qd, [
          (x(!0), S(ce, null, Ne(ve.value, (J, ne) => (x(), S("button", {
            key: J,
            type: "button",
            role: "option",
            "aria-selected": ne === oe.value,
            class: ze({ chosen: ne === oe.value }),
            onMousedown: M[6] || (M[6] = qe(() => {
            }, ["prevent"])),
            onClick: (Be) => Te(J)
          }, [
            u("b", null, V(J), 1),
            u("span", null, V(de[J]), 1),
            oe.value === ne ? (x(), S("small", zd, "Tab")) : te("", !0)
          ], 42, Wd))), 128))
        ])) : te("", !0),
        m.value ? (x(), S("div", Gd, [
          u("span", null, V(m.value.name) + " · 由当前模型识别", 1),
          u("button", {
            type: "button",
            "aria-label": "移除截图",
            onClick: M[7] || (M[7] = (J) => m.value = null)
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
          onChange: M[8] || (M[8] = (J) => {
            g(h.value?.files?.[0]), h.value && (h.value.value = "");
          })
        }, null, 544),
        u("div", Jd, [
          M[33] || (M[33] = u("span", null, "›", -1)),
          Ze(u("textarea", {
            onPaste: w,
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": M[9] || (M[9] = (J) => a.value = J),
            rows: "1",
            maxlength: "12000",
            disabled: !I.value.configured || c.value || L.value,
            "aria-label": "任务终端输入",
            placeholder: "直接提问，或输入 / 选择命令",
            onKeydown: Je
          }, null, 40, Yd), [
            [ct, a.value]
          ]),
          I.value.configured ? (x(), S("button", {
            key: 0,
            class: "attachShot",
            type: "button",
            disabled: c.value || L.value,
            title: I.value.vision_model ? "附加截图，也可粘贴" : "设置截图识别",
            "aria-label": "附加截图",
            onClick: M[10] || (M[10] = (J) => I.value.vision_model ? h.value?.click() : tt())
          }, [
            Z(ee(Ho))
          ], 8, Xd)) : te("", !0)
        ]),
        u("div", Zd, [
          u("span", null, V(c.value ? "Ctrl+C 停止" : ve.value.length ? "↑↓ 选择 · Tab 补全 · Esc 收起" : "Enter 发送 · Shift+Enter 换行 · ↑↓ 历史"), 1),
          c.value ? (x(), S("button", {
            key: 0,
            type: "button",
            disabled: L.value,
            onClick: re
          }, [
            Z(ee(Bo)),
            M[34] || (M[34] = ae("停止", -1))
          ], 8, Qd)) : (x(), S("button", {
            key: 1,
            type: "button",
            disabled: !a.value.trim() && !m.value || L.value || !I.value.configured,
            onClick: Q
          }, [
            M[35] || (M[35] = ae("发送", -1)),
            Z(ee(No))
          ], 8, ep))
        ]),
        M[36] || (M[36] = u("small", null, "对话和工具结果会发送给所选模型。游戏目录只读。", -1))
      ])
    ], 38));
  }
}), Ko = matchMedia("(prefers-reduced-motion: reduce)"), qo = () => !Ko.matches && !document.documentElement.classList.contains("masked"), Bs = /* @__PURE__ */ new WeakMap();
function np(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Bs.has(e)) return Bs.get(e);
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
  return Bs.set(e, o), o;
}
function sp(e) {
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
      const a = np(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), m = (w) => Math.min(1, Math.max(0, w)), h = m((i.clientX - a.left) / a.width), g = m((i.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), r.style.setProperty("--tiltY", (h - 0.5) * 6 + "deg"), r.style.setProperty("--spot", h * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), Ko.addEventListener("change", l);
}
let bn;
function hi(e, t, n = !1) {
  const s = !!bn;
  if (bn?.(), s || !qo() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const a = l.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const m = l.naturalWidth / l.naturalHeight, h = (C) => Math.min(C.width, C.height * m), g = h(a) / h(o);
  if (!Number.isFinite(g) || !g) return;
  const w = a.left + a.width / 2 - o.left - o.width / 2, F = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const C = l.cloneNode();
    C.alt = "", C.loading = "eager", i.after(C), i.decode().then(() => C.remove(), () => C.remove());
  }
  const R = (i.naturalWidth ? i : l).cloneNode();
  R.decoding = "sync", R.className = "flyingCover", R.alt = "", R.loading = "eager", Object.assign(R.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(R);
  const j = [{ transform: "translate(" + w + "px," + F + "px) scale(" + g + ")" }, { transform: "none" }], I = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, Y = R.animate(n ? j.reverse() : j, I);
  r.classList.add("landing");
  const L = n ? l : i.parentElement;
  L.style.visibility = "hidden";
  function X() {
    bn === X && (bn = null, L.style.removeProperty("visibility"), R.remove(), r.classList.remove("landing"), window.removeEventListener("resize", X), t.removeEventListener("scroll", X), t.removeEventListener("close", X));
  }
  bn = X, window.addEventListener("resize", X), n || (t.addEventListener("scroll", X), t.addEventListener("close", X)), Y.finished.then(X, X);
}
const vi = (e) => document.getElementById(e), Wo = {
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
}, zo = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), mi = [...zo], gi = Object.keys(Wo).filter((e) => !zo.has(e)), yi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, bi = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), lp = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Us = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function ip({ api: e, esc: t, series: n, meta: s, studios: l, href: i }) {
  const o = vi("editor");
  function r(a = null) {
    const m = { ...a, aliases: a?.own_aliases || [], developers: a?.developers || [a?.dev || ""], publishers: a?.publishers || [a?.publisher || ""] }, h = (C, H) => '<option value="">未指定</option>' + C.map(([O, G]) => '<option value="' + t(O) + '" ' + (O === H ? "selected" : "") + ">" + t(G) + "</option>").join(""), g = (C, H) => C === "series_id" ? '<select name="series_id">' + h(n.map((O) => [O.id, O.name || O.id]), H) + "</select>" : C === "lookup_id" ? '<select name="lookup_id">' + h(s.lookup_ids.map((O) => [O, O]), H) + "</select>" : bi.has(C) || ["desc", "notes"].includes(C) ? '<textarea rows="' + (C === "desc" ? 4 : 2) + '" name="' + C + '">' + t(Array.isArray(H) ? H.join(`
`) : H) + "</textarea>" : '<input name="' + C + '" value="' + t(H) + '" ' + (C === "title_cn" ? "required" : "") + ">", w = (C) => '<div><label for="edit-' + C + '">' + Wo[C] + "</label>" + g(C, m[C]).replace(" name=", ' id="edit-' + C + '" name=') + "</div>", F = a?.assets?.cover ? "/img?id=" + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(a.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (a ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + mi.map(w).join("") + "</div></div>" + (a ? '<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div><div class="galleryGrid">' + (a.assets?.shots || []).map((C) => '<figure><img loading="lazy" alt="截图" src="/thumb?id=' + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(C.replace(/\.[^.]+$/, "") + ".webp") + '"><figcaption><button type="button" data-gallery-cover="' + t(C) + '">设为封面</button><button type="button" data-gallery-remove="' + t(C) + '">删除</button></figcaption></figure>').join("") + "</div><small>可添加多张 PNG / JPEG / WebP（每张 ≤ 8 MB），最多保留 40 张；操作立即保存，可撤销。</small></div>" : "") + '<details class="extra"><summary>更多字段</summary><div class="formGrid">' + gi.map(w).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(yi).map(([C, H]) => "<label>" + H + '<input type="url" name="url-' + C + '" value="' + t(a?.links?.[C]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const R = o.querySelector("form"), j = R.elements.cover, I = R.querySelector(".preview"), Y = R.querySelector(".revert");
    function L(C) {
      if (I.textContent = "暂无封面", !C) return;
      const H = new Image();
      H.alt = "封面预览", H.src = C, I.replaceChildren(H);
    }
    if (L(F), Y.onclick = () => {
      j.value = "", Y.hidden = !0, R.querySelector("output").textContent = "", L(F);
    }, j.onchange = async () => {
      const C = j.files[0];
      if (!C) return Y.click();
      try {
        const H = await Us(C);
        if (j.files[0] !== C) return;
        L("data:" + C.type + ";base64," + H), Y.hidden = !1, R.querySelector("output").textContent = "";
      } catch (H) {
        Y.click(), R.querySelector("output").textContent = H.message;
      }
    }, a && R.querySelector(".galleryEdit")) {
      const C = R.querySelector("output"), H = async (O) => {
        try {
          await e("gallery", { id: a.id, expected: a.revision, ...O }), location.reload();
        } catch (G) {
          C.textContent = G.message;
        }
      };
      R.querySelector("#galleryAdd").onchange = async (O) => {
        const G = [...O.target.files || []].slice(0, 16);
        if (G.length)
          try {
            const K = [];
            for (const N of G) K.push(await Us(N));
            C.textContent = "正在保存图片…", await H({ add: K });
          } catch (K) {
            C.textContent = K.message, O.target.value = "";
          }
      }, R.querySelectorAll("[data-gallery-cover]").forEach((O) => O.onclick = () => H({ cover: O.dataset.galleryCover })), R.querySelectorAll("[data-gallery-remove]").forEach((O) => O.onclick = () => {
        confirm("删除这张截图？") && H({ remove: [O.dataset.galleryRemove] });
      });
    }
    const X = new FormData(R);
    R.onsubmit = async (C) => {
      C.preventDefault();
      const H = R.querySelector(".accent");
      H.disabled = !0;
      const O = new FormData(R), G = {};
      try {
        for (const q of [...mi, ...gi]) {
          const D = O.get(q).trim();
          D !== X.get(q).trim() && (G[q] = bi.has(q) ? lp(D) : D);
        }
        if ("developers" in G) {
          G.dev = G.developers.join(", "), G.studio_id = null;
          const q = G.developers[0], D = l.filter((se) => !se.id.startsWith("name-") && q && [se.id, se.name_cn, se.name_jp, ...se.aliases || []].includes(q));
          D.length === 1 && (G.studio_id = D[0].id);
        }
        "publishers" in G && (G.publisher = G.publishers.join(", "));
        for (const q of Object.keys(yi)) {
          const D = "url-" + q;
          X.get(D) !== O.get(D) && ((G.links ??= {})[q] = O.get(D).trim());
        }
        const K = O.get("cover"), N = await e("card", {
          action: a ? "edit" : "create",
          id: a?.id,
          expected: a?.revision,
          patch: G,
          cover: K.size ? await Us(K) : null
        }), W = new URL(location.href);
        W.hash = i("game", N.id), W.href === location.href || history.replaceState(null, "", W), location.reload();
      } catch (K) {
        R.querySelector("output").textContent = K.message, H.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return vi("addCard").onclick = () => r(), r;
}
const Ks = new URLSearchParams(location.search).has("desktop"), Oe = (e) => document.getElementById(e), qs = encodeURIComponent, Se = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), pt = (e, t) => (e || []).map(t).join(""), op = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${Se(e)}">${Se(t)} ↗</a>` : "";
async function Zt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function rp(e) {
  let [t, n, s, l, i] = await Promise.all("cards studios series groups meta".split(" ").map((_) => Zt(_)));
  const o = (_) => new Map(_.map((c) => [c.id, c])), r = o(t), a = o(n), m = (_) => _.name_cn || _.name || _.name_jp || _.title_cn || _.id, h = (_) => a.get(_.studio_id), g = (_) => h(_) ? m(h(_)) : _.dev, w = (_, c) => "#/" + _ + "/" + qs(c), F = ip({ api: Zt, esc: Se, series: s, meta: i, studios: n, href: w }), R = (_, c, p) => "/" + (p ? "thumb" : "img") + "?id=" + qs(_.id) + "&f=" + qs(c), j = (_, c = !0) => _?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${Se(m(_))}" src="${R(_, c ? _.thumbs.cover : _.assets.cover, c)}">` : "", I = Oe("search"), Y = Oe("grid"), L = Oe("detail"), X = Oe("options");
  let C = "", H = "", O = "#/", G = [], K = 0, N;
  sp(Y);
  const W = i.facets, q = n.filter((_) => !_.id.startsWith("name-")), D = { 状态: ["收藏中", "全部", "待确认"], 语言: W.langs, 平台: W.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: W.genres, 厂商: q.map((_) => _.id) };
  X.innerHTML = pt(Object.entries(D), ([_, c]) => `<h3>${_}</h3>` + pt(c, (p, y) => `<label><input type="${["状态", "评分"].includes(_) ? "radio" : "checkbox"}" name="${_}" value="${Se(p)}" ${_ === "状态" && !y ? "checked" : ""}>${Se(_ === "厂商" ? m(a.get(p)) + " · " + a.get(p).card_count : p)}</label>`));
  const se = [...X.querySelectorAll("input")], de = (_) => _.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), Me = (_) => de(JSON.stringify(_)).includes(de(I.value)), oe = se[0];
  Oe("refresh").onclick = () => location.reload();
  function ue() {
    se.forEach((_) => _.checked = _ === oe), I.value = "", Oe("sort").selectedIndex = 0, le();
  }
  function le() {
    const _ = { studios: q, series: H ? null : s, groups: l }[C], c = o({ studio: n, series: s, group: l }[C] || []).get(H);
    if (e.firm.value = C === "studio" ? c : null, e.page.value = { route: C, title: c ? m(c) : { studios: "厂商", series: "系列", groups: "分组" }[C] || "我的收藏", list: !!_, homepage: /^https?:\/\//i.test(c?.homepage) ? c.homepage : "" }, _) {
      e.items.value = _.filter((v) => Me(v)).map((v) => {
        const b = v.works || v.ids;
        return {
          id: v.id,
          title: m(v),
          url: w({ studios: "studio", series: "series", groups: "group" }[C], v.id),
          count: b.length,
          color: v.color,
          homepage: /^https?:\/\//i.test(v.homepage) ? v.homepage : null,
          roles: v.roles ? "开发 " + (v.roles.developer?.length || 0) + " · 发行 " + (v.roles.publisher?.length || 0) : v.type,
          pictures: b.map((f) => r.get(f)).filter((f) => f?.assets?.cover).slice(0, 4).map((f) => R(f, f.thumbs.cover, !0))
        };
      });
      return;
    }
    const p = se.filter((v) => v.checked && v !== se[0]);
    e.filters.value = p.map((v) => ({ index: se.indexOf(v), label: v.parentNode.textContent }));
    const y = (v, b) => p.some((f) => f.name === v && f.value === b), E = (v, b) => !p.some((f) => f.name === v) || p.some((f) => f.name === v && b?.includes(f.value));
    G = t.filter((v) => !v.archived && (!H || (c?.works || c?.ids || []).includes(v.id)) && (y("状态", "全部") || (y("状态", "待确认") ? !["verified", "ignored"].includes(v.status) : v.status !== "ignored")) && (!v.duplicate_of || y("其他", "显示重复副本")) && Me([v.id, v.title_cn, v.title_jp, v.aliases, v.dev, h(v)?.aliases, g(v), v.genres, v.publisher, v.developers, v.publishers, v.notes, v.lookup, v.clues, v.links_norm]) && E("厂商", v.companies?.map((b) => b.id) || [v.studio_id]) && E("语言", v.langs) && E("平台", v.platforms_norm) && E("类型", v.genres) && (!y("其他", "有 DLC") || v.dlcs?.length) && (!y("其他", "可更新") || v.update_available) && (!y("其他", "有本地副本") || v.copies.some((b) => b.folder_ok)) && (!y("其他", "已分组") || l.some((b) => b.ids.includes(v.id))) && (v.rating || 0) >= (y("评分", "≥4") ? 4 : y("评分", "≥3") ? 3 : 0));
    const $ = [null, (v, b) => b.rating - v.rating, (v, b) => String(b.release || "").localeCompare(v.release || ""), (v, b) => m(v).localeCompare(m(b), "zh"), (v, b) => String(b.updated).localeCompare(v.updated), (v, b) => b.size_mb - v.size_mb][Oe("sort").selectedIndex];
    $ && G.sort($);
    const A = (v, b = g(v)) => ({
      id: v.id,
      url: w("game", v.id),
      title: m(v),
      original: v.title_jp,
      dev: b,
      cover: v.assets?.cover ? R(v, v.thumbs.cover, !0) : null,
      art: v.assets?.cover ? R(v, v.assets.cover, !1) : null
    });
    e.collection.value = t.filter((v) => !v.archived && !v.duplicate_of && v.status !== "ignored").map((v) => A(v)), e.empty.value = !t.length, e.items.value = G.map((v) => A(v, C === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([b]) => c?.roles?.[b]?.includes(v.id)).map(([, b]) => b).join(" · ") : g(v)));
  }
  function ve(_) {
    const c = N.assets?.shots || [];
    c.length && (K = (_ + c.length) % c.length, Oe("shot").innerHTML = `<img alt="截图 ${K + 1}" src="${R(N, c[K])}">`, Oe("shotPosition").textContent = K + 1 + " / " + c.length, [...Oe("film").children].forEach((p, y) => p.classList.toggle("active", y === K)), Oe("film").scrollLeft = Oe("film").children[K].offsetLeft - Oe("film").children[0].offsetLeft);
  }
  function Te() {
    Oe("members").innerHTML = pt(l, (_) => `<label><input type="checkbox" data-group="${Se(_.id)}" ${_.ids.includes(N.id) ? "checked" : ""}>${Se(_.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function ge(_, c, p) {
    const y = _.companies?.filter((E) => E.role === c && a.has(E.id)) || [];
    return y.length ? '<div class="company">' + p + "　" + pt(y, (E) => E.id.startsWith("name-") ? `<span>${Se(m(a.get(E.id)))}</span>` : `<a href="${w("studio", E.id)}">${a.get(E.id).logo ? `<img alt="" src="data:image/png;base64,${Se(a.get(E.id).logo)}">` : ""}${Se(m(a.get(E.id)))}</a>`) + "</div>" : "";
  }
  function Ce(_) {
    try {
      const c = new URL(_).hostname.replace(/^www[.]/, ""), [p, y, E] = c === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : c === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : c.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [c, "↗", "web"];
      return /^https?:/.test(_) ? `<a class="platform ${E}" title="${Se(c)}" href="${Se(_)}" target="_blank" rel="noopener noreferrer"><b>${y}</b>${p}</a>` : "";
    } catch {
      return "";
    }
  }
  function He(_) {
    const c = pt([...new Set(Object.values(_.links_norm || {}))], Ce);
    return c ? '<h3>作品出处</h3><div class="tools">' + c + "</div>" : "";
  }
  function Ke(_) {
    const { assets: c, thumbs: p } = N, y = c.cover ? 1 : 0, E = (A, v, b) => ({ url: R(N, A), thumb: R(N, v, !0), label: b }), $ = (c.shots || []).map((A, v) => E(A, p.shots[v], "截图 " + (v + 1)));
    y && $.unshift(E(c.cover, p.cover, "封面")), $.length && e.viewer.open(m(N), $, _ ? 0 : K + y, (A) => {
      A >= y && ve(A - y);
    });
  }
  let B;
  function U(_) {
    const c = !L.open;
    c && (B = { y: scrollY, link: [...Y.querySelectorAll(".game")].find((v) => v.hash === location.hash) });
    const p = G.indexOf(_);
    N = _;
    const y = t.filter((v) => v !== _ && (v.duplicate_of || v.id) === (_.duplicate_of || _.id)), E = _.archived ? -1 : _.copies.findIndex((v) => v.exe_ok), $ = _.series_id ? t.filter((v) => v.id !== _.id && v.series_id === _.series_id && !v.archived && !v.duplicate_of && v.status !== "ignored") : [], A = j(_, !1);
    L.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${p >= 0 && G.length > 1 ? p + 1 + " / " + G.length : ""}</span><button id="editCard">编辑资料</button><button id="shelfFromDetail">全屏浏览</button>
    ${Ks || _.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Ks && !_.archived ? '<button id="bind">关联目录</button>' : ""}
    ${_.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${G.includes(_) && G.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${A ? "" : "noCover"}"><div class="haze" aria-hidden="true">${A}</div>
    ${A ? '<button class="art" aria-label="放大封面">' + A + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${Se([_.release, _.rating != null ? "★ " + _.rating : "", _.sales != null ? "销量 " + _.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${Se(m(_))}</h1><p>${_.title_jp !== m(_) ? Se(_.title_jp) : ""}</p>
    ${ge(_, "developer", "开发商")}${ge(_, "publisher", "发行商")}
    ${_.series_id ? `<a href="${w("series", _.series_id)}">查看系列 →</a>` : ""}
    <p>${pt([..._.langs || [], ..._.genres || []], (v) => '<span class="tag">' + Se(v) + "</span>")}</p>
    <div class="tools">${E >= 0 ? `<button class="accent" data-run="launch" data-i="${E}">▶　启动游戏</button>` : ""}
    ${_.copies.some((v) => v.folder_ok) ? `<button data-run="folder" data-i="${_.copies.findIndex((v) => v.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${_.desc ? "<h3>作品简介</h3><p>" + Se(_.desc) + "</p>" : ""}
  ${_.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${pt(_.thumbs.shots, (v, b) => `<button data-slide="${b}"><img loading="lazy" alt="第 ${b + 1} 张" src="${R(_, v, !0)}"></button>`)}</div>` : ""}
  <p>${Se(_.notes)}</p>
  ${_.dlcs?.length ? "<h3>DLC · " + _.dlcs.length + "</h3>" : ""}
  ${pt(_.dlcs, (v) => `<p>${v.local ? "本地已有" : v.local === !1 ? "本地未收录" : "未知"} · ${op(v.link, v.title) || Se(v.title)}</p>`)}</div>
  <div>${He(_)}
  ${$.length ? "<h3>同系列收藏</h3>" + pt($, (v) => `<a class="sibling" href="${w("game", v.id)}">${j(v)}<span>${Se(m(v))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${_.copies.length ? `<details><summary>本地副本 · ${_.copies.length}　${Se(_.version_local)}</summary>
  <p>最新 ${Se(_.version_latest || "未知")} · ${_.update_available == null ? "更新未知" : _.update_available ? "可更新" : "无更新"}</p>
  ${pt(_.copies, (v, b) => `<article><p>${Se(v.path)}<br>${Se(v.exe || "未指定主程序")} · ${Se(v.size_mb ?? "—")} MB · ${Se(v.version || "版本未知")}</p>
  <button data-run="launch" data-i="${b}" ${v.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${b}" ${v.folder_ok ? "" : "disabled"}>打开目录</button><p>${v.folder_ok ? v.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${y.length ? "<h3>同作品其他副本</h3>" + pt(y, (v) => `<a href="${w("game", v.id)}">${Se(v.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(L), Te(), L.showModal(), ve(0), L.scrollTop = 0, c && hi(B?.link, L);
  }
  function pe() {
    const [_ = "", c = ""] = location.hash.slice(2).split("/");
    if (_ === "archive") {
      location.replace("#/");
      return;
    }
    const p = decodeURIComponent(c);
    if (_ === "game" && r.has(p)) {
      Y.children.length || le(), Oe("zoom").close(), U(r.get(p));
      return;
    }
    Oe("zoom").close(), L.close(), (C !== _ || H !== p) && (I.value = "", se.forEach((y) => y.checked = y === oe), window.scrollTo(0, 0)), C = _, H = p, O = location.hash || "#/", le();
  }
  L.onclose = () => {
    L.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", O), B && location.hash === O && (B.link?.focus({ preventScroll: !0 }), window.scrollTo(0, B.y)), B = null);
  }, L.addEventListener("click", (_) => {
    _.target.closest('a[href^="#/"]') && !_.target.closest("a").hash.startsWith("#/game/") && ue();
  });
  function Ie() {
    hi(B?.link, L, !0), L.close();
  }
  L.addEventListener("cancel", (_) => {
    _.preventDefault(), Ie();
  }), document.querySelectorAll("dialog").forEach((_) => _.addEventListener("click", (c) => {
    c.target === _ && (_ === L ? Ie() : _.close());
  })), window.onhashchange = pe, I.oninput = le, Oe("sort").onchange = X.onchange = le, Oe("filter").onclick = () => Oe("sheet").showModal();
  async function ke(_) {
    l = await Zt("groups", _), L.open && Te(), le();
  }
  document.onchange = async (_) => {
    const c = _.target;
    if (c.type === "color" && await ke({ action: "set_color", id: c.parentNode.dataset.id, color: c.value }), c.dataset.group) try {
      await ke({ action: c.checked ? "add_game" : "remove_game", id: c.dataset.group, card_id: N.id });
    } finally {
      Te();
    }
  }, document.onclick = async (_) => {
    const c = _.target.closest("button");
    if (!c) return;
    const p = c.dataset;
    if ("close" in p && (c.closest("dialog") === L ? Ie() : c.closest("dialog").close()), "reset" in p && ue(), "index" in p && (se[p.index].checked = !1, se.some((y) => y.name === "状态" && y.checked) || (se[0].checked = !0), le()), p.next && location.replace(w("game", G[(G.indexOf(N) + Number(p.next) + G.length) % G.length].id)), c.id === "editCard" && F(N), c.id === "shelfFromDetail" && (L.close(), e.shelf?.open(N.id)), c.id === "bind" && (await Zt("bind", { id: N.id })).changed && location.reload(), p.card === "undo" && (await Zt("card", { action: p.card, id: N.id, expected: N.revision }), location.reload()), (c.id === "shot" || c.classList.contains("art")) && Ke(c.id !== "shot"), p.slide && ve(+p.slide), !(p.run === "launch" && N.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + N.copies[+p.i].exe)) && (p.run && await Zt("launch", { id: N.id, index: +p.i, action: p.run }), p.op)) {
      const y = p.op, E = c.parentNode.dataset.id || "";
      if (y === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await ke({ action: y, id: E });
        return;
      }
      const $ = prompt("分组名称")?.trim();
      if (!$) return;
      await ke({ action: y, id: E, name: $ }), L.open && y === "create" && await ke({ action: "add_game", id: l.at(-1).id, card_id: N.id });
    }
  }, document.onkeydown = (_) => {
    L.open && !Oe("zoom").open && !Oe("editor").open && ["ArrowLeft", "ArrowRight"].includes(_.key) && (_.preventDefault(), ve(K + (_.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (_.key === "/" && document.activeElement !== I && (_.preventDefault(), I.focus()), _.key === "Escape" && (I.value = "", le()));
  }, pe(), Ks && await Zt("ready", {});
}
const ap = {
  key: 1,
  id: "frame",
  class: "frame"
}, up = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, cp = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, fp = {
  "data-win": "close",
  "aria-label": "关闭"
}, dp = { "aria-label": "主导航" }, pp = ["href", "aria-label", "title"], hp = { class: "heading" }, vp = { class: "titleLine" }, mp = {
  key: 0,
  class: "count"
}, gp = { class: "search" }, yp = { class: "controls" }, bp = {
  class: "sort",
  title: "排序"
}, _p = ["aria-pressed"], kp = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, wp = { id: "addCard" }, xp = { id: "refresh" }, Cp = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, Sp = {
  key: 1,
  id: "chips"
}, $p = ["data-index"], Mp = {
  key: 2,
  role: "alert"
}, Tp = ["href"], Ap = {
  key: 0,
  class: "strip"
}, Ep = ["src"], Pp = ["href"], Lp = ["data-id"], Op = ["value"], Rp = ["href", "title"], Ip = { class: "box" }, Dp = {
  class: "wash",
  "aria-hidden": "true"
}, jp = ["src"], Fp = ["src"], Np = {
  key: 1,
  class: "placeholder"
}, Vp = { class: "gameTitle" }, Hp = { key: 0 }, Bp = {
  key: 2,
  class: "welcome"
}, Up = {
  key: 1,
  "data-op": "create"
}, Kp = {
  key: 2,
  "data-reset": ""
}, qp = { class: "row prefsHead" }, Wp = ["aria-checked"], zp = ["aria-checked"], Gp = { class: "aiSettings" }, Jp = ["value"], Yp = ["placeholder"], Xp = ["placeholder"], Zp = { class: "aiModelRow" }, Qp = { id: "aiModelOptions" }, eh = ["value"], th = ["disabled"], nh = { key: 0 }, sh = { class: "optionalAI" }, lh = { class: "row" }, ih = ["disabled"], oh = ["disabled"], rh = ["disabled"], ah = { role: "status" }, uh = { class: "help" }, ch = { class: "row" }, fh = ["disabled"], dh = { role: "status" }, ph = ["value"], hh = /* @__PURE__ */ hn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ z(), n = /* @__PURE__ */ an(), s = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(), i = /* @__PURE__ */ z(), o = /* @__PURE__ */ an({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ an([]), a = /* @__PURE__ */ an([]), m = /* @__PURE__ */ an([]), h = [["", "收藏", di], ["studios", "厂商", ju], ["series", "系列", Uu], ["groups", "分组", Nu]], g = { studio: "studios", group: "groups" }, w = Le(() => g[o.value.route] ?? o.value.route), F = /* @__PURE__ */ z(!1), R = /* @__PURE__ */ z(!1), j = /* @__PURE__ */ z(""), I = /* @__PURE__ */ z(), Y = /* @__PURE__ */ z(!1), L = /* @__PURE__ */ z(!1), X = new URLSearchParams(location.search).has("desktop"), C = (b) => document.getElementById(b);
    async function H(b) {
      const f = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: b }) });
      if (!f.ok) throw Error("窗口操作失败");
      return f.json();
    }
    function O(b) {
      if (Y.value) {
        const f = C("frame").cloneNode(!0);
        f.removeAttribute("id"), b.prepend(f);
      }
    }
    function G(b) {
      L.value = b, document.documentElement.classList.toggle("masked", b);
    }
    const K = /* @__PURE__ */ z(localStorage.originalTitle === "true");
    async function N() {
      const b = !K.value;
      Y.value ? await H(b ? "original" : "translated") : localStorage.originalTitle = String(b), K.value = b;
    }
    const W = /* @__PURE__ */ z(localStorage.compactDisplay === "true"), q = /* @__PURE__ */ z(""), D = /* @__PURE__ */ z(""), se = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], de = /* @__PURE__ */ z({ mcp_url: "", mcp_tools: "" }), Me = /* @__PURE__ */ z(!1), oe = /* @__PURE__ */ z(!1), ue = /* @__PURE__ */ z(""), le = /* @__PURE__ */ z(""), ve = /* @__PURE__ */ z("deepseek"), Te = /* @__PURE__ */ z(""), ge = /* @__PURE__ */ z(""), Ce = /* @__PURE__ */ z(!1), He = /* @__PURE__ */ z(!1), Ke = /* @__PURE__ */ z(!1), B = /* @__PURE__ */ z([]);
    function U(b) {
      return se.find((f) => f.id === b)?.base || "";
    }
    function pe(b, f) {
      const d = (b || "").toLowerCase(), k = (f || "").toLowerCase();
      return d.includes("deepseek.com") ? "deepseek" : d.includes("openai.com") ? "openai" : d.includes("openrouter.ai") ? "openrouter" : k.startsWith("deepseek/") ? "deepseek" : k.startsWith("openai/") ? "openai" : k.startsWith("openrouter/") ? "openrouter" : b ? "custom" : "deepseek";
    }
    function Ie() {
      ue.value = U(ve.value), B.value = [], ge.value = "";
    }
    async function ke() {
      try {
        const b = await fetch("/api/assistant/status");
        if (!b.ok) throw Error();
        const f = await b.json();
        de.value = { mcp_url: f.mcp_url || "", mcp_tools: f.mcp_tools || "" }, Me.value = !!f.configured, oe.value = !!f.has_key, ue.value = f.base_url || "", le.value = f.model || "", !ue.value && !le.value && !oe.value ? (ve.value = "deepseek", ue.value = U("deepseek")) : ve.value = pe(ue.value, le.value);
      } catch {
        Me.value = !1;
      }
    }
    async function _() {
      Ke.value = !0, ge.value = "正在读取模型列表…";
      try {
        const b = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ue.value, api_key: Te.value }) }), f = await b.json();
        if (!b.ok) throw Error(f.error || "读取模型失败");
        B.value = Array.isArray(f.models) ? f.models : [], ge.value = B.value.length ? `已读取 ${B.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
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
        const b = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ue.value, model: le.value, api_key: Te.value }) }), f = await b.json();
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
        const b = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...de.value, base_url: ue.value, model: le.value, api_key: Te.value }) }), f = await b.json();
        if (!b.ok) throw Error(f.error || "保存失败");
        await ke(), Te.value = "", Me.value = !!f.configured, oe.value = !!f.has_key, ge.value = f.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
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
          await ke(), Te.value = "", Me.value = !1, oe.value = !1, B.value = [], ve.value = "deepseek", ue.value = U("deepseek"), le.value = "", ge.value = "已停用并清除 Key";
        } catch (b) {
          ge.value = b.message;
        } finally {
          Ce.value = !1;
        }
      }
    }
    async function E(b) {
      Y.value ? await H(b ? "compact" : "standard") : localStorage.compactDisplay = String(b), W.value = b;
    }
    async function $() {
      D.value = "", ge.value = "", Te.value = "", B.value = [], await ke(), I.value?.showModal(), I.value.scrollTop = 0;
      try {
        const b = await fetch("/api/mcp-config");
        if (!b.ok) throw Error();
        q.value = JSON.stringify(await b.json(), null, 2);
      } catch {
        D.value = "配置读取失败，请查看 README";
      }
    }
    async function A() {
      try {
        await navigator.clipboard.writeText(q.value), D.value = "已复制";
      } catch {
        I.value?.querySelector("textarea")?.select(), D.value = "请按 Ctrl+C 复制";
      }
    }
    async function v() {
      const b = !L.value;
      Y.value ? await H(b ? "hide" : "show") : localStorage.setItem("privateDisplay", String(b)), G(b);
    }
    return gl(async () => {
      try {
        if (ke(), X)
          try {
            const T = await H("init");
            Y.value = !0, W.value = !!T.compact, K.value = !!T.original, document.documentElement.classList.add("desktop"), G(T.private);
          } catch {
            G(localStorage.privateDisplay === "true");
          }
        else G(localStorage.privateDisplay === "true");
        const b = (T) => T.target instanceof Element && !!T.target.closest(".drag");
        let f = null, d = !1;
        document.addEventListener("mousedown", (T) => {
          if (!(T.button !== 0 || !b(T))) {
            if (T.detail >= 2) {
              f = null, H("maximize");
              return;
            }
            f = { x: T.screenX, y: T.screenY }, d = !1;
          }
        }), document.addEventListener("mousemove", (T) => {
          !f || d || !(T.buttons & 1) || Math.abs(T.screenX - f.x) + Math.abs(T.screenY - f.y) < 4 || (d = !0, f = null, H("start_dragging"));
        });
        const k = () => {
          f = null, d = !1;
        };
        document.addEventListener("mouseup", k), window.addEventListener("blur", k), document.addEventListener("click", (T) => {
          const Q = T.target.closest("[data-win]")?.dataset.win;
          Q && H(Q);
        }), await Dt(), await rp({ page: o, firm: n, items: r, collection: a, empty: F, filters: m, attachWindow: O, viewer: s.value, shelf: t.value }), R.value = !0;
      } catch (b) {
        j.value = String(b);
      }
    }), (b, f) => (x(), S(ce, null, [
      Z(Xc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      Z(tp, {
        ref_key: "assistant",
        ref: i,
        desktop: ee(X),
        count: a.value.length,
        onConfigure: $
      }, null, 8, ["desktop", "count"]),
      Z(sd, {
        ref_key: "importer",
        ref: l,
        desktop: ee(X)
      }, null, 8, ["desktop"]),
      L.value ? te("", !0) : (x(), xt(Vc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: K.value
      }, null, 8, ["items", "original"])),
      Y.value ? (x(), S("div", ap, [
        f[14] || (f[14] = u("div", { class: "drag" }, null, -1)),
        u("button", up, [
          Z(ee(Wu))
        ]),
        u("button", cp, [
          Z(ee(Bo))
        ]),
        u("button", fp, [
          Z(ee(jt))
        ])
      ])) : te("", !0),
      u("nav", dp, [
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
        (x(), S(ce, null, Ne(h, ([d, k, T]) => u("a", {
          key: d,
          href: "#/" + d,
          class: ze({ active: w.value === d }),
          "aria-label": k,
          title: k
        }, [
          (x(), xt(la(T))),
          u("span", null, V(k), 1)
        ], 10, pp)), 64)),
        u("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: f[0] || (f[0] = (d) => i.value?.open())
        }, [
          Z(ee(Uo)),
          f[15] || (f[15] = u("span", null, "终端", -1))
        ]),
        u("button", {
          id: "settings",
          onClick: $,
          "aria-label": "设置",
          title: "设置"
        }, [
          Z(ee(Zu)),
          f[16] || (f[16] = u("span", null, "设置", -1))
        ])
      ]),
      u("main", null, [
        u("header", null, [
          u("div", hp, [
            u("div", vp, [
              u("h1", null, V(o.value.title), 1),
              R.value ? (x(), S("span", mp, V(String(r.value.length).padStart(2, "0")), 1)) : te("", !0)
            ])
          ]),
          u("div", gp, [
            Z(ee(Xu)),
            f[19] || (f[19] = u("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            f[20] || (f[20] = u("kbd", null, "/", -1))
          ]),
          Ze(u("div", yp, [
            u("label", bp, [
              Z(ee(Du)),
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
              Z(ee(Qu))
            ], 2),
            !L.value && r.value.length ? (x(), S("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: f[1] || (f[1] = (d) => t.value?.open())
            }, [
              Z(ee(Vu)),
              f[22] || (f[22] = u("span", null, "全屏", -1))
            ])) : te("", !0),
            u("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": W.value,
              onClick: f[2] || (f[2] = (d) => E(!W.value))
            }, [
              Z(ee(Hu))
            ], 8, _p),
            u("button", kp, [
              Z(ee(Hs))
            ]),
            u("div", {
              id: "addMenu",
              popover: "",
              onClick: f[4] || (f[4] = (d) => d.currentTarget.hidePopover())
            }, [
              ee(X) ? (x(), S("button", {
                key: 0,
                id: "importGames",
                onClick: f[3] || (f[3] = (d) => l.value?.open())
              }, [
                Z(ee(kl)),
                f[23] || (f[23] = ae("导入游戏…", -1))
              ])) : te("", !0),
              u("button", wp, [
                Z(ee(Hs)),
                f[24] || (f[24] = ae("添加作品", -1))
              ]),
              u("button", xp, [
                Z(ee(Gu)),
                f[25] || (f[25] = ae("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [su, !o.value.list]
          ]),
          o.value.route === "groups" ? (x(), S("button", Cp, [
            Z(ee(Hs))
          ])) : te("", !0)
        ]),
        n.value ? (x(), xt(Cc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: L.value ? void 0 : r.value.find((d) => d.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : te("", !0),
        !o.value.list && m.value.length ? (x(), S("div", Sp, [
          (x(!0), S(ce, null, Ne(m.value, (d) => (x(), S("button", {
            "data-index": d.index,
            key: d.index
          }, V(d.label) + " ×", 9, $p))), 128)),
          f[26] || (f[26] = u("button", { "data-reset": "" }, "重置", -1))
        ])) : te("", !0),
        j.value ? (x(), S("p", Mp, V(j.value), 1)) : te("", !0),
        u("section", {
          id: "grid",
          class: ze({ list: o.value.list, compact: W.value && !o.value.list })
        }, [
          o.value.list ? (x(!0), S(ce, { key: 0 }, Ne(r.value, (d) => (x(), S("article", {
            key: d.id
          }, [
            u("a", {
              href: d.url
            }, [
              d.pictures?.length ? (x(), S("div", Ap, [
                (x(!0), S(ce, null, Ne(d.pictures, (k) => (x(), S("img", {
                  src: k,
                  loading: "lazy",
                  alt: ""
                }, null, 8, Ep))), 256))
              ])) : te("", !0),
              u("h2", null, V(d.title), 1),
              u("small", null, V(d.count) + " 部作品　" + V(d.roles), 1)
            ], 8, Tp),
            d.homepage ? (x(), S("a", {
              key: 0,
              href: d.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, Pp)) : te("", !0),
            o.value.route === "groups" ? (x(), S("div", {
              key: 1,
              class: "tools",
              "data-id": d.id
            }, [
              u("input", {
                type: "color",
                "aria-label": "换色",
                value: d.color
              }, null, 8, Op),
              f[27] || (f[27] = u("button", { "data-op": "rename" }, "重命名", -1)),
              f[28] || (f[28] = u("button", { "data-op": "delete" }, "删除", -1))
            ], 8, Lp)) : te("", !0)
          ]))), 128)) : (x(!0), S(ce, { key: 1 }, Ne(r.value, (d, k) => (x(), S("a", {
            class: "game",
            key: d.id,
            href: d.url,
            title: L.value ? void 0 : K.value && d.original || d.title
          }, [
            u("div", Ip, [
              d.cover ? (x(), S(ce, { key: 0 }, [
                u("div", Dp, [
                  u("img", {
                    src: d.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, jp)
                ]),
                u("img", {
                  src: d.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, Fp)
              ], 64)) : (x(), S("div", Np, V(d.title), 1)),
              L.value ? (x(), xt(ee(fi), {
                key: 2,
                class: "veil"
              })) : te("", !0)
            ]),
            u("div", Vp, [
              u("strong", null, V(L.value ? "藏品 " + String(k + 1).padStart(2, "0") : K.value && d.original || d.title), 1),
              u("small", null, V(String(k + 1).padStart(2, "0")), 1)
            ]),
            L.value ? te("", !0) : (x(), S("span", Hp, V(d.dev), 1))
          ], 8, Rp))), 128)),
          R.value && !r.value.length ? (x(), S("article", Bp, [
            Z(ee(di)),
            u("h2", null, V(F.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            F.value && !o.value.list ? (x(), S(ce, { key: 0 }, [
              f[29] || (f[29] = u("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              ee(X) ? (x(), S("button", {
                key: 0,
                class: "accent",
                onClick: f[5] || (f[5] = (d) => l.value?.open())
              }, "导入游戏")) : te("", !0),
              u("button", {
                class: ze({ accent: !ee(X) }),
                onClick: f[6] || (f[6] = (d) => C("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (x(), S("button", Up, "新建分组")) : (x(), S("button", Kp, "清空搜索和筛选"))
          ])) : te("", !0)
        ], 2)
      ]),
      u("dialog", {
        ref_key: "settings",
        ref: I,
        class: "prefs"
      }, [
        u("div", qp, [
          f[30] || (f[30] = u("h2", null, "设置", -1)),
          u("button", {
            type: "button",
            onClick: f[7] || (f[7] = (d) => I.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Z(ee(jt))
          ])
        ]),
        u("section", null, [
          u("button", {
            role: "switch",
            "aria-checked": K.value,
            onClick: N
          }, [
            Z(ee(Bu)),
            f[31] || (f[31] = ae("优先显示原名", -1)),
            f[32] || (f[32] = u("i", null, null, -1))
          ], 8, Wp),
          f[35] || (f[35] = u("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          u("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": L.value,
            onClick: v
          }, [
            Z(ee(fi)),
            f[33] || (f[33] = ae("隐蔽模式", -1)),
            f[34] || (f[34] = u("i", null, null, -1))
          ], 8, zp),
          f[36] || (f[36] = u("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        u("details", Gp, [
          f[48] || (f[48] = u("summary", null, "内置 AI 助手（可选）", -1)),
          u("form", {
            class: "aiConfig",
            onSubmit: qe(p, ["prevent"])
          }, [
            f[46] || (f[46] = u("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
            u("label", null, [
              f[37] || (f[37] = ae("服务商", -1)),
              Ze(u("select", {
                "onUpdate:modelValue": f[8] || (f[8] = (d) => ve.value = d),
                onChange: Ie
              }, [
                (x(), S(ce, null, Ne(se, (d) => u("option", {
                  key: d.id,
                  value: d.id
                }, V(d.label), 9, Jp)), 64))
              ], 544), [
                [wu, ve.value]
              ])
            ]),
            u("label", null, [
              f[38] || (f[38] = ae("接口地址", -1)),
              Ze(u("input", {
                "onUpdate:modelValue": f[9] || (f[9] = (d) => ue.value = d),
                type: "url",
                maxlength: "2048",
                placeholder: ve.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
              }, null, 8, Yp), [
                [ct, ue.value]
              ])
            ]),
            u("label", null, [
              f[39] || (f[39] = ae("API Key", -1)),
              Ze(u("input", {
                "onUpdate:modelValue": f[10] || (f[10] = (d) => Te.value = d),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: oe.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
              }, null, 8, Xp), [
                [ct, Te.value]
              ])
            ]),
            u("label", null, [
              f[40] || (f[40] = ae("模型 ", -1)),
              u("div", Zp, [
                Ze(u("input", {
                  "onUpdate:modelValue": f[11] || (f[11] = (d) => le.value = d),
                  list: "aiModelOptions",
                  required: "",
                  maxlength: "200",
                  placeholder: "可手动输入，或点右侧读取模型列表"
                }, null, 512), [
                  [ct, le.value]
                ]),
                u("datalist", Qp, [
                  (x(!0), S(ce, null, Ne(B.value, (d) => (x(), S("option", {
                    key: d.id,
                    value: d.id
                  }, V(d.name || d.id), 9, eh))), 128))
                ]),
                u("button", {
                  type: "button",
                  disabled: Ke.value || Ce.value,
                  onClick: _
                }, V(Ke.value ? "读取中…" : "读取模型"), 9, th)
              ])
            ]),
            B.value.length ? (x(), S("small", nh, "已读取 " + V(B.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : te("", !0),
            u("details", sh, [
              f[43] || (f[43] = u("summary", null, "外部 MCP 工具", -1)),
              f[44] || (f[44] = u("p", null, "仅连接受信任的 Streamable HTTP 服务。助手可读取已选工具的说明，调用前会展示参数并请求确认。外部操作无法撤销。", -1)),
              u("label", null, [
                f[41] || (f[41] = ae("服务地址", -1)),
                Ze(u("input", {
                  type: "url",
                  "onUpdate:modelValue": f[12] || (f[12] = (d) => de.value.mcp_url = d),
                  placeholder: "http://127.0.0.1:8000/mcp"
                }, null, 512), [
                  [
                    ct,
                    de.value.mcp_url,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              u("label", null, [
                f[42] || (f[42] = ae("允许的工具", -1)),
                Ze(u("input", {
                  "onUpdate:modelValue": f[13] || (f[13] = (d) => de.value.mcp_tools = d),
                  placeholder: "以逗号分隔工具名"
                }, null, 512), [
                  [
                    ct,
                    de.value.mcp_tools,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              f[45] || (f[45] = u("small", null, "地址和工具名都清空后保存即可停用。", -1))
            ]),
            f[47] || (f[47] = u("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            u("div", lh, [
              u("button", {
                class: "accent",
                type: "submit",
                disabled: Ce.value || He.value
              }, "保存配置", 8, ih),
              u("button", {
                type: "button",
                disabled: Ce.value || He.value || !le.value.trim(),
                onClick: c
              }, V(He.value ? "测试中…" : "测试连接"), 9, oh),
              oe.value ? (x(), S("button", {
                key: 0,
                type: "button",
                disabled: Ce.value,
                onClick: y
              }, "停用并清除 Key", 8, rh)) : te("", !0)
            ]),
            u("small", ah, V(ge.value), 1)
          ], 32)
        ]),
        u("details", uh, [
          f[57] || (f[57] = u("summary", null, "使用帮助 · GameVault 1.0", -1)),
          u("section", null, [
            f[52] || (f[52] = Ia("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手只提供受限收藏工具，不是通用 shell。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            u("div", ch, [
              u("button", {
                disabled: !q.value,
                onClick: A
              }, "复制 MCP 配置", 8, fh),
              u("small", dh, V(D.value), 1)
            ]),
            u("details", null, [
              f[49] || (f[49] = u("summary", null, "如何连接", -1)),
              f[50] || (f[50] = u("p", null, [
                ae("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                u("code", null, "python -m pip install -r requirements.txt"),
                ae("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              u("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: q.value,
                rows: "7"
              }, null, 8, ph),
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
Au(hh).mount("#app");
