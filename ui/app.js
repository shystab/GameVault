// @__NO_SIDE_EFFECTS__
function ul(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const $e = {}, Xt = [], mt = () => {
}, ki = () => !1, vs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), gs = (e) => e.startsWith("onUpdate:"), Oe = Object.assign, cl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Qo = Object.prototype.hasOwnProperty, we = (e, t) => Qo.call(e, t), ce = Array.isArray, jt = (e) => fn(e) === "[object Map]", rn = (e) => fn(e) === "[object Set]", Sl = (e) => fn(e) === "[object Date]", ve = (e) => typeof e == "function", Ae = (e) => typeof e == "string", bt = (e) => typeof e == "symbol", xe = (e) => e !== null && typeof e == "object", wi = (e) => (xe(e) || ve(e)) && ve(e.then) && ve(e.catch), _i = Object.prototype.toString, fn = (e) => _i.call(e), er = (e) => fn(e).slice(8, -1), xi = (e) => fn(e) === "[object Object]", dl = (e) => Ae(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _n = /* @__PURE__ */ ul(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), tr = 1e4, ms = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > tr && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, nr = /-\w/g, Ge = /* @__PURE__ */ ms((e) => e.replace(nr, (t) => t.slice(1).toUpperCase())), sr = /\B([A-Z])/g, Ht = /* @__PURE__ */ ms(
  (e) => e.replace(sr, "-$1").toLowerCase()
), ys = /* @__PURE__ */ ms((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ls = /* @__PURE__ */ ms((e) => e ? `on${ys(e)}` : ""), gt = (e, t) => !Object.is(e, t), Qn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ci = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, fl = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, lr = (e) => {
  const t = Ae(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ml;
const bs = () => Ml || (Ml = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Be(e) {
  if (ce(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = Ae(s) ? ar(s) : Be(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (Ae(e) || xe(e))
    return e;
}
const ir = /;(?![^(]*\))/g, or = /:([^]+)/, rr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ar(e) {
  const t = {};
  return e.replace(rr, (n) => n.startsWith("/*") ? "" : n).split(ir).forEach((n) => {
    if (n) {
      const s = n.split(or);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function je(e) {
  let t = "";
  if (Ae(e))
    t = e;
  else if (ce(e))
    for (let n = 0; n < e.length; n++) {
      const s = je(e[n]);
      s && (t += s + " ");
    }
  else if (xe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const ur = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", cr = /* @__PURE__ */ ul(ur);
function $i(e) {
  return !!e || e === "";
}
function dr(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = pn(e[l], t[l], n);
  return s;
}
function Tl(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), l = new Uint8Array(s.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!l[r] && pn(i, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    l[o] = 1;
  }
  return !0;
}
function fr(e, t, n) {
  let s = jt(e), l = jt(t);
  if (s || l || (s = rn(e), l = rn(t), s || l))
    return s && l ? Tl(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const a = we(e, r), p = we(t, r);
    if (a && !p || !a && p || !pn(e[r], t[r], n))
      return !1;
  }
  return Al(e) === Al(t);
}
function El(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [l, i] = n;
  if (l.has(e) || i.has(t))
    return l.get(e) === t && i.get(t) === e;
  l.set(e, t), i.set(t, e);
  const o = s(e, t, n);
  return l.delete(e), i.delete(t), o;
}
function pn(e, t, n) {
  if (e === t) return !0;
  let s = Sl(e), l = Sl(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = bt(e), l = bt(t), s || l ? e === t : (s = ce(e), l = ce(t), s || l ? s && l ? El(e, t, n, dr) : !1 : (s = xe(e), l = xe(t), s || l ? !s || !l ? !1 : El(e, t, n, fr) : String(e) === String(t))));
}
function Si(e, t) {
  return e.findIndex((n) => pn(n, t));
}
function Al(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? fn(e) : String(e);
}
const Mi = (e) => !!(e && e.__v_isRef === !0), K = (e) => Ae(e) ? e : e == null ? "" : ce(e) || xe(e) && (e.toString === _i || !ve(e.toString)) ? Mi(e) ? K(e.value) : JSON.stringify(e, Ti, 2) : String(e), Ti = (e, t) => Mi(t) ? Ti(e, t.value) : jt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[Ps(s, i) + " =>"] = l, n),
    {}
  )
} : rn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ps(n))
} : bt(t) ? Ps(t) : xe(t) && !ce(t) && !xi(t) ? String(t) : t, Ps = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    bt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Ie;
class Ei {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ie && (Ie.active ? (this.parent = Ie, this.index = (Ie.scopes || (Ie.scopes = [])).push(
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
      const n = Ie;
      try {
        return Ie = this, t();
      } finally {
        Ie = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ie, Ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ie === this)
        Ie = this.prevScope;
      else {
        let t = Ie;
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
  return Ie;
}
function pr(e, t = !1) {
  Ie && (Ie.active ? Ie.cleanups.push(e) : e());
}
let Me;
const Os = /* @__PURE__ */ new WeakSet();
class Li {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ie && (Ie.active ? Ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Os.has(this) && (Os.delete(this), this.trigger()));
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
    this.flags |= 2, Ll(this), Ii(this);
    const t = Me, n = ot;
    Me = this, ot = !0;
    try {
      return this.fn();
    } finally {
      Ri(this), Me = t, ot = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        vl(t);
      this.deps = this.depsTail = void 0, Ll(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Os.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ys(this) && this.run();
  }
  get dirty() {
    return Ys(this);
  }
}
let Pi = 0, xn, Cn;
function Oi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Cn, Cn = e;
    return;
  }
  e.next = xn, xn = e;
}
function pl() {
  Pi++;
}
function hl() {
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
function Ii(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ri(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), vl(s), hr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function Ys(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ji(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ji(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Pn) || (e.globalVersion = Pn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ys(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Me, s = ot;
  Me = e, ot = !0;
  try {
    Ii(e);
    const l = e.fn(e._value);
    (t.version === 0 || gt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Me = n, ot = s, Ri(e), e.flags &= -3;
  }
}
function vl(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      vl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function hr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let ot = !0;
const Di = [];
function kt() {
  Di.push(ot), ot = !1;
}
function wt() {
  const e = Di.pop();
  ot = e === void 0 ? !0 : e;
}
function Ll(e) {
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
let Pn = 0;
class vr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class gl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Me || !ot || Me === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Me)
      n = this.activeLink = new vr(Me, this), Me.deps ? (n.prevDep = Me.depsTail, Me.depsTail.nextDep = n, Me.depsTail = n) : Me.deps = Me.depsTail = n, Fi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Me.depsTail, n.nextDep = void 0, Me.depsTail.nextDep = n, Me.depsTail = n, Me.deps === n && (Me.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Pn++, this.notify(t);
  }
  notify(t) {
    pl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      hl();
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
const Js = /* @__PURE__ */ new WeakMap(), Qt = /* @__PURE__ */ Symbol(
  ""
), Xs = /* @__PURE__ */ Symbol(
  ""
), an = /* @__PURE__ */ Symbol(
  ""
);
function He(e, t, n) {
  if (ot && Me) {
    let s = Js.get(e);
    s || Js.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new gl()), l.map = s, l.key = n), l.track();
  }
}
function Et(e, t, n, s, l, i) {
  const o = Js.get(e);
  if (!o) {
    Pn++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (pl(), t === "clear")
    o.forEach(r);
  else {
    const a = ce(e), p = a && dl(n);
    if (a && n === "length") {
      const f = Number(s);
      o.forEach((g, x) => {
        (x === "length" || x === an || !bt(x) && x >= f) && r(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), p && r(o.get(an)), t) {
        case "add":
          a ? p && r(o.get("length")) : (r(o.get(Qt)), jt(e) && r(o.get(Xs)));
          break;
        case "delete":
          a || (r(o.get(Qt)), jt(e) && r(o.get(Xs)));
          break;
        case "set":
          jt(e) && r(o.get(Qt));
          break;
      }
  }
  hl();
}
function nn(e) {
  const t = /* @__PURE__ */ ke(e);
  return t === e || (He(t, "iterate", an), /* @__PURE__ */ Qe(e)) ? t : /* @__PURE__ */ rt(e) ? /* @__PURE__ */ At(e) ? t.map((n) => Ft(et(n))) : t.map(Ft) : t.map(et);
}
function ks(e) {
  return He(e = /* @__PURE__ */ ke(e), "iterate", an), e;
}
const gr = (e) => Ft(et(e));
function Mt(e) {
  return /* @__PURE__ */ rt(e) ? /* @__PURE__ */ At(e) ? gr : Ft : et;
}
const mr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Is(this, Symbol.iterator, Mt(this));
  },
  concat(...e) {
    return nn(this).concat(
      ...e.map((t) => ce(t) ? nn(t) : t)
    );
  },
  entries() {
    const e = Mt(this);
    return Is(this, "entries", (t) => (t[1] = e(t[1]), t));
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
      (n) => n.map(Mt(this)),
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
      (n) => Mt(this)(n),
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
      (n) => Mt(this)(n),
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
    return Rs(this, "includes", e);
  },
  indexOf(...e) {
    return Rs(this, "indexOf", e);
  },
  join(e) {
    return nn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Rs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return xt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hn(this, "pop");
  },
  push(...e) {
    return hn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ol(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ol(this, "reduceRight", e, t);
  },
  shift() {
    return hn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return xt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hn(this, "splice", e);
  },
  toReversed() {
    return nn(this).toReversed();
  },
  toSorted(e) {
    return nn(this).toSorted(e);
  },
  toSpliced(...e) {
    return nn(this).toSpliced(...e);
  },
  unshift(...e) {
    return hn(this, "unshift", e);
  },
  values() {
    return Is(this, "values", Mt(this));
  }
};
function Is(e, t, n) {
  const s = ks(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ Qe(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => Pl(i.next(), n), l !== Ni[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => Pl(i._next(), n);
  }
  return i;
}
function Pl(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Ni = Array.prototype;
function xt(e, t, n, s, l, i) {
  const o = ks(e), r = o !== e && !/* @__PURE__ */ Qe(e), a = o[t];
  if (a !== Ni[t]) {
    const g = a.apply(e, i);
    return r ? et(g) : g;
  }
  let p = n;
  if (o !== e)
    if (r) {
      const g = Mt(e);
      p = function(x, D) {
        return n.call(this, g(x), D, e);
      };
    } else n.length > 2 && (p = function(g, x) {
      return n.call(this, g, x, e);
    });
  const f = a.call(o, p, s);
  return r && l ? l(f) : f;
}
function Ol(e, t, n, s) {
  const l = ks(e), i = l !== e && !/* @__PURE__ */ Qe(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const p = Mt(e);
      r = s.length === 0, o = function(f, g, x) {
        return r && (r = !1, f = p(f)), n.call(this, f, p(g), x, e);
      };
    } else n.length > 3 && (o = function(p, f, g) {
      return n.call(this, p, f, g, e);
    });
  const a = l[t](o, ...s);
  return r ? Mt(e)(a) : a;
}
function Rs(e, t, n) {
  const s = /* @__PURE__ */ ke(e);
  He(s, "iterate", an);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ bl(n[0]) ? (n[0] = /* @__PURE__ */ ke(n[0]), s[t](...n)) : l;
}
function hn(e, t, n = []) {
  kt(), pl();
  const s = (/* @__PURE__ */ ke(e))[t].apply(e, n);
  return hl(), wt(), s;
}
const yr = /* @__PURE__ */ ul("__proto__,__v_isRef,__isVue"), Vi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(bt)
);
function br(e) {
  bt(e) || (e = String(e));
  const t = /* @__PURE__ */ ke(this);
  return He(t, "has", e), t.hasOwnProperty(e);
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
      return s === (l ? i ? Er : Wi : i ? zi : qi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ce(t);
    if (!l) {
      let a;
      if (o && (a = mr[n]))
        return a;
      if (n === "hasOwnProperty")
        return br;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Pe(t) ? t : s
    );
    if ((bt(n) ? Vi.has(n) : yr(n)) || (l || He(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Pe(r)) {
      const a = o && dl(n) ? r : r.value;
      return l && xe(a) ? /* @__PURE__ */ Qs(a) : a;
    }
    return xe(r) ? l ? /* @__PURE__ */ Qs(r) : /* @__PURE__ */ ws(r) : r;
  }
}
class Bi extends Hi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = ce(t) && dl(n);
    if (!this._isShallow) {
      const p = /* @__PURE__ */ rt(i);
      if (!/* @__PURE__ */ Qe(s) && !/* @__PURE__ */ rt(s) && (i = /* @__PURE__ */ ke(i), s = /* @__PURE__ */ ke(s)), !o && /* @__PURE__ */ Pe(i) && !/* @__PURE__ */ Pe(s))
        return p || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : we(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Pe(t) ? t : l
    );
    return t === /* @__PURE__ */ ke(l) && a && (r ? gt(s, i) && Et(t, "set", n, s) : Et(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = we(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && Et(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!bt(n) || !Vi.has(n)) && He(t, "has", n), s;
  }
  ownKeys(t) {
    return He(
      t,
      "iterate",
      ce(t) ? "length" : Qt
    ), Reflect.ownKeys(t);
  }
}
class kr extends Hi {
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
const wr = /* @__PURE__ */ new Bi(), _r = /* @__PURE__ */ new kr(), xr = /* @__PURE__ */ new Bi(!0);
const Zs = (e) => e, zn = (e) => Reflect.getPrototypeOf(e);
function Cr(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ ke(l), o = jt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, p = l[e](...s), f = n ? Zs : t ? Ft : et;
    return !t && He(
      i,
      "iterate",
      a ? Xs : Qt
    ), Oe(
      // inheriting all iterator properties
      Object.create(p),
      {
        // iterator protocol
        next() {
          const { value: g, done: x } = p.next();
          return x ? { value: g, done: x } : {
            value: r ? [f(g[0]), f(g[1])] : f(g),
            done: x
          };
        }
      }
    );
  };
}
function Wn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $r(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ ke(i), r = /* @__PURE__ */ ke(l);
      e || (gt(l, r) && He(o, "get", l), He(o, "get", r));
      const { has: a } = zn(o), p = t ? Zs : e ? Ft : et;
      if (a.call(o, l))
        return p(i.get(l));
      if (a.call(o, r))
        return p(i.get(r));
      i !== o && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && He(/* @__PURE__ */ ke(l), "iterate", Qt), l.size;
    },
    has(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ ke(i), r = /* @__PURE__ */ ke(l);
      return e || (gt(l, r) && He(o, "has", l), He(o, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ ke(r), p = t ? Zs : e ? Ft : et;
      return !e && He(a, "iterate", Qt), r.forEach((f, g) => l.call(i, p(f), p(g), o));
    }
  };
  return Oe(
    n,
    e ? {
      add: Wn("add"),
      set: Wn("set"),
      delete: Wn("delete"),
      clear: Wn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ ke(this), o = zn(i), r = /* @__PURE__ */ ke(l), a = !t && !/* @__PURE__ */ Qe(l) && !/* @__PURE__ */ rt(l) ? r : l;
        return o.has.call(i, a) || gt(l, a) && o.has.call(i, l) || gt(r, a) && o.has.call(i, r) || (i.add(a), Et(i, "add", a, a)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ Qe(i) && !/* @__PURE__ */ rt(i) && (i = /* @__PURE__ */ ke(i));
        const o = /* @__PURE__ */ ke(this), { has: r, get: a } = zn(o);
        let p = r.call(o, l);
        p || (l = /* @__PURE__ */ ke(l), p = r.call(o, l));
        const f = a.call(o, l);
        return o.set(l, i), p ? gt(i, f) && Et(o, "set", l, i) : Et(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ ke(this), { has: o, get: r } = zn(i);
        let a = o.call(i, l);
        a || (l = /* @__PURE__ */ ke(l), a = o.call(i, l)), r && r.call(i, l);
        const p = i.delete(l);
        return a && Et(i, "delete", l, void 0), p;
      },
      clear() {
        const l = /* @__PURE__ */ ke(this), i = l.size !== 0, o = l.clear();
        return i && Et(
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
    n[l] = Cr(l, e, t);
  }), n;
}
function ml(e, t) {
  const n = $r(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    we(n, l) && l in s ? n : s,
    l,
    i
  );
}
const Sr = {
  get: /* @__PURE__ */ ml(!1, !1)
}, Mr = {
  get: /* @__PURE__ */ ml(!1, !0)
}, Tr = {
  get: /* @__PURE__ */ ml(!0, !1)
};
const qi = /* @__PURE__ */ new WeakMap(), zi = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap();
function Ar(e) {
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
function ws(e) {
  return /* @__PURE__ */ rt(e) ? e : yl(
    e,
    !1,
    wr,
    Sr,
    qi
  );
}
// @__NO_SIDE_EFFECTS__
function Ui(e) {
  return yl(
    e,
    !1,
    xr,
    Mr,
    zi
  );
}
// @__NO_SIDE_EFFECTS__
function Qs(e) {
  return yl(
    e,
    !0,
    _r,
    Tr,
    Wi
  );
}
function yl(e, t, n, s, l) {
  if (!xe(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const o = Ar(er(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return l.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function At(e) {
  return /* @__PURE__ */ rt(e) ? /* @__PURE__ */ At(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function bl(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ke(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ke(t) : e;
}
function Lr(e) {
  return !we(e, "__v_skip") && Object.isExtensible(e) && Ci(e, "__v_skip", !0), e;
}
const et = (e) => xe(e) ? /* @__PURE__ */ ws(e) : e, Ft = (e) => xe(e) ? /* @__PURE__ */ Qs(e) : e;
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  return Ki(e, !1);
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  return Ki(e, !0);
}
function Ki(e, t) {
  return /* @__PURE__ */ Pe(e) ? e : new Pr(e, t);
}
class Pr {
  constructor(t, n) {
    this.dep = new gl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ke(t), this._value = n ? t : et(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Qe(t) || /* @__PURE__ */ rt(t);
    t = s ? t : /* @__PURE__ */ ke(t), gt(t, n) && (this._rawValue = t, this._value = s ? t : et(t), this.dep.trigger());
  }
}
function Q(e) {
  return /* @__PURE__ */ Pe(e) ? e.value : e;
}
const Or = {
  get: (e, t, n) => t === "__v_raw" ? e : Q(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Pe(l) && !/* @__PURE__ */ Pe(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gi(e) {
  return /* @__PURE__ */ At(e) ? e : new Proxy(e, Or);
}
class Ir {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new gl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Pn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Me !== this)
      return Oi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ji(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Rr(e, t, n = !1) {
  let s, l;
  return ve(e) ? s = e : (s = e.get, l = e.set), new Ir(s, l, n);
}
const Un = {}, ns = /* @__PURE__ */ new WeakMap();
let Ut;
function jr(e, t = !1, n = Ut) {
  if (n) {
    let s = ns.get(n);
    s || ns.set(n, s = []), s.push(e);
  }
}
function Dr(e, t, n = $e) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: a, onStop: p } = n, f = (z) => l ? z : /* @__PURE__ */ Qe(z) || l === !1 || l === 0 ? ft(z, 1) : ft(z);
  let g, x, D, O, j = !1, b = !1;
  if (/* @__PURE__ */ Pe(e) ? (x = () => e.value, j = /* @__PURE__ */ Qe(e)) : /* @__PURE__ */ At(e) ? (x = () => f(e), j = !0) : ce(e) ? (b = !0, j = e.some((z) => /* @__PURE__ */ At(z) || /* @__PURE__ */ Qe(z)), x = () => e.map((z) => {
    if (/* @__PURE__ */ Pe(z))
      return z.value;
    if (/* @__PURE__ */ At(z))
      return f(z);
    if (ve(z))
      return a ? a(z, 2) : z();
  })) : ve(e) ? t ? x = a ? () => a(e, 2) : e : x = () => {
    if (D) {
      kt();
      try {
        D();
      } finally {
        wt();
      }
    }
    const z = Ut;
    Ut = g;
    try {
      return a ? a(e, 3, [O]) : e(O);
    } finally {
      Ut = z;
    }
  } : x = mt, t && l) {
    const z = x, J = l === !0 ? 1 / 0 : l;
    x = () => ft(z(), b ? J + 1 : J);
  }
  const F = Ai(), T = () => {
    g.stop(), F && F.active && cl(F.effects, g);
  };
  let B = !1;
  if (i && t) {
    const z = t;
    t = (...J) => {
      B = !0;
      try {
        return z(...J);
      } finally {
        T();
      }
    };
  }
  let q = b ? new Array(e.length).fill(Un) : Un;
  const re = (z) => {
    if (!(B || !(g.flags & 1) || !g.dirty && !z))
      if (t) {
        const J = g.run();
        if (z || l || j || (b ? J.some((N, S) => gt(N, q[S])) : gt(J, q))) {
          const N = Ut;
          kt();
          try {
            D && D(), Ut = g;
            const S = [
              J,
              // pass undefined as the old value when it's changed for the first time
              q === Un ? void 0 : b && q[0] === Un ? [] : q,
              O
            ];
            q = J, a ? a(t, 3, S) : (
              // @ts-expect-error
              t(...S)
            );
          } finally {
            Ut = N, wt();
          }
        }
      } else
        g.run();
  };
  return r && r(re), g = new Li(x), g.scheduler = o ? () => o(re, !1) : re, O = (z) => jr(z, !1, g), D = g.onStop = () => {
    const z = ns.get(g);
    if (z) {
      if (a)
        a(z, 4);
      else
        for (const J of z) J();
      ns.delete(g);
    }
  }, p && (g.onStop = () => {
    D(), p();
  }), t ? s ? re(!0) : q = g.run() : o ? o(re.bind(null, !0), !0) : g.run(), T.pause = g.pause.bind(g), T.resume = g.resume.bind(g), T.stop = T, T;
}
function ft(e, t = 1 / 0, n) {
  if (t <= 0 || !xe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Pe(e))
    ft(e.value, t, n);
  else if (ce(e))
    if (/* @__PURE__ */ At(e) && !/* @__PURE__ */ rt(e) && !/* @__PURE__ */ Qe(e)) {
      const s = /* @__PURE__ */ ke(e);
      He(s, "iterate", an);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        ft(/* @__PURE__ */ Pe(i) ? i : et(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        ft(e[s], t, n);
  else if (rn(e) || jt(e))
    e.forEach((s) => {
      ft(s, t, n);
    });
  else if (xi(e)) {
    for (const l in e)
      ft(e[l], t, n);
    const s = /* @__PURE__ */ ke(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && ft(e[l], t, n);
  }
  return e;
}
function Bn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    _s(l, t, n);
  }
}
function nt(e, t, n, s) {
  if (ve(e)) {
    const l = Bn(e, t, n, s);
    return l && wi(l) && l.catch((i) => {
      _s(i, t, n, void 0, !0);
    }), l;
  }
  if (ce(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(nt(e[i], t, n, s));
    return l;
  }
}
function _s(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || $e;
  if (t) {
    let a = t.parent;
    const p = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const g = a.ec;
      if (g && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || a.scope.active)) {
        for (let x = 0; x < g.length; x++)
          if (g[x](e, p, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      kt(), Bn(o, null, 10, [
        e,
        p,
        f
      ]), wt();
      return;
    }
  }
  Fr(e, n, i, s, r);
}
function Fr(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Ke = [];
let it = -1;
const pt = [];
let Rt = null, ln = 0;
const Yi = /* @__PURE__ */ Promise.resolve();
let ss = null;
function Dt(e) {
  const t = ss || Yi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Nr(e) {
  let t = it + 1, n = Ke.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = Ke[s], i = On(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function xs(e) {
  if (!(e.flags & 1)) {
    const t = On(e), n = Ke[Ke.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= On(n) ? Ke.push(e) : Ke.splice(Nr(t), 0, e), e.flags |= 1, Ji();
  }
}
function Ji() {
  ss || (ss = Yi.then(Qi));
}
function Vr(e) {
  if (!ce(e))
    Rt && e.id === -1 ? Rt.splice(ln + 1, 0, e) : e.flags & 1 || (pt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      pt.push(e[t]);
  Ji();
}
function Xi(e, t, n, s = it + 1) {
  for (; s < Ke.length; s++) {
    const l = Ke[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Ke.splice(s, 1), s = e ? s - 1 : it, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Zi(e, t, n = 0) {
  if (pt.length) {
    let s = pt, l = 0;
    if (t) {
      s = [];
      for (let o = 0; o < pt.length; o++) {
        const r = pt[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? pt[l++] = r : s.push(r);
      }
    }
    const i = [...new Set(s)].sort((o, r) => On(o) - On(r));
    if (pt.length = l, Rt) {
      for (let o = 0; o < i.length; o++)
        Rt.push(i[o]);
      return;
    }
    for (Rt = i, ln = 0; ln < Rt.length; ln++) {
      const o = Rt[ln];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Rt = null, ln = 0;
  }
}
let js = !1;
function Hr(e, t) {
  if (js) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(pt);
  e(), js = !0;
  try {
    Xi(void 0, t), Zi(void 0, n, t);
  } finally {
    js = !1;
  }
}
const On = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Qi(e) {
  try {
    for (it = 0; it < Ke.length; it++) {
      const t = Ke[it];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Bn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; it < Ke.length; it++) {
      const t = Ke[it];
      t && (t.flags &= -2);
    }
    it = -1, Ke.length = 0, Zi(), ss = null, (Ke.length || pt.length) && Qi();
  }
}
let Xe = null, eo = null;
function ls(e) {
  const t = Xe;
  return Xe = e, eo = e && e.type.__scopeId || null, t;
}
function un(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && as(-1);
    const i = ls(t), o = tn.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let a = tn.length; a > o; a--) Po();
      ls(i), s._d && as(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function $t(e, t) {
  if (Xe === null)
    return e;
  const n = As(Xe), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], a = i[2], p = i[3] === void 0 ? $e : i[3];
    o && (ve(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ft(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: p
    }));
  }
  return e;
}
function Bt(e, t, n, s) {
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
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Oe({}, a, { oldValue: void 0 }));
    let p = a.dir[s];
    p && (kt(), nt(p, n, 8, [
      e.el,
      a,
      l,
      t
    ]), wt());
  }
}
function Br(e, t) {
  if (ze) {
    let n = ze.provides;
    const s = ze.parent && ze.parent.provides;
    s === n && (n = ze.provides = Object.create(s)), n[e] = t;
  }
}
function es(e, t, n = !1) {
  const s = jo();
  if (s || on) {
    let l = on ? on._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && ve(t) ? t.call(s && s.proxy) : t;
  }
}
const qr = /* @__PURE__ */ Symbol.for("v-scx"), zr = () => es(qr);
function yt(e, t, n) {
  return to(e, t, n);
}
function to(e, t, n = $e) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Oe({}, n), a = t && s || !t && i !== "post";
  let p;
  if (Nn) {
    if (i === "sync") {
      const O = zr();
      p = O.__watcherHandles || (O.__watcherHandles = []);
    } else if (!a) {
      const O = () => {
      };
      return O.stop = mt, O.resume = mt, O.pause = mt, O;
    }
  }
  let f = ze, g;
  if (f && Ai() !== f.scope)
    if (f.scope.active) {
      const O = f.scope.run(() => new Ei());
      O.run(
        () => pr(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, g && (g.i = null);
            })
          )
        )
      ), r.onStop = () => O.stop();
    } else
      f = null;
  r.call = (O, j, b) => nt(O, f, j, b);
  let x = !1;
  i === "post" ? r.scheduler = (O) => {
    O.i = f, qe(O, f && f.suspense);
  } : i !== "sync" && (x = !0, r.scheduler = (O, j) => {
    j ? O() : xs(O);
  }), r.augmentJob = (O) => {
    g = O, t && (O.flags |= 4), x && (O.flags |= 2, f && (O.id = f.uid, O.i = f));
  };
  const D = Dr(e, t, r);
  return Nn && (p ? p.push(D) : a && D()), D;
}
function Wr(e, t, n) {
  const s = this.proxy, l = Ae(e) ? e.includes(".") ? no(s, e) : () => s[e] : e.bind(s, s);
  let i;
  ve(t) ? i = t : (i = t.handler, n = t);
  const o = qn(this), r = to(l, i.bind(s), n);
  return o(), r;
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
const It = /* @__PURE__ */ new WeakMap(), so = /* @__PURE__ */ Symbol("_vte"), Cs = (e) => e.__isTeleport, Gt = (e) => e && (e.disabled || e.disabled === ""), Ur = (e) => e && (e.defer || e.defer === ""), Il = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Rl = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, el = (e, t) => {
  const n = e && e.to;
  return Ae(n) ? t ? t(n) : null : n;
}, Kr = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, s, l, i, o, r, a, p) {
    const {
      mc: f,
      pc: g,
      pbc: x,
      o: { insert: D, querySelector: O, createText: j, createComment: b, parentNode: F }
    } = p, T = Gt(t.props);
    let { dynamicChildren: B } = t;
    const q = (J, N, S) => {
      J.shapeFlag & 16 && f(
        J.children,
        N,
        S,
        l,
        i,
        o,
        r,
        a
      );
    }, re = (J = t) => {
      const N = Gt(J.props), S = J.target = el(J.props, O), W = tl(S, J, j, D);
      S && (o !== "svg" && Il(S) ? o = "svg" : o !== "mathml" && Rl(S) && (o = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(S), N || (q(J, S, W), bn(J, !1)));
    }, z = (J) => {
      const N = () => {
        if (It.get(J) === N) {
          if (It.delete(J), Gt(J.props)) {
            const S = F(J.el) || n;
            q(J, S, J.anchor), bn(J, !0);
          }
          re(J);
        }
      };
      It.set(J, N), qe(N, i);
    };
    if (e == null) {
      const J = t.el = j(""), N = t.anchor = j("");
      if (D(J, n, s), D(N, n, s), Ur(t.props) || i && i.pendingBranch) {
        z(t);
        return;
      }
      T && (q(t, n, N), bn(t, !0)), re();
    } else {
      t.el = e.el;
      const J = t.anchor = e.anchor, N = It.get(e);
      if (N) {
        N.flags |= 8, It.delete(e), z(t);
        return;
      }
      t.targetStart = e.targetStart;
      const S = t.target = e.target, W = t.targetAnchor = e.targetAnchor, I = Gt(e.props), $ = I ? n : S, ie = I ? J : W;
      if (o === "svg" || Il(S) ? o = "svg" : (o === "mathml" || Rl(S)) && (o = "mathml"), B ? (x(
        e.dynamicChildren,
        B,
        $,
        l,
        i,
        o,
        r
      ), _l(e, t, !0)) : a || g(
        e,
        t,
        $,
        ie,
        l,
        i,
        o,
        r,
        !1
      ), T)
        I ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Kn(
          t,
          n,
          J,
          p,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ue = el(t.props, O);
        ue && (t.target = ue, Kn(
          t,
          ue,
          null,
          p,
          0
        ));
      } else I && Kn(
        t,
        S,
        W,
        p,
        1
      );
      bn(t, T);
    }
  },
  remove(e, t, n, { um: s, o: { remove: l } }, i) {
    const {
      shapeFlag: o,
      children: r,
      anchor: a,
      targetStart: p,
      targetAnchor: f,
      target: g,
      props: x
    } = e, D = Gt(x), O = i || !D, j = It.get(e);
    if (j && (j.flags |= 8, It.delete(e)), g && (l(p), l(f)), i && l(a), !j && (D || g) && o & 16)
      for (let b = 0; b < r.length; b++) {
        const F = r[b];
        s(
          F,
          t,
          n,
          O,
          !!F.dynamicChildren
        );
      }
  },
  move: Kn,
  hydrate: Gr
};
function Kn(e, t, n, { o: { insert: s }, m: l }, i = 2) {
  i === 0 && (e.targetStart && s(e.targetStart, t, n), s(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: o, anchor: r, shapeFlag: a, children: p, props: f } = e, g = i === 2;
  if (g && s(o, t, n), !It.has(e) && (!g || Gt(f)) && a & 16)
    for (let x = 0; x < p.length; x++)
      l(
        p[x],
        t,
        n,
        2
      );
  g && s(r, t, n);
}
function Gr(e, t, n, s, l, i, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: p, createText: f }
}, g) {
  function x(b, F) {
    let T = F;
    for (; T; ) {
      if (T && T.nodeType === 8) {
        if (T.data === "teleport start anchor")
          t.targetStart = T;
        else if (T.data === "teleport anchor") {
          t.targetAnchor = T, b._lpa = t.targetAnchor && o(t.targetAnchor);
          break;
        }
      }
      T = o(T);
    }
  }
  function D(b, F) {
    F.anchor = g(
      o(b),
      F,
      r(b),
      n,
      s,
      l,
      i
    );
  }
  const O = t.target = el(
    t.props,
    a
  ), j = Gt(t.props);
  if (O) {
    const b = O._lpa || O.firstChild;
    if (t.shapeFlag & 16)
      if (j)
        x(O, b), D(e, t), t.targetAnchor || tl(
          O,
          t,
          f,
          p,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          r(e) === O ? e : null
        );
      else {
        t.anchor = o(e), x(O, b);
        const F = !!t.targetAnchor;
        F || tl(O, t, f, p), g(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          F ? b && o(b) : null,
          t,
          O,
          n,
          s,
          l,
          i,
          t.targetAnchor
        );
      }
    bn(t, j);
  } else j && t.shapeFlag & 16 && (D(e, t), t.targetStart = e, t.targetAnchor = o(e));
  return t.anchor && o(t.anchor);
}
const Yr = Kr;
function bn(e, t) {
  const n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function tl(e, t, n, s, l = null) {
  const i = t.targetStart = n(""), o = t.targetAnchor = n("");
  return i[so] = o, e && (s(i, e, l), s(o, e, l)), o;
}
const Je = /* @__PURE__ */ Symbol("_leaveCb"), vn = /* @__PURE__ */ Symbol("_enterCb");
function Jr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ss(() => {
    e.isMounted = !0;
  }), Ms(() => {
    e.isUnmounting = !0;
  }), e;
}
const tt = [Function, Array], lo = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: tt,
  onEnter: tt,
  onAfterEnter: tt,
  onEnterCancelled: tt,
  // leave
  onBeforeLeave: tt,
  onLeave: tt,
  onAfterLeave: tt,
  onLeaveCancelled: tt,
  // appear
  onBeforeAppear: tt,
  onAppear: tt,
  onAfterAppear: tt,
  onAppearCancelled: tt
}, Xr = {
  name: "BaseTransition",
  props: lo,
  setup(e, { slots: t }) {
    const n = jo(), s = Jr();
    return () => {
      const l = t.default && ro(t.default(), !0), i = l && l.length ? io(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? se() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ ke(e), { mode: r } = o;
      if (s.isLeaving)
        return Ds(i);
      const a = is(i);
      if (!a)
        return Ds(i);
      const p = nl(
        a,
        o,
        s,
        n
      );
      a.type !== We && en(a, p);
      let f = n.subTree && is(n.subTree);
      if (f && f.type !== We && !Yt(f, a) && In(n.subTree)) {
        let g = nl(
          f,
          o,
          s,
          n
        );
        if (en(f, g), r === "out-in" && a.type !== We)
          return s.isLeaving = !0, g.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const x = () => {
                  n.job.flags & 8 || n.update();
                };
                x.i = n, xs(x);
              } else
                n.update();
            delete g.afterLeave, f = void 0;
          }, Ds(i);
        r === "in-out" && a.type !== We ? g.delayLeave = (x, D, O) => {
          const j = oo(
            s,
            f
          );
          j[String(f.key)] = f, x[Je] = () => {
            D(), x[Je] = void 0, delete p.delayedLeave, delete g.delayLeave, f = void 0;
          }, p.delayedLeave = () => {
            O(), delete p.delayedLeave, delete g.delayLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return i;
    };
  }
};
function io(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== We) {
        t = n;
        break;
      }
  }
  return t;
}
const Zr = Xr;
function oo(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function nl(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: p,
    onEnterCancelled: f,
    onBeforeLeave: g,
    onLeave: x,
    onAfterLeave: D,
    onLeaveCancelled: O,
    onBeforeAppear: j,
    onAppear: b,
    onAfterAppear: F,
    onAppearCancelled: T
  } = t, B = String(e.key), q = oo(n, e), re = (N, S) => {
    N && nt(
      N,
      s,
      9,
      S
    );
  }, z = (N, S) => {
    const W = S[1];
    re(N, S), ce(N) ? N.every((I) => I.length <= 1) && W() : N.length <= 1 && W();
  }, J = {
    mode: i,
    persisted: o,
    beforeEnter(N) {
      let S = r;
      if (!n.isMounted)
        if (l)
          S = j || r;
        else
          return;
      N[Je] && N[Je](
        !0
        /* cancelled */
      );
      const W = q[B];
      if (W && Yt(e, W)) {
        let I = W.el[Je];
        if (!I) {
          const $ = In(W);
          I = $ && $.el[Je];
        }
        I && I();
      }
      re(S, [N]);
    },
    enter(N) {
      if (N[Je]) {
        J.delayedLeave && J.delayedLeave();
        return;
      }
      let S = a, W = p, I = f;
      if (!n.isMounted)
        if (l)
          S = b || a, W = F || p, I = T || f;
        else
          return;
      let $ = !1;
      N[vn] = (ue) => {
        $ || ($ = !0, ue ? re(I, [N]) : re(W, [N]), J.delayedLeave && J.delayedLeave(), N[vn] = void 0);
      };
      const ie = N[vn].bind(null, !1);
      S ? z(S, [N, ie]) : ie();
    },
    leave(N, S) {
      const W = String(e.key);
      if (N[vn] && N[vn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return S();
      re(g, [N]);
      let I = !1;
      N[Je] = (ie) => {
        I || (I = !0, S(), ie ? re(O, [N]) : re(D, [N]), N[Je] = void 0, q[W] === e && delete q[W]);
      };
      const $ = N[Je].bind(null, !1);
      q[W] = e, x ? z(x, [N, $]) : $();
    },
    clone(N) {
      const S = nl(N, t, n, s);
      return S.afterLeave = () => {
        J.afterLeave && J.afterLeave();
      }, S.delayLeave = (W, I, $) => {
        J.delayLeave ? J.delayLeave(W, I, $) : $();
      }, S.delayedLeave = () => {
        J.delayedLeave && J.delayedLeave();
      }, S;
    }
  };
  return J;
}
function Ds(e) {
  if ($s(e))
    return e = Nt(e), e.children = null, e;
}
function is(e) {
  if (!$s(e))
    return Cs(e.type) && e.children ? io(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && ve(n.default))
      return n.default();
  }
}
function en(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    en(
      Cs(n.type) && is(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && en(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === fe && ce(e.children)) {
    const n = ko(e.children, !1);
    n && en(n, t);
  }
}
function ro(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === fe ? (o.patchFlag & 128 && l++, s = s.concat(
      ro(o.children, t, r)
    )) : (t || o.type !== We) && s.push(r != null ? Nt(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function In(e) {
  if (e.component)
    return In(e.component.subTree);
  if (e.type === fe) {
    const t = ce(e.children) && ko(e.children, !1);
    return t ? In(t) : void 0;
  }
  if (e.type !== We)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Lt(e, t) {
  return ve(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Oe({ name: e.name }, t, { setup: e })
  ) : e;
}
function ao(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function jl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const os = /* @__PURE__ */ new WeakMap();
function $n(e, t, n, s, l = !1) {
  if (ce(e)) {
    e.forEach(
      (j, b) => $n(
        j,
        t && (ce(t) ? t[b] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (Sn(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && $n(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? As(s.component) : s.el, o = l ? null : i, { i: r, r: a } = e, p = t && t.r, f = r.refs === $e ? r.refs = {} : r.refs, g = r.setupState, x = /* @__PURE__ */ ke(g), D = g === $e ? ki : (j) => jl(f, j) ? !1 : we(x, j), O = (j, b) => !(b && jl(f, b));
  if (p != null && p !== a) {
    if (Dl(t), Ae(p))
      f[p] = null, D(p) && (g[p] = null);
    else if (/* @__PURE__ */ Pe(p)) {
      const j = t;
      O(p, j.k) && (p.value = null), j.k && (f[j.k] = null);
    }
  }
  if (ve(a))
    Bn(a, r, 12, [o, f]);
  else {
    const j = Ae(a), b = /* @__PURE__ */ Pe(a);
    if (j || b) {
      const F = () => {
        if (e.f) {
          const T = j ? D(a) ? g[a] : f[a] : O() || !e.k ? a.value : f[e.k];
          if (l)
            ce(T) && cl(T, i);
          else if (ce(T))
            T.includes(i) || T.push(i);
          else if (j)
            f[a] = [i], D(a) && (g[a] = f[a]);
          else {
            const B = [i];
            O(a, e.k) && (a.value = B), e.k && (f[e.k] = B);
          }
        } else j ? (f[a] = o, D(a) && (g[a] = o)) : b && (O(a, e.k) && (a.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const T = () => {
          F(), os.delete(e);
        };
        T.id = -1, os.set(e, T), qe(T, n);
      } else
        Dl(e), F();
    }
  }
}
function Dl(e) {
  const t = os.get(e);
  t && (t.flags |= 8, os.delete(e));
}
bs().requestIdleCallback;
bs().cancelIdleCallback;
const Sn = (e) => !!e.type.__asyncLoader, $s = (e) => e.type.__isKeepAlive;
function Qr(e, t) {
  uo(e, "a", t);
}
function ea(e, t) {
  uo(e, "da", t);
}
function uo(e, t, n = ze) {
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
      $s(l.parent.vnode) && ta(s, t, n, l), l = l.parent;
  }
}
function ta(e, t, n, s) {
  const l = Rn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = Rn(
    "um",
    () => cl(s[t], l),
    n
  );
  i.flags = 16;
}
function Rn(e, t, n = ze, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      kt();
      const r = qn(n), a = nt(t, n, e, o);
      return r(), wt(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Pt = (e) => (t, n = ze) => {
  (!Nn || e === "sp") && Rn(e, (...s) => t(...s), n);
}, na = Pt("bm"), Ss = Pt("m"), sa = Pt(
  "bu"
), co = Pt("u"), Ms = Pt(
  "bum"
), fo = Pt("um"), la = Pt(
  "sp"
), ia = Pt("rtg"), oa = Pt("rtc");
function ra(e, t = ze) {
  Rn("ec", e, t);
}
const po = "components";
function aa(e, t) {
  return vo(po, e, !0, t) || e;
}
const ho = /* @__PURE__ */ Symbol.for("v-ndc");
function ua(e) {
  return Ae(e) ? vo(po, e, !1) || e : e || ho;
}
function vo(e, t, n = !0, s = !1) {
  const l = Xe || ze;
  if (l) {
    const i = l.type;
    {
      const r = Ga(
        i,
        !1
      );
      if (r && (r === t || r === Ge(t) || r === ys(Ge(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Fl(l[e] || i[e], t) || // global registration
      Fl(l.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Fl(e, t) {
  return e && (e[t] || e[Ge(t)] || e[ys(Ge(t))]);
}
function Re(e, t, n, s) {
  let l;
  const i = n, o = ce(e);
  if (o || Ae(e)) {
    const r = o && /* @__PURE__ */ At(e);
    let a = !1, p = !1;
    r && (a = !/* @__PURE__ */ Qe(e), p = /* @__PURE__ */ rt(e), e = ks(e)), l = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      l[f] = t(
        a ? p ? Ft(et(e[f])) : et(e[f]) : e[f],
        f,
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
      for (let a = 0, p = r.length; a < p; a++) {
        const f = r[a];
        l[a] = t(e[f], f, a, i);
      }
    }
  else
    l = [];
  return l;
}
const sl = (e) => e ? Do(e) ? As(e) : sl(e.parent) : null, Mn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Oe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => sl(e.parent),
    $root: (e) => sl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => mo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      xs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Wr.bind(e)
  })
), Fs = (e, t) => e !== $e && !e.__isScriptSetup && we(e, t), ca = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: o, type: r, appContext: a } = e;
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
        if (Fs(s, t))
          return o[t] = 1, s[t];
        if (l !== $e && we(l, t))
          return o[t] = 2, l[t];
        if (we(i, t))
          return o[t] = 3, i[t];
        if (n !== $e && we(n, t))
          return o[t] = 4, n[t];
        ll && (o[t] = 0);
      }
    }
    const p = Mn[t];
    let f, g;
    if (p)
      return t === "$attrs" && He(e.attrs, "get", ""), p(e);
    if (
      // css module (injected by vue-loader)
      (f = r.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== $e && we(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, we(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Fs(l, t) ? (l[t] = n, !0) : s !== $e && we(s, t) ? (s[t] = n, !0) : we(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== $e && r[0] !== "$" && we(e, r) || Fs(t, r) || we(i, r) || we(s, r) || we(Mn, r) || we(l.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : we(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Nl(e) {
  return ce(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let ll = !0;
function da(e) {
  const t = mo(e), n = e.proxy, s = e.ctx;
  ll = !1, t.beforeCreate && Vl(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: a,
    inject: p,
    // lifecycle
    created: f,
    beforeMount: g,
    mounted: x,
    beforeUpdate: D,
    updated: O,
    activated: j,
    deactivated: b,
    beforeDestroy: F,
    beforeUnmount: T,
    destroyed: B,
    unmounted: q,
    render: re,
    renderTracked: z,
    renderTriggered: J,
    errorCaptured: N,
    serverPrefetch: S,
    // public API
    expose: W,
    inheritAttrs: I,
    // assets
    components: $,
    directives: ie,
    filters: ue
  } = t;
  if (p && fa(p, s, null), o)
    for (const G in o) {
      const P = o[G];
      ve(P) && (s[G] = P.bind(n));
    }
  if (l) {
    const G = l.call(n, n);
    xe(G) && (e.data = /* @__PURE__ */ ws(G));
  }
  if (ll = !0, i)
    for (const G in i) {
      const P = i[G], M = ve(P) ? P.bind(n, n) : ve(P.get) ? P.get.bind(n, n) : mt, H = !ve(P) && ve(P.set) ? P.set.bind(n) : mt, ne = be({
        get: M,
        set: H
      });
      Object.defineProperty(s, G, {
        enumerable: !0,
        configurable: !0,
        get: () => ne.value,
        set: (ae) => ne.value = ae
      });
    }
  if (r)
    for (const G in r)
      go(r[G], s, n, G);
  if (a) {
    const G = ve(a) ? a.call(n) : a;
    Reflect.ownKeys(G).forEach((P) => {
      Br(P, G[P]);
    });
  }
  f && Vl(f, e, "c");
  function Y(G, P) {
    ce(P) ? P.forEach((M) => G(M.bind(n))) : P && G(P.bind(n));
  }
  if (Y(na, g), Y(Ss, x), Y(sa, D), Y(co, O), Y(Qr, j), Y(ea, b), Y(ra, N), Y(oa, z), Y(ia, J), Y(Ms, T), Y(fo, q), Y(la, S), ce(W))
    if (W.length) {
      const G = e.exposed || (e.exposed = {});
      W.forEach((P) => {
        Object.defineProperty(G, P, {
          get: () => n[P],
          set: (M) => n[P] = M,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  re && e.render === mt && (e.render = re), I != null && (e.inheritAttrs = I), $ && (e.components = $), ie && (e.directives = ie), S && ao(e);
}
function fa(e, t, n = mt) {
  ce(e) && (e = il(e));
  for (const s in e) {
    const l = e[s];
    let i;
    xe(l) ? "default" in l ? i = es(
      l.from || s,
      l.default,
      !0
    ) : i = es(l.from || s) : i = es(l), /* @__PURE__ */ Pe(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Vl(e, t, n) {
  nt(
    ce(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function go(e, t, n, s) {
  let l = s.includes(".") ? no(n, s) : () => n[s];
  if (Ae(e)) {
    const i = t[e];
    ve(i) && yt(l, i);
  } else if (ve(e))
    yt(l, e.bind(n));
  else if (xe(e))
    if (ce(e))
      e.forEach((i) => go(i, t, n, s));
    else {
      const i = ve(e.handler) ? e.handler.bind(n) : t[e.handler];
      ve(i) && yt(l, i, e);
    }
}
function mo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (p) => rs(a, p, o, !0)
  ), rs(a, t, o)), xe(t) && i.set(t, a), a;
}
function rs(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && rs(e, i, n, !0), l && l.forEach(
    (o) => rs(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = pa[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const pa = {
  data: Hl,
  props: Bl,
  emits: Bl,
  // objects
  methods: kn,
  computed: kn,
  // lifecycle
  beforeCreate: Ue,
  created: Ue,
  beforeMount: Ue,
  mounted: Ue,
  beforeUpdate: Ue,
  updated: Ue,
  beforeDestroy: Ue,
  beforeUnmount: Ue,
  destroyed: Ue,
  unmounted: Ue,
  activated: Ue,
  deactivated: Ue,
  errorCaptured: Ue,
  serverPrefetch: Ue,
  // assets
  components: kn,
  directives: kn,
  // watch
  watch: va,
  // provide / inject
  provide: Hl,
  inject: ha
};
function Hl(e, t) {
  return t ? e ? function() {
    return Oe(
      ve(e) ? e.call(this, this) : e,
      ve(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ha(e, t) {
  return kn(il(e), il(t));
}
function il(e) {
  if (ce(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ue(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function kn(e, t) {
  return e ? Oe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Bl(e, t) {
  return e ? ce(e) && ce(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Oe(
    /* @__PURE__ */ Object.create(null),
    Nl(e),
    Nl(t ?? {})
  ) : t;
}
function va(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Oe(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Ue(e[s], t[s]);
  return n;
}
function yo() {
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
let ga = 0;
function ma(e, t) {
  return function(s, l = null) {
    ve(s) || (s = Oe({}, s)), l != null && !xe(l) && (l = null);
    const i = yo(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const p = i.app = {
      _uid: ga++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Ja,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return o.has(f) || (f && ve(f.install) ? (o.add(f), f.install(p, ...g)) : ve(f) && (o.add(f), f(p, ...g))), p;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), p;
      },
      component(f, g) {
        return g ? (i.components[f] = g, p) : i.components[f];
      },
      directive(f, g) {
        return g ? (i.directives[f] = g, p) : i.directives[f];
      },
      mount(f, g, x) {
        if (!a) {
          const D = p._ceVNode || X(s, l);
          return D.appContext = i, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(D, f, x), a = !0, p._container = f, f.__vue_app__ = p, As(D.component);
        }
      },
      onUnmount(f) {
        r.push(f);
      },
      unmount() {
        a && (nt(
          r,
          p._instance,
          16
        ), e(null, p._container), delete p._container.__vue_app__);
      },
      provide(f, g) {
        return i.provides[f] = g, p;
      },
      runWithContext(f) {
        const g = on;
        on = p;
        try {
          return f();
        } finally {
          on = g;
        }
      }
    };
    return p;
  };
}
let on = null;
const ya = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ge(t)}Modifiers`] || e[`${Ht(t)}Modifiers`];
function ba(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || $e;
  let l = n;
  const i = t.startsWith("update:"), o = i && ya(s, t.slice(7));
  o && (o.trim && (l = n.map((f) => Ae(f) ? f.trim() : f)), o.number && (l = l.map(fl)));
  let r, a = s[r = Ls(t)] || // also try camelCase event handler (#2249)
  s[r = Ls(Ge(t))];
  !a && i && (a = s[r = Ls(Ht(t))]), a && nt(
    a,
    e,
    6,
    l
  );
  const p = s[r + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, nt(
      p,
      e,
      6,
      l
    );
  }
}
const ka = /* @__PURE__ */ new WeakMap();
function bo(e, t, n = !1) {
  const s = n ? ka : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!ve(e)) {
    const a = (p) => {
      const f = bo(p, t, !0);
      f && (r = !0, Oe(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (xe(e) && s.set(e, null), null) : (ce(i) ? i.forEach((a) => o[a] = null) : Oe(o, i), xe(e) && s.set(e, o), o);
}
function Ts(e, t) {
  return !e || !vs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), we(e, t[0].toLowerCase() + t.slice(1)) || we(e, Ht(t)) || we(e, t));
}
function ql(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: a,
    render: p,
    renderCache: f,
    props: g,
    data: x,
    setupState: D,
    ctx: O,
    inheritAttrs: j
  } = e, b = ls(e);
  let F, T;
  try {
    if (n.shapeFlag & 4) {
      const q = l || s, re = q;
      F = ht(
        p.call(
          re,
          q,
          f,
          g,
          D,
          x,
          O
        )
      ), T = r;
    } else {
      const q = t;
      F = ht(
        q.length > 1 ? q(
          g,
          { attrs: r, slots: o, emit: a }
        ) : q(
          g,
          null
        )
      ), T = t.props ? r : wa(r);
    }
  } catch (q) {
    tn.length = 0, _s(q, e, 1), F = X(We);
  }
  let B = F;
  if (T && j !== !1) {
    const q = Object.keys(T), { shapeFlag: re } = B;
    q.length && re & 7 && (i && q.some(gs) && (T = _a(
      T,
      i
    )), B = Nt(B, T, !1, !0));
  }
  if (n.dirs && (B = Nt(B, null, !1, !0), B.dirs = B.dirs ? B.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const q = Cs(B.type) && is(B) || B;
    en(q, n.transition);
  }
  return F = B, ls(b), F;
}
function ko(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (Dn(l)) {
      if (l.type !== We || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const wa = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || vs(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, _a = (e, t) => {
  const n = {};
  for (const s in e)
    (!gs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function xa(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: a } = t, p = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? zl(s, o, p) : !!o;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const x = f[g];
        if (wo(o, s, x) && !Ts(p, x))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? zl(s, o, p) : !0 : !!o;
  return !1;
}
function zl(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!we(e, i) || wo(t, e, i) && !Ts(n, i))
      return !0;
  }
  return !1;
}
function wo(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && xe(s) && xe(l) ? !pn(s, l) : s !== l;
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
const _o = {}, xo = () => Object.create(_o), Co = (e) => Object.getPrototypeOf(e) === _o;
function $a(e, t, n, s = !1) {
  const l = {}, i = xo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), $o(e, t, l, i);
  for (const o in e.propsOptions[0])
    o in l || (l[o] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ Ui(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function Sa(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ ke(l), [a] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let x = f[g];
        if (Ts(e.emitsOptions, x))
          continue;
        const D = t[x];
        if (a)
          if (we(i, x))
            D !== i[x] && (i[x] = D, p = !0);
          else {
            const O = Ge(x);
            l[O] = ol(
              a,
              r,
              O,
              D,
              e,
              !1
            );
          }
        else
          D !== i[x] && (i[x] = D, p = !0);
      }
    }
  } else {
    $o(e, t, l, i) && (p = !0);
    let f;
    for (const g in r)
      (!t || // for camelCase
      !we(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ht(g)) === g || !we(t, f))) && (a ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[f] !== void 0) && (l[g] = ol(
        a,
        r,
        g,
        void 0,
        e,
        !0
      )) : delete l[g]);
    if (i !== r)
      for (const g in i)
        (!t || !we(t, g)) && (delete i[g], p = !0);
  }
  p && Et(e.attrs, "set", "");
}
function $o(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (_n(a))
        continue;
      const p = t[a];
      let f;
      l && we(l, f = Ge(a)) ? !i || !i.includes(f) ? n[f] = p : (r || (r = {}))[f] = p : Ts(e.emitsOptions, a) || (!(a in s) || p !== s[a]) && (s[a] = p, o = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ ke(n), p = r || $e;
    for (let f = 0; f < i.length; f++) {
      const g = i[f];
      n[g] = ol(
        l,
        a,
        g,
        p[g],
        e,
        !we(p, g)
      );
    }
  }
  return o;
}
function ol(e, t, n, s, l, i) {
  const o = e[n];
  if (o != null) {
    const r = we(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && ve(a)) {
        const { propsDefaults: p } = l;
        if (n in p)
          s = p[n];
        else {
          const f = qn(l);
          s = p[n] = a.call(
            null,
            t
          ), f();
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
    ] && (s === "" || s === Ht(n)) && (s = !0));
  }
  return s;
}
const Ma = /* @__PURE__ */ new WeakMap();
function So(e, t, n = !1) {
  const s = n ? Ma : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!ve(e)) {
    const f = (g) => {
      a = !0;
      const [x, D] = So(g, t, !0);
      Oe(o, x), D && r.push(...D);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !a)
    return xe(e) && s.set(e, Xt), Xt;
  if (ce(i))
    for (let f = 0; f < i.length; f++) {
      const g = Ge(i[f]);
      Wl(g) && (o[g] = $e);
    }
  else if (i)
    for (const f in i) {
      const g = Ge(f);
      if (Wl(g)) {
        const x = i[f], D = o[g] = ce(x) || ve(x) ? { type: x } : Oe({}, x), O = D.type;
        let j = !1, b = !0;
        if (ce(O))
          for (let F = 0; F < O.length; ++F) {
            const T = O[F], B = ve(T) && T.name;
            if (B === "Boolean") {
              j = !0;
              break;
            } else B === "String" && (b = !1);
          }
        else
          j = ve(O) && O.name === "Boolean";
        D[
          0
          /* shouldCast */
        ] = j, D[
          1
          /* shouldCastTrue */
        ] = b, (j || we(D, "default")) && r.push(g);
      }
    }
  const p = [o, r];
  return xe(e) && s.set(e, p), p;
}
function Wl(e) {
  return e[0] !== "$" && !_n(e);
}
const kl = (e) => e === "_" || e === "_ctx" || e === "$stable", wl = (e) => ce(e) ? e.map(ht) : [ht(e)], Ta = (e, t, n) => {
  if (t._n)
    return t;
  const s = un((...l) => wl(t(...l)), n);
  return s._c = !1, s;
}, Mo = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (kl(l)) continue;
    const i = e[l];
    if (ve(i))
      t[l] = Ta(l, i, s);
    else if (i != null) {
      const o = wl(i);
      t[l] = () => o;
    }
  }
}, To = (e, t) => {
  const n = wl(t);
  e.slots.default = () => n;
}, Eo = (e, t, n) => {
  for (const s in t)
    (n || !kl(s)) && (e[s] = t[s]);
}, Ea = (e, t, n) => {
  const s = e.slots = xo();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (Eo(s, t, n), n && Ci(s, "_", l, !0)) : Mo(t, s);
  } else t && To(e, t);
}, Aa = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = $e;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : Eo(l, t, n) : (i = !t.$stable, Mo(t, l)), o = t;
  } else t && (To(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !kl(r) && o[r] == null && delete l[r];
}, qe = ja;
function La(e) {
  return Pa(e);
}
function Pa(e, t) {
  const n = bs();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: a,
    setText: p,
    setElementText: f,
    parentNode: g,
    nextSibling: x,
    setScopeId: D = mt,
    insertStaticContent: O
  } = e, j = (v, y, L, U = null, h = null, k = null, R = void 0, A = null, w = !!y.dynamicChildren) => {
    if (v === y)
      return;
    v && !Yt(v, y) && (U = E(v), ae(v, h, k, !0), v = null), y.patchFlag === -2 && (w = !1, y.dynamicChildren = null), y.dynamicChildren && v && v.dynamicChildren && v.dynamicChildren.hasOnce && (y.dynamicChildren === Xt && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: c, ref: m, shapeFlag: d } = y;
    switch (c) {
      case Es:
        b(v, y, L, U);
        break;
      case We:
        F(v, y, L, U);
        break;
      case En:
        v == null && T(y, L, U, R);
        break;
      case fe:
        $(
          v,
          y,
          L,
          U,
          h,
          k,
          R,
          A,
          w
        );
        break;
      default:
        d & 1 ? re(
          v,
          y,
          L,
          U,
          h,
          k,
          R,
          A,
          w
        ) : d & 6 ? ie(
          v,
          y,
          L,
          U,
          h,
          k,
          R,
          A,
          w
        ) : (d & 64 || d & 128) && c.process(
          v,
          y,
          L,
          U,
          h,
          k,
          R,
          A,
          w,
          oe
        );
    }
    m != null && h ? $n(m, v && v.ref, k, y || v, !y) : m == null && v && v.ref != null && $n(v.ref, null, k, v, !0);
  }, b = (v, y, L, U) => {
    if (v == null)
      s(
        y.el = r(y.children),
        L,
        U
      );
    else {
      const h = y.el = v.el;
      y.children !== v.children && p(h, y.children);
    }
  }, F = (v, y, L, U) => {
    v == null ? s(
      y.el = a(y.children || ""),
      L,
      U
    ) : y.el = v.el;
  }, T = (v, y, L, U) => {
    [v.el, v.anchor] = O(
      v.children,
      y,
      L,
      U,
      v.el,
      v.anchor
    );
  }, B = ({ el: v, anchor: y }, L, U) => {
    let h;
    for (; v && v !== y; )
      h = x(v), s(v, L, U), v = h;
    s(y, L, U);
  }, q = ({ el: v, anchor: y }) => {
    let L;
    for (; v && v !== y; )
      L = x(v), l(v), v = L;
    l(y);
  }, re = (v, y, L, U, h, k, R, A, w) => {
    if (y.type === "svg" ? R = "svg" : y.type === "math" && (R = "mathml"), v == null)
      z(
        y,
        L,
        U,
        h,
        k,
        R,
        A,
        w
      );
    else {
      const c = v.el && v.el._isVueCE ? v.el : null;
      try {
        c && c._beginPatch(), S(
          v,
          y,
          h,
          k,
          R,
          A,
          w
        );
      } finally {
        c && c._endPatch();
      }
    }
  }, z = (v, y, L, U, h, k, R, A) => {
    let w, c;
    const { props: m, shapeFlag: d, transition: V, dirs: ee } = v;
    if (w = v.el = o(
      v.type,
      k,
      m && m.is,
      m
    ), d & 8 ? f(w, v.children) : d & 16 && N(
      v.children,
      w,
      null,
      U,
      h,
      Ns(v, k),
      R,
      A
    ), ee && Bt(v, null, U, "created"), J(w, v, v.scopeId, R, U), m) {
      for (const me in m)
        me !== "value" && !_n(me) && i(w, me, null, m[me], k, U);
      "value" in m && i(w, "value", null, m.value, k), (c = m.onVnodeBeforeMount) && ct(c, U, v);
    }
    ee && Bt(v, null, U, "beforeMount");
    const pe = Oa(h, V);
    pe ? V.beforeEnter(w) : V && !V.persisted && (w[Ra] = !0), s(w, y, L), ((c = m && m.onVnodeMounted) || pe || ee) && qe(() => {
      c && ct(c, U, v), pe && V.enter(w), ee && Bt(v, null, U, "mounted");
    }, h);
  }, J = (v, y, L, U, h) => {
    if (L && D(v, L), U)
      for (let k = 0; k < U.length; k++)
        D(v, U[k]);
    if (h) {
      let k = h.subTree;
      if (y === k || Lo(k.type) && (k.ssContent === y || k.ssFallback === y)) {
        const R = h.vnode;
        J(
          v,
          R,
          R.scopeId,
          R.slotScopeIds,
          h.parent
        );
      }
    }
  }, N = (v, y, L, U, h, k, R, A, w = 0) => {
    for (let c = w; c < v.length; c++) {
      const m = v[c] = A ? vt(v[c]) : ht(v[c]);
      j(
        null,
        m,
        y,
        L,
        U,
        h,
        k,
        R,
        A
      );
    }
  }, S = (v, y, L, U, h, k, R) => {
    const A = y.el = v.el;
    let { patchFlag: w, dynamicChildren: c, dirs: m } = y;
    w |= v.patchFlag & 16;
    const d = v.props || $e, V = y.props || $e;
    let ee;
    if (L && qt(L, !1), (ee = V.onVnodeBeforeUpdate) && ct(ee, L, y, v), m && Bt(y, v, L, "beforeUpdate"), L && qt(L, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    c && (!v.dynamicChildren || v.dynamicChildren.length !== c.length) && (w = 0, R = !1, c = null), (d.innerHTML && V.innerHTML == null || d.textContent && V.textContent == null) && f(A, ""), c ? W(
      v.dynamicChildren,
      c,
      A,
      L,
      U,
      Ns(y, h),
      k
    ) : R || P(
      v,
      y,
      A,
      null,
      L,
      U,
      Ns(y, h),
      k,
      !1
    ), w > 0) {
      if (w & 16)
        I(A, d, V, L, h);
      else if (w & 2 && d.class !== V.class && i(A, "class", null, V.class, h), w & 4 && i(A, "style", d.style, V.style, h), w & 8) {
        const pe = y.dynamicProps;
        for (let me = 0; me < pe.length; me++) {
          const ye = pe[me], Ee = d[ye], Ve = V[ye];
          (Ve !== Ee || ye === "value") && i(A, ye, Ee, Ve, h, L);
        }
      }
      w & 1 && v.children !== y.children && f(A, y.children);
    } else !R && c == null && I(A, d, V, L, h);
    ((ee = V.onVnodeUpdated) || m) && qe(() => {
      ee && ct(ee, L, y, v), m && Bt(y, v, L, "updated");
    }, U);
  }, W = (v, y, L, U, h, k, R) => {
    for (let A = 0; A < y.length; A++) {
      const w = v[A], c = y[A], m = w.el || Tn(w), d = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        m && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (w.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(w, c) || // - In the case of a component, it could contain anything.
        w.shapeFlag & 198) ? g(m) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      j(
        w,
        c,
        d,
        null,
        U,
        h,
        k,
        R,
        !0
      );
    }
  }, I = (v, y, L, U, h) => {
    if (y !== L) {
      if (y !== $e)
        for (const k in y)
          !_n(k) && !(k in L) && i(
            v,
            k,
            y[k],
            null,
            h,
            U
          );
      for (const k in L) {
        if (_n(k)) continue;
        const R = L[k], A = y[k];
        R !== A && k !== "value" && i(v, k, A, R, h, U);
      }
      "value" in L && i(v, "value", y.value, L.value, h);
    }
  }, $ = (v, y, L, U, h, k, R, A, w) => {
    const c = y.el = v ? v.el : r(""), m = y.anchor = v ? v.anchor : r("");
    let { patchFlag: d, dynamicChildren: V, slotScopeIds: ee } = y;
    ee && (A = A ? A.concat(ee) : ee), v == null ? (s(c, L, U), s(m, L, U), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      L,
      m,
      h,
      k,
      R,
      A,
      w
    )) : d > 0 && d & 64 && V && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    v.dynamicChildren && v.dynamicChildren.length === V.length ? (W(
      v.dynamicChildren,
      V,
      L,
      h,
      k,
      R,
      A
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || h && y === h.subTree) && _l(
      v,
      y,
      !0
      /* shallow */
    )) : P(
      v,
      y,
      L,
      m,
      h,
      k,
      R,
      A,
      w
    );
  }, ie = (v, y, L, U, h, k, R, A, w) => {
    y.slotScopeIds = A, v == null ? y.shapeFlag & 512 ? h.ctx.activate(
      y,
      L,
      U,
      R,
      w
    ) : ue(
      y,
      L,
      U,
      h,
      k,
      R,
      w
    ) : Z(v, y, w);
  }, ue = (v, y, L, U, h, k, R) => {
    const A = v.component = qa(
      v,
      U,
      h
    );
    if ($s(v) && (A.ctx.renderer = oe), za(A, !1, R), A.asyncDep) {
      if (h && h.registerDep(
        A,
        Y,
        R,
        k
      ), !v.el) {
        const w = A.subTree = X(We);
        F(null, w, y, L), v.placeholder = w.el;
      }
    } else
      Y(
        A,
        v,
        y,
        L,
        h,
        k,
        R
      );
  }, Z = (v, y, L) => {
    const U = y.component = v.component;
    if (xa(v, y, L))
      if (U.asyncDep && !U.asyncResolved) {
        y.el = v.el, y.placeholder = v.placeholder, G(U, y, L);
        return;
      } else
        U.next = y, U.update();
    else
      y.el = v.el, y.placeholder = v.placeholder, U.vnode = y;
  }, Y = (v, y, L, U, h, k, R) => {
    const A = () => {
      if (v.isMounted) {
        let { next: d, bu: V, u: ee, parent: pe, vnode: me } = v;
        {
          const at = Ao(v);
          if (at) {
            d && (d.el = me.el, G(v, d, R)), at.asyncDep.then(() => {
              const _t = () => {
                v.job.flags & 8 || (h && h.pendingBranch ? qe(_t, h) : c());
              };
              _t.flags = 48, qe(_t, h);
            });
            return;
          }
        }
        let ye = d, Ee;
        qt(v, !1), d ? (d.el = me.el, G(v, d, R)) : d = me, V && Qn(V), (Ee = d.props && d.props.onVnodeBeforeUpdate) && ct(Ee, pe, d, me), qt(v, !0);
        const Ve = ql(v), st = v.subTree;
        v.subTree = Ve, j(
          st,
          Ve,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            st.el || Tn(st)
          ),
          // anchor may have changed if it's in a fragment
          E(st),
          v,
          h,
          k
        ), d.el = Ve.el, ye === null && Ca(v, Ve.el), ee && qe(ee, h), (Ee = d.props && d.props.onVnodeUpdated) && qe(
          () => ct(Ee, pe, d, me),
          h
        );
      } else {
        let d;
        const { el: V, props: ee } = y, { bm: pe, m: me, parent: ye, root: Ee, type: Ve } = v, st = Sn(y);
        qt(v, !1), pe && Qn(pe), !st && (d = ee && ee.onVnodeBeforeMount) && ct(d, ye, y), qt(v, !0);
        {
          Ee.ce && Ee.ce._hasShadowRoot() && Ee.ce._injectChildStyle(
            Ve,
            v.parent ? v.parent.type : void 0
          );
          const at = v.subTree = ql(v);
          j(
            null,
            at,
            L,
            U,
            v,
            h,
            k
          ), y.el = at.el;
        }
        if (me && qe(me, h), !st && (d = ee && ee.onVnodeMounted)) {
          const at = y;
          qe(
            () => ct(d, ye, at),
            h
          );
        }
        (y.shapeFlag & 256 || ye && Sn(ye.vnode) && ye.vnode.shapeFlag & 256) && v.a && qe(v.a, h), v.isMounted = !0, y = L = U = null;
      }
    };
    v.scope.on();
    const w = v.effect = new Li(A);
    v.scope.off();
    const c = v.update = w.run.bind(w), m = v.job = w.runIfDirty.bind(w);
    m.i = v, m.id = v.uid, w.scheduler = () => xs(m), qt(v, !0), c();
  }, G = (v, y, L) => {
    y.component = v;
    const U = v.vnode.props;
    v.vnode = y, v.next = null, Sa(v, y.props, U, L), Aa(v, y.children, L), kt(), Xi(v), wt();
  }, P = (v, y, L, U, h, k, R, A, w = !1) => {
    const c = v && v.children, m = v ? v.shapeFlag : 0, d = y.children, { patchFlag: V, shapeFlag: ee } = y;
    if (V > 0) {
      if (V & 128) {
        H(
          c,
          d,
          L,
          U,
          h,
          k,
          R,
          A,
          w
        );
        return;
      } else if (V & 256) {
        M(
          c,
          d,
          L,
          U,
          h,
          k,
          R,
          A,
          w
        );
        return;
      }
    }
    ee & 8 ? (m & 16 && le(c, h, k), d !== c && f(L, d)) : m & 16 ? ee & 16 ? H(
      c,
      d,
      L,
      U,
      h,
      k,
      R,
      A,
      w
    ) : le(c, h, k, !0) : (m & 8 && f(L, ""), ee & 16 && N(
      d,
      L,
      U,
      h,
      k,
      R,
      A,
      w
    ));
  }, M = (v, y, L, U, h, k, R, A, w) => {
    v = v || Xt, y = y || Xt;
    const c = v.length, m = y.length, d = Math.min(c, m);
    let V;
    for (V = 0; V < d; V++) {
      const ee = y[V] = w ? vt(y[V]) : ht(y[V]);
      j(
        v[V],
        ee,
        L,
        null,
        h,
        k,
        R,
        A,
        w
      );
    }
    c > m ? le(
      v,
      h,
      k,
      !0,
      !1,
      d
    ) : N(
      y,
      L,
      U,
      h,
      k,
      R,
      A,
      w,
      d
    );
  }, H = (v, y, L, U, h, k, R, A, w) => {
    let c = 0;
    const m = y.length;
    let d = v.length - 1, V = m - 1;
    for (; c <= d && c <= V; ) {
      const ee = v[c], pe = y[c] = w ? vt(y[c]) : ht(y[c]);
      if (Yt(ee, pe))
        j(
          ee,
          pe,
          L,
          null,
          h,
          k,
          R,
          A,
          w
        );
      else
        break;
      c++;
    }
    for (; c <= d && c <= V; ) {
      const ee = v[d], pe = y[V] = w ? vt(y[V]) : ht(y[V]);
      if (Yt(ee, pe))
        j(
          ee,
          pe,
          L,
          null,
          h,
          k,
          R,
          A,
          w
        );
      else
        break;
      d--, V--;
    }
    if (c > d) {
      if (c <= V) {
        const ee = V + 1, pe = ee < m ? y[ee].el : U;
        for (; c <= V; )
          j(
            null,
            y[c] = w ? vt(y[c]) : ht(y[c]),
            L,
            pe,
            h,
            k,
            R,
            A,
            w
          ), c++;
      }
    } else if (c > V)
      for (; c <= d; )
        ae(v[c], h, k, !0), c++;
    else {
      const ee = c, pe = c, me = /* @__PURE__ */ new Map();
      for (c = pe; c <= V; c++) {
        const Ye = y[c] = w ? vt(y[c]) : ht(y[c]);
        Ye.key != null && me.set(Ye.key, c);
      }
      let ye, Ee = 0;
      const Ve = V - pe + 1;
      let st = !1, at = 0;
      const _t = new Array(Ve);
      for (c = 0; c < Ve; c++) _t[c] = 0;
      for (c = ee; c <= d; c++) {
        const Ye = v[c];
        if (Ee >= Ve) {
          ae(Ye, h, k, !0);
          continue;
        }
        let ut;
        if (Ye.key != null)
          ut = me.get(Ye.key);
        else
          for (ye = pe; ye <= V; ye++)
            if (_t[ye - pe] === 0 && Yt(Ye, y[ye])) {
              ut = ye;
              break;
            }
        ut === void 0 ? ae(Ye, h, k, !0) : (_t[ut - pe] = c + 1, ut >= at ? at = ut : st = !0, j(
          Ye,
          y[ut],
          L,
          null,
          h,
          k,
          R,
          A,
          w
        ), Ee++);
      }
      const xl = st ? Ia(_t) : Xt;
      for (ye = xl.length - 1, c = Ve - 1; c >= 0; c--) {
        const Ye = pe + c, ut = y[Ye], Cl = y[Ye + 1], $l = Ye + 1 < m ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Cl.el || Tn(Cl)
        ) : U;
        _t[c] === 0 ? j(
          null,
          ut,
          L,
          $l,
          h,
          k,
          R,
          A,
          w
        ) : st && (ye < 0 || c !== xl[ye] ? ne(ut, L, $l, 2) : ye--);
      }
    }
  }, ne = (v, y, L, U, h = null) => {
    const { el: k, type: R, transition: A, children: w, shapeFlag: c } = v;
    if (c & 6) {
      ne(v.component.subTree, y, L, U);
      return;
    }
    if (c & 128) {
      v.suspense.move(y, L, U);
      return;
    }
    if (c & 64) {
      R.move(v, y, L, oe);
      return;
    }
    if (R === fe) {
      s(k, y, L);
      for (let d = 0; d < w.length; d++)
        ne(w[d], y, L, U);
      s(v.anchor, y, L);
      return;
    }
    if (R === En) {
      B(v, y, L);
      return;
    }
    if (U !== 2 && c & 1 && A)
      if (U === 0)
        A.persisted && !k[Je] ? s(k, y, L) : (A.beforeEnter(k), s(k, y, L), qe(() => A.enter(k), h));
      else {
        const { leave: d, delayLeave: V, afterLeave: ee } = A, pe = () => {
          v.ctx.isUnmounted ? l(k) : s(k, y, L);
        }, me = () => {
          const ye = k._isLeaving || !!k[Je];
          k._isLeaving && k[Je](
            !0
            /* cancelled */
          ), A.persisted && !ye ? pe() : d(k, () => {
            pe(), ee && ee();
          });
        };
        V ? V(k, pe, me) : me();
      }
    else
      s(k, y, L);
  }, ae = (v, y, L, U = !1, h = !1) => {
    const {
      type: k,
      props: R,
      ref: A,
      children: w,
      dynamicChildren: c,
      shapeFlag: m,
      patchFlag: d,
      dirs: V,
      cacheIndex: ee,
      memo: pe
    } = v;
    if ((d === -2 || c && c.hasOnce) && (h = !1), A != null && (kt(), $n(A, null, L, v, !0), wt()), ee != null && (!v.ctx || v.ctx === y) && (y.renderCache[ee] = void 0), m & 256 && y.ctx.deactivate(v))
      return;
    const me = m & 1 && V, ye = !Sn(v);
    let Ee;
    if (ye && (Ee = R && R.onVnodeBeforeUnmount) && ct(Ee, y, v), m & 6)
      Fe(v.component, L, U);
    else {
      if (m & 128) {
        v.suspense.unmount(L, U);
        return;
      }
      me && Bt(v, null, y, "beforeUnmount"), m & 64 ? v.type.remove(
        v,
        y,
        L,
        oe,
        U
      ) : c && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !c.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (k !== fe || d > 0 && d & 64) ? le(
        c,
        y,
        L,
        !1,
        !0
      ) : (k === fe && d & 384 || !h && m & 16) && le(w, y, L), U && _e(v);
    }
    const Ve = pe != null && ee == null;
    (ye && (Ee = R && R.onVnodeUnmounted) || me || Ve) && qe(() => {
      Ee && ct(Ee, y, v), me && Bt(v, null, y, "unmounted"), Ve && (v.el = null);
    }, L);
  }, _e = (v) => {
    const { type: y, el: L, anchor: U, transition: h } = v, k = y === fe;
    if (k && !h) {
      De(L, U);
      return;
    }
    if (y === En) {
      q(v), h && !h.persisted && h.afterLeave && h.afterLeave();
      return;
    }
    const R = k ? In(v) : v, A = () => {
      k ? g(L) && De(L, U) : l(L), h && !h.persisted && h.afterLeave && h.afterLeave();
    };
    if (R && R.shapeFlag & 1 && h && !h.persisted) {
      const { leave: w, delayLeave: c } = h, m = R.el, d = () => w(m, A);
      c ? c(m, A, d) : d();
    } else
      A();
  }, De = (v, y) => {
    let L;
    for (; v !== y; )
      L = x(v), l(v), v = L;
    l(y);
  }, Fe = (v, y, L) => {
    const { bum: U, scope: h, job: k, subTree: R, um: A, m: w, a: c } = v;
    Ul(w), Ul(c), U && Qn(U), h.stop(), k ? (k.flags |= 8, ae(R, v, y, L)) : R && (R.transition = v.vnode.transition, ae(R, v, y, L)), A && qe(A, y);
    const m = () => {
      v.isUnmounted = !0;
    };
    m.flags = 16, qe(m, y);
  }, le = (v, y, L, U = !1, h = !1, k = 0) => {
    for (let R = k; R < v.length; R++)
      ae(v[R], y, L, U, h);
  }, E = (v) => {
    if (v.shapeFlag & 6)
      return E(v.component.subTree);
    if (v.shapeFlag & 128)
      return v.suspense.next();
    const y = x(v.anchor || v.el), L = y && y[so];
    return L ? x(L) : y;
  }, Se = (v, y, L) => {
    const U = v && y._vnode ? void 0 : v && v.component ? v.component.uid : Ba();
    Hr(() => {
      v == null ? y._vnode && ae(y._vnode, null, null, !0) : j(
        y._vnode || null,
        v,
        y,
        null,
        null,
        null,
        L
      ), y._vnode = v;
    }, U);
  }, oe = {
    p: j,
    um: ae,
    m: ne,
    r: _e,
    mt: ue,
    mc: N,
    pc: P,
    pbc: W,
    n: E,
    o: e
  };
  return {
    render: Se,
    hydrate: void 0,
    createApp: ma(Se)
  };
}
function Ns({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function qt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Oa(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function _l(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (ce(s) && ce(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = vt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && _l(o, r)), r.type === Es && (r.patchFlag === -1 && (r = l[i] = vt(r)), r.el = o.el), r.type === En && (r = l[i] = vt(r), r.el = o.el, r.anchor = o.anchor), r.type === We && !r.el && (r.el = o.el);
    }
}
function Ia(e) {
  const t = e.slice(), n = [0];
  let s, l, i, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const p = e[s];
    if (p !== 0) {
      if (l = n[n.length - 1], e[l] < p) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < p ? i = r + 1 : o = r;
      p < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Ao(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ao(t);
}
function Ul(e) {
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
const Lo = (e) => e.__isSuspense, Ra = /* @__PURE__ */ Symbol("_deferredEnter");
function ja(e, t) {
  t && t.pendingBranch ? ce(e) ? t.effects.push(...e) : t.effects.push(e) : Vr(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), Es = /* @__PURE__ */ Symbol.for("v-txt"), We = /* @__PURE__ */ Symbol.for("v-cmt"), En = /* @__PURE__ */ Symbol.for("v-stc"), tn = [];
let Ze = null;
function _(e = !1) {
  tn.push(Ze = e ? null : []);
}
function Po() {
  tn.pop(), Ze = tn[tn.length - 1] || null;
}
let jn = 1;
function as(e, t = !1) {
  jn += e, e < 0 && Ze && t && (Ze.hasOnce = !0);
}
function Oo(e) {
  return e.dynamicChildren = jn > 0 ? Ze || Xt : null, Po(), jn > 0 && Ze && Ze.push(e), e;
}
function C(e, t, n, s, l, i) {
  return Oo(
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
function Ne(e, t, n, s, l) {
  return Oo(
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
function Dn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Io = ({ key: e }) => e ?? null, ts = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ae(e) || /* @__PURE__ */ Pe(e) || ve(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, l = null, i = e === fe ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Io(t),
    ref: t && ts(t),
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
    ctx: Xe
  };
  return r ? (us(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Ae(n) ? 8 : 16), jn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ze && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ze.push(a), a;
}
const X = Da;
function Da(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === ho) && (e = We), Dn(e)) {
    const r = Nt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && us(r, n), jn > 0 && !i && Ze) {
      const a = r.shapeFlag & 6 ? Ze.indexOf(e) : -1;
      a > -1 ? Ze[a] = r : Ze.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (Ya(e) && (e = e.__vccOpts), t) {
    t = Fa(t);
    let { class: r, style: a } = t;
    r && !Ae(r) && (t.class = je(r)), xe(a) && (/* @__PURE__ */ bl(a) && !ce(a) && (a = Oe({}, a)), t.style = Be(a));
  }
  const o = Ae(e) ? 1 : Lo(e) ? 128 : Cs(e) ? 64 : xe(e) ? 4 : ve(e) ? 2 : 0;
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
function Fa(e) {
  return e ? /* @__PURE__ */ bl(e) ? Oe({}, e) : Co(e) ? Oe({}, e[No] || e) : e : null;
}
function Nt(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: a } = e, p = t ? Va(l || {}, t) : l, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && Io(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? ce(i) ? i.concat(ts(t)) : [i, ts(t)] : ts(t)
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
    ssContent: e.ssContent && Nt(e.ssContent),
    ssFallback: e.ssFallback && Nt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && en(
    f,
    a.clone(f)
  ), f;
}
function he(e = " ", t = 0) {
  return X(Es, null, e, t);
}
function Na(e, t) {
  const n = X(En, null, e);
  return n.staticCount = t, n;
}
function se(e = "", t = !1) {
  return t ? (_(), Ne(We, null, e)) : X(We, null, e);
}
function ht(e) {
  return e == null || typeof e == "boolean" ? X(We) : ce(e) ? X(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Dn(e) ? vt(e) : X(Es, null, String(e));
}
function vt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Nt(e);
}
function us(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ce(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), us(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !Co(t) ? t._ctx = Xe : l === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (ve(t)) {
    if (s & 65) {
      us(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Xe }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [he(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Va(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = je([t.class, s.class]));
      else if (l === "style")
        t.style = Be([t.style, s.style]);
      else if (vs(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(ce(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !gs(l) && (t[l] = o);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function ct(e, t, n, s = null) {
  nt(e, t, 7, [
    n,
    s
  ]);
}
const Ha = /* @__PURE__ */ yo();
let Ro = 0;
function Ba() {
  return Ro;
}
function qa(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Ha, i = {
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
    scope: new Ei(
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
    propsOptions: So(s, l),
    emitsOptions: bo(s, l),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ba.bind(null, i), e.ce && e.ce(i), i;
}
let ze = null;
const jo = () => ze || Xe;
let cs, Fn;
{
  const e = bs(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((o) => o(i)) : l[0](i);
    };
  };
  cs = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ze = n
  ), Fn = t(
    "__VUE_SSR_SETTERS__",
    (n) => Nn = n
  );
}
const qn = (e) => {
  const t = ze;
  return cs(e), e.scope.on(), () => {
    e.scope.off(), cs(t);
  };
}, Kl = () => {
  ze && ze.scope.off(), cs(null);
};
function Do(e) {
  return e.vnode.shapeFlag & 4;
}
let Nn = !1;
function za(e, t = !1, n = !1) {
  t && Fn(t);
  const { props: s, children: l } = e.vnode, i = Do(e);
  $a(e, s, i, t), Ea(e, l, n || t);
  const o = i ? Wa(e, t) : void 0;
  return t && Fn(!1), o;
}
function Wa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ca);
  const { setup: s } = n;
  if (s) {
    kt();
    const l = e.setupContext = s.length > 1 ? Ka(e) : null, i = qn(e), o = Bn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = wi(o);
    if (wt(), i(), (r || e.sp) && !Sn(e) && ao(e), r) {
      if (o.then(Kl, Kl), t)
        return o.then((a) => {
          Fn(!0);
          try {
            Gl(e, a, t);
          } finally {
            Fn(!1);
          }
        }).catch((a) => {
          _s(a, e, 0, void 0, !0), e.ssrRender = (p, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      Gl(e, o);
  } else
    Fo(e);
}
function Gl(e, t, n) {
  ve(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : xe(t) && (e.setupState = Gi(t)), Fo(e);
}
function Fo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || mt);
  {
    const l = qn(e);
    kt();
    try {
      da(e);
    } finally {
      wt(), l();
    }
  }
}
const No = /* @__PURE__ */ Symbol(), Ua = {
  get(e, t) {
    return He(e, "get", ""), t === No ? e : e[t];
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
function As(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gi(Lr(e.exposed)), {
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
function Ga(e, t = !0) {
  return ve(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ya(e) {
  return ve(e) && "__vccOpts" in e;
}
const be = (e, t) => /* @__PURE__ */ Rr(e, t, Nn);
function ds(e, t, n) {
  try {
    as(-1);
    const s = arguments.length;
    return s === 2 ? xe(t) && !ce(t) ? Dn(t) ? X(e, null, [t]) : X(e, t) : X(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Dn(n) && (n = [n]), X(e, t, n));
  } finally {
    as(1);
  }
}
const Ja = "3.5.48";
let rl;
const Yl = typeof window < "u" && window.trustedTypes;
if (Yl)
  try {
    rl = /* @__PURE__ */ Yl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Vo = rl ? (e) => rl.createHTML(e) : (e) => e, Xa = "http://www.w3.org/2000/svg", Za = "http://www.w3.org/1998/Math/MathML", St = typeof document < "u" ? document : null, Jl = St && /* @__PURE__ */ St.createElement("template"), Qa = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? St.createElementNS(Xa, e) : t === "mathml" ? St.createElementNS(Za, e) : n ? St.createElement(e, { is: n }) : St.createElement(e);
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
      Jl.innerHTML = Vo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Jl.content;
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
}, Ot = "transition", gn = "animation", Vn = /* @__PURE__ */ Symbol("_vtc"), Ho = {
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
}, eu = /* @__PURE__ */ Oe(
  {},
  lo,
  Ho
), tu = (e) => (e.displayName = "Transition", e.props = eu, e), Hn = /* @__PURE__ */ tu(
  (e, { slots: t }) => ds(Zr, nu(e), t)
), zt = (e, t = []) => {
  ce(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Xl = (e) => e ? ce(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function nu(e) {
  const t = {};
  for (const $ in e)
    $ in Ho || (t[$] = e[$]);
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
    appearActiveClass: p = o,
    appearToClass: f = r,
    leaveFromClass: g = `${n}-leave-from`,
    leaveActiveClass: x = `${n}-leave-active`,
    leaveToClass: D = `${n}-leave-to`
  } = e, O = su(l), j = O && O[0], b = O && O[1], {
    onBeforeEnter: F,
    onEnter: T,
    onEnterCancelled: B,
    onLeave: q,
    onLeaveCancelled: re,
    onBeforeAppear: z = F,
    onAppear: J = T,
    onAppearCancelled: N = B
  } = t, S = ($, ie, ue, Z) => {
    $._enterResolve = void 0, $._enterCancelled = Z, Wt($, ie ? f : r), Wt($, ie ? p : o), ue && ue();
  }, W = ($, ie) => {
    $._leaveResolve = void 0, $._isLeaving = !1, Wt($, g), Wt($, D), Wt($, x), ie && ie();
  }, I = ($) => (ie, ue) => {
    const Z = $ ? J : T, Y = () => {
      ie._enterResolve === Y && S(ie, $, ue);
    };
    ie._enterResolve = Y, zt(Z, [ie, Y]), Zl(() => {
      Wt(ie, $ ? a : i), ie._enterResolve === Y && (Ct(ie, $ ? f : r), Xl(Z) || Ql(ie, s, j, Y));
    });
  };
  return Oe(t, {
    onBeforeEnter($) {
      zt(F, [$]), Ct($, i), Ct($, o);
    },
    onBeforeAppear($) {
      zt(z, [$]), Ct($, a), Ct($, p);
    },
    onEnter: I(!1),
    onAppear: I(!0),
    onLeave($, ie) {
      $._isLeaving = !0;
      const ue = () => {
        $._leaveResolve === ue && W($, ie);
      };
      $._leaveResolve = ue, Ct($, g), $._enterCancelled ? (Ct($, x), ni($)) : (ni($), Ct($, x)), Zl(() => {
        $._leaveResolve === ue && (Wt($, g), Ct($, D), Xl(q) || Ql($, s, b, ue));
      }), zt(q, [$, ue]);
    },
    onEnterCancelled($) {
      S($, !1, void 0, !0), zt(B, [$]);
    },
    onAppearCancelled($) {
      S($, !0, void 0, !0), zt(N, [$]);
    },
    onLeaveCancelled($) {
      W($), zt(re, [$]);
    }
  });
}
function su(e) {
  if (e == null)
    return null;
  if (xe(e))
    return [Vs(e.enter), Vs(e.leave)];
  {
    const t = Vs(e);
    return [t, t];
  }
}
function Vs(e) {
  return lr(e);
}
function Ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Vn] || (e[Vn] = /* @__PURE__ */ new Set())).add(t);
}
function Wt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Vn];
  n && (n.delete(t), n.size || (e[Vn] = void 0));
}
function Zl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let lu = 0;
function Ql(e, t, n, s) {
  const l = e._endId = ++lu, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: a } = iu(e, t);
  if (!o)
    return s();
  const p = o + "end";
  let f = 0;
  const g = () => {
    e.removeEventListener(p, x), i();
  }, x = (D) => {
    D.target === e && ++f >= a && g();
  };
  setTimeout(() => {
    f < a && g();
  }, r + 1), e.addEventListener(p, x);
}
function iu(e, t) {
  const n = window.getComputedStyle(e), s = (O) => (n[O] || "").split(", "), l = s(`${Ot}Delay`), i = s(`${Ot}Duration`), o = ei(l, i), r = s(`${gn}Delay`), a = s(`${gn}Duration`), p = ei(r, a);
  let f = null, g = 0, x = 0;
  t === Ot ? o > 0 && (f = Ot, g = o, x = i.length) : t === gn ? p > 0 && (f = gn, g = p, x = a.length) : (g = Math.max(o, p), f = g > 0 ? o > p ? Ot : gn : null, x = f ? f === Ot ? i.length : a.length : 0);
  const D = f === Ot && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ot}Property`).toString()
  );
  return {
    type: f,
    timeout: g,
    propCount: x,
    hasTransform: D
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
function ou(e, t, n) {
  const s = e[Vn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const fs = /* @__PURE__ */ Symbol("_vod"), Bo = /* @__PURE__ */ Symbol("_vsh"), ru = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[fs] = au(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : mn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), mn(e, !0), s.enter(e)) : s.leave(e, () => {
      mn(e, !1);
    }) : mn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    mn(e, t);
  }
};
function mn(e, t) {
  e.style.display = t ? e[fs] : "none", e[Bo] = !t;
}
let Gn;
function au(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (qo(Gn || (Gn = document.createElement("div")), null, s), n = Gn.style.display, Gn.style.cssText = ""), n === "none" ? "" : n;
}
const uu = /* @__PURE__ */ Symbol(""), cu = /(?:^|;)\s*display\s*:/;
function qo(e, t, n) {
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
      r != null ? fu(
        e,
        o,
        !Ae(t) && t ? t[o] : void 0,
        r
      ) || wn(s, o, r) : wn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[uu];
      o && (n += ";" + o), s.cssText = n, i = cu.test(n);
    }
  } else t && e.removeAttribute("style");
  fs in e && ((!l || t !== n) && (e[fs] = i ? s.display : ""), e[Bo] && (s.display = "none"));
}
const Yn = /\s*!important$/;
function wn(e, t, n) {
  if (ce(n))
    n.forEach((s) => wn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Yn.test(n) ? e.setProperty(t, n.replace(Yn, ""), "important") : e.setProperty(t, n);
  else {
    const s = du(e, t);
    Yn.test(n) ? e.setProperty(
      Ht(s),
      n.replace(Yn, ""),
      "important"
    ) : e[s] = n;
  }
}
const si = ["Webkit", "Moz", "ms"], Hs = {};
function du(e, t) {
  const n = Hs[t];
  if (n)
    return n;
  let s = Ge(t);
  if (s !== "filter" && s in e)
    return Hs[t] = s;
  s = ys(s);
  for (let l = 0; l < si.length; l++) {
    const i = si[l] + s;
    if (i in e)
      return Hs[t] = i;
  }
  return t;
}
function fu(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ae(s) && n === s;
}
const li = "http://www.w3.org/1999/xlink";
function ii(e, t, n, s, l, i = cr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(li, t.slice(6, t.length)) : e.setAttributeNS(li, t, n) : n == null || i && !$i(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : bt(n) ? String(n) : n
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
function Jt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function pu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ri = /* @__PURE__ */ Symbol("_vei");
function hu(e, t, n, s, l = null) {
  const i = e[ri] || (e[ri] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = mu(t);
    if (s) {
      const p = i[t] = ku(
        s,
        l
      );
      Jt(e, r, p, a);
    } else o && (pu(e, r, o, a), i[t] = void 0);
  }
}
const vu = /(Once|Passive|Capture)$/, gu = /^on:?(?:Once|Passive|Capture)$/;
function mu(e) {
  let t, n;
  for (; (n = e.match(vu)) && !gu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ht(e.slice(2)), t];
}
let Bs = 0;
const yu = /* @__PURE__ */ Promise.resolve(), bu = () => Bs || (yu.then(() => Bs = 0), Bs = Date.now());
function ku(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (ce(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const p = o[a];
        p && nt(
          p,
          t,
          5,
          r
        );
      }
    } else
      nt(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = bu(), n;
}
const ai = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, wu = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? ou(e, s, o) : t === "style" ? qo(e, n, s) : vs(t) ? gs(t) || hu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : _u(e, t, s, o)) ? (oi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ii(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (xu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ae(s))) ? oi(e, Ge(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ii(e, t, s, o));
};
function _u(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ai(t) && ve(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return ai(t) && Ae(n) ? !1 : t in e;
}
function xu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Ge(t);
  return Array.isArray(n) ? n.some((l) => Ge(l) === s) : Object.keys(n).some((l) => Ge(l) === s);
}
const ps = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ce(t) ? (n) => Qn(t, n) : t;
};
function Cu(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Zt = /* @__PURE__ */ Symbol("_assign"), Jn = /* @__PURE__ */ Symbol("_initialValue");
function qs(e, t, n) {
  return t && (e = e.trim()), n && (e = fl(e)), e;
}
const Kt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Jn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Jn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Zt] = ps(l);
    const i = s || l.props && l.props.type === "number";
    Jt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Zt](qs(e.value, n, i));
    }), (n || i) && Jt(e, "change", () => {
      e.value = qs(e.value, n, i);
    }), t || (Jt(e, "compositionstart", Cu), Jt(e, "compositionend", ui), Jt(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Jn];
    delete e[Jn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Zt](qs(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[Zt] = ps(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? fl(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const p = e.getRootNode();
    (p instanceof Document || p instanceof ShadowRoot) && p.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a);
  }
}, $u = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Zt] = ps(n), Jt(e, "change", () => {
      const s = e._modelValue, l = Su(e), i = e.checked, o = e[Zt];
      if (ce(s)) {
        const r = Si(s, l), a = r !== -1;
        if (i && !a)
          o(s.concat(l));
        else if (!i && a) {
          const p = [...s];
          p.splice(r, 1), o(p);
        }
      } else if (rn(s)) {
        const r = new Set(s);
        i ? r.add(l) : r.delete(l), o(r);
      } else
        o(zo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ci,
  beforeUpdate(e, t, n) {
    e[Zt] = ps(n), ci(e, t, n);
  }
};
function ci(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (ce(t))
    l = Si(t, s.props.value) > -1;
  else if (rn(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = pn(t, zo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
function Su(e) {
  return "_value" in e ? e._value : e.value;
}
function zo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Mu = ["ctrl", "shift", "alt", "meta"], Tu = {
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
  exact: (e, t) => Mu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Te = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = Tu[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Eu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Tt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = Ht(o.key);
    if (t.some(
      (a) => a === r || Eu[a] === r
    ))
      return e(o);
  });
}, Au = /* @__PURE__ */ Oe({ patchProp: wu }, Qa);
let di;
function Lu() {
  return di || (di = La(Au));
}
const Pu = ((...e) => {
  const t = Lu().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Iu(s);
    if (!l) return;
    const i = t._component;
    !ve(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, Ou(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function Ou(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Iu(e) {
  return Ae(e) ? document.querySelector(e) : e;
}
const fi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ru = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), ju = (e) => {
  const t = Ru(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Du = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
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
const Fu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: a }) => ds(
  "svg",
  {
    ...Xn,
    width: e || Xn.width,
    height: e || Xn.height,
    stroke: s || Xn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Du(
      "lucide",
      ...i ? [`lucide-${fi(ju(i))}-icon`, `lucide-${fi(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((p) => ds(...p)), ...a.default ? [a.default()] : []]
);
const ge = (e, t) => (n, { slots: s }) => ds(
  Fu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Nu = ge("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const zs = ge("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const hs = ge("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Vu = ge("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const An = ge("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Hu = ge("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const cn = ge("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Bu = ge("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
const dn = ge("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Wo = ge("expand", [
  ["path", { d: "m15 15 6 6", key: "1s409w" }],
  ["path", { d: "m15 9 6-6", key: "ko1vev" }],
  ["path", { d: "M21 16v5h-5", key: "1ck2sf" }],
  ["path", { d: "M21 8V3h-5", key: "1qoq8a" }],
  ["path", { d: "M3 16v5h5", key: "1t08am" }],
  ["path", { d: "m3 21 6-6", key: "wwnumi" }],
  ["path", { d: "M3 8V3h5", key: "1ln10m" }],
  ["path", { d: "M9 9 3 3", key: "v551iv" }]
]);
const qu = ge("eye-off", [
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
const zu = ge("file-box", [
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
const Uo = ge("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Wu = ge("folder-search", [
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
const Uu = ge("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Ku = ge("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Gu = ge("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Yu = ge("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Ju = ge("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Xu = ge("layers", [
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
const al = ge("library-big", [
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
const pi = ge("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Ko = ge("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Zu = ge("move", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
  ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
  ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
]);
const Qu = ge("panels-top-left", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M9 21V9", key: "1oto5p" }]
]);
const Go = ge("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const ec = ge("pin-off", [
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
const Ws = ge("pin", [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      key: "1nkz8b"
    }
  ]
]);
const Ln = ge("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const tc = ge("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const nc = ge("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const sc = ge("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const lc = ge("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const ic = ge("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const oc = ge("sliders-horizontal", [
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
const rc = ge("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const ac = ge("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const uc = ge("trash-2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const cc = ge("volume-2", [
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
const dc = ge("volume-x", [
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
const Vt = ge("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const fc = ge("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const pc = ge("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
function hc(e, t) {
  let n, s, l = 0, i = 500, o = !1;
  const r = /* @__PURE__ */ new Map();
  function a() {
    if (o = !0, n) return;
    clearTimeout(s);
    const f = new WebSocket("ws://" + location.host + "/api/assistant/ws");
    n = f, f.onmessage = (g) => {
      const x = JSON.parse(g.data);
      if (x.type === "session" || x.type === "job") {
        i = 500, e(x);
        return;
      }
      const D = r.get(x.seq);
      D && (clearTimeout(D.timer), r.delete(x.seq), x.error ? D.reject(Error(x.error)) : D.resolve(x.result));
    }, f.onclose = () => {
      if (f === n) {
        n = null;
        for (const g of r.values())
          clearTimeout(g.timer), g.reject(Error("连接中断，正在恢复任务状态"));
        r.clear(), o && (t(), s = setTimeout(a, i), i = Math.min(i * 2, 1e4));
      }
    };
  }
  function p(f, g) {
    return n?.readyState !== WebSocket.OPEN ? null : new Promise((x, D) => {
      const O = ++l, j = setTimeout(() => {
        r.delete(O), D(Error("请求超时，请核对任务状态")), n?.close();
      }, 3e4);
      r.set(O, { resolve: x, reject: D, timer: j }), n.send(JSON.stringify({ seq: O, action: f, body: g }));
    });
  }
  return {
    connect: a,
    send: p,
    online: () => n?.readyState === WebSocket.OPEN,
    close() {
      o = !1, clearTimeout(s), n?.close();
    }
  };
}
const vc = { class: "row prefsHead" }, gc = { key: 0 }, mc = ["onKeydown"], yc = { class: "row" }, bc = ["disabled"], kc = /* @__PURE__ */ Lt({
  __name: "AgentEntry",
  setup(e) {
    const t = /* @__PURE__ */ te(), n = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(""), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te([]), o = hc((p) => {
      p.type === "session" ? (l.value = p.session_id, i.value = p.jobs) : i.value = [...i.value.filter((f) => f.id !== p.job.id), p.job].slice(-12);
    }, () => {
      l.value = "";
    });
    async function r() {
      t.value?.showModal(), s.value = "", (await fetch("/api/assistant/status").then((f) => f.json()).catch(() => null))?.runtime?.available && t.value?.open && o.connect();
    }
    async function a() {
      if (n.value.trim())
        try {
          l.value && o.online() ? (await o.send("run", { message: n.value, session_id: l.value }), n.value = "") : (await navigator.clipboard.writeText(n.value), s.value = "已复制，请粘贴到已接入 GameVault 的外部助手。");
        } catch (p) {
          s.value = String(p);
        }
    }
    return fo(() => o.close()), (p, f) => (_(), C(fe, null, [
      u("button", {
        id: "assistant",
        title: "助手",
        "aria-label": "助手",
        onClick: r
      }, [
        X(Q(ac)),
        f[3] || (f[3] = u("span", null, "助手", -1))
      ]),
      (_(), Ne(Yr, { to: "body" }, [
        u("dialog", {
          class: "prefs liteChat",
          ref_key: "panel",
          ref: t,
          onClose: f[2] || (f[2] = (g) => {
            Q(o).close(), l.value = "";
          })
        }, [
          u("div", vc, [
            f[4] || (f[4] = u("h2", null, "收藏助手", -1)),
            u("button", {
              "aria-label": "关闭助手",
              onClick: f[0] || (f[0] = (g) => t.value?.close())
            }, [
              X(Q(Vt))
            ])
          ]),
          l.value ? se("", !0) : (_(), C("p", gc, "轻量版使用外部助手。在设置里复制 MCP 配置接入，或使用 AI 版直接对话。")),
          (_(!0), C(fe, null, Re(i.value, (g) => (_(), C("div", {
            key: g.id
          }, [
            (_(!0), C(fe, null, Re(g.messages.filter((x) => x.role !== "tool"), (x) => (_(), C("p", null, K(x.content), 1))), 256)),
            u("small", null, K(g.error || g.status), 1)
          ]))), 128)),
          $t(u("textarea", {
            "onUpdate:modelValue": f[1] || (f[1] = (g) => n.value = g),
            rows: "5",
            placeholder: "想查找或整理什么？",
            onKeydown: Tt(Te(a, ["ctrl", "prevent"]), ["enter"])
          }, null, 40, mc), [
            [Kt, n.value]
          ]),
          u("div", yc, [
            u("button", {
              class: "accent",
              disabled: !n.value.trim(),
              onClick: a
            }, K(l.value ? "发送" : "复制问题"), 9, bc),
            u("small", null, K(s.value), 1)
          ])
        ], 544)
      ]))
    ], 64));
  }
}), wc = { class: "firm" }, _c = ["src"], xc = { class: "monogram" }, Cc = ["src"], $c = { class: "row" }, Sc = {
  key: 0,
  class: "tag firmKind"
}, Mc = { key: 0 }, Tc = { key: 1 }, Ec = { class: "tools" }, Ac = ["href"], Lc = ["href"], Pc = { class: "row" }, Oc = { class: "row" }, Ic = ["src"], Rc = ["value"], jc = ["value"], Dc = { class: "row" }, Fc = { role: "alert" }, Nc = ["disabled"], Vc = /* @__PURE__ */ Lt({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ te(), s = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = be(() => o[t.firm.type || ""] || ""), p = be(() => Object.entries(t.firm.links || {}).filter(([, j]) => /^https?:\/\//i.test(j))), f = be(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = be(() => t.firm.aliases?.filter((j) => j !== t.title).join("  ·  "));
    function x() {
      const j = n.value.querySelector("form");
      j.reset(), j.elements.namedItem("desc").value = t.firm.desc || "", j.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = f.value, l.value = "", n.value.showModal();
    }
    async function D(j) {
      const b = j.target.files?.[0];
      if (!b) return;
      if (b.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const F = new FileReader();
      F.onload = () => {
        i.value = String(F.result), l.value = "";
      }, F.readAsDataURL(b);
    }
    async function O(j) {
      const b = new FormData(j.target), F = { desc: b.get("desc"), homepage: b.get("homepage") };
      i.value !== f.value && (F.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: T, revision: B } = t.firm, q = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: T, expected: B, patch: F }) });
        if (!q.ok) throw Error((await q.json()).error);
        n.value?.close(), s.value = !1, window.dispatchEvent(new Event("vault-changed"));
      } catch (T) {
        l.value = String(T), s.value = !1;
      }
    }
    return (j, b) => (_(), C(fe, null, [
      u("section", wc, [
        e.background ? (_(), C("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, _c)) : se("", !0),
        u("div", xc, [
          f.value ? (_(), C("img", {
            key: 0,
            src: f.value,
            alt: ""
          }, null, 8, Cc)) : (_(), C(fe, { key: 1 }, [
            he(K(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        u("div", null, [
          u("div", $c, [
            u("span", null, [
              b[2] || (b[2] = u("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (_(), C("span", Sc, K(a.value), 1)) : se("", !0)
            ]),
            e.firm.revision ? (_(), C("button", {
              key: 0,
              class: "editFirm",
              onClick: x
            }, [
              X(Q(Go), { size: 14 }),
              b[3] || (b[3] = he(" 编辑资料", -1))
            ])) : se("", !0)
          ]),
          g.value ? (_(), C("small", Mc, K(g.value), 1)) : se("", !0),
          e.firm.desc ? (_(), C("p", Tc, K(e.firm.desc), 1)) : se("", !0),
          u("div", Ec, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (_(), C("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              b[4] || (b[4] = he("官网 ", -1)),
              X(Q(hs), { size: 14 })
            ], 8, Ac)) : se("", !0),
            (_(!0), C(fe, null, Re(p.value.filter(([, F]) => F !== e.firm.homepage), ([F, T]) => (_(), C("a", {
              key: F,
              href: T,
              target: "_blank",
              rel: "noreferrer"
            }, [
              he(K(r[F] || F) + " ", 1),
              X(Q(hs), { size: 14 })
            ], 8, Lc))), 128))
          ])
        ])
      ]),
      u("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        u("form", {
          onSubmit: Te(O, ["prevent"])
        }, [
          u("div", Pc, [
            u("h2", null, K(e.title), 1),
            u("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: b[0] || (b[0] = (F) => n.value?.close())
            }, [
              X(Q(Vt))
            ])
          ]),
          u("div", Oc, [
            i.value ? (_(), C("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, Ic)) : se("", !0),
            u("label", null, [
              b[5] || (b[5] = he("厂商标志", -1)),
              u("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: D
              }, null, 32)
            ]),
            i.value ? (_(), C("button", {
              key: 1,
              type: "button",
              onClick: b[1] || (b[1] = (F) => i.value = "")
            }, "移除")) : se("", !0)
          ]),
          u("label", null, [
            b[6] || (b[6] = he("厂商简介", -1)),
            u("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, Rc)
          ]),
          u("label", null, [
            b[7] || (b[7] = he("官网", -1)),
            u("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, jc)
          ]),
          u("div", Dc, [
            u("output", Fc, K(l.value), 1),
            u("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, Nc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), Hc = { class: "roomTop" }, Bc = { class: "roomCounter" }, qc = { class: "roomActions" }, zc = { class: "boardScroll" }, Wc = ["aria-label", "onPointerdown", "onClick", "onKeydown"], Uc = { class: "exhibitFrame" }, Kc = ["src"], Gc = { key: 1 }, Yc = { class: "exhibitLabel" }, Jc = {
  key: 0,
  class: "moveHint"
}, Xc = {
  key: 0,
  class: "emptyRoom"
}, Zc = { class: "roomFooter" }, Qc = { class: "editBar" }, ed = {
  key: 0,
  class: "selectionTools"
}, td = { key: 1 }, nd = { class: "collectionTray" }, sd = ["onClick", "title"], ld = ["src"], id = { key: 0 }, od = {
  key: 1,
  class: "roomViewFooter"
}, rd = /* @__PURE__ */ Lt({
  __name: "Room",
  props: {
    items: {},
    original: { type: Boolean },
    pins: {},
    saved: {}
  },
  emits: ["save"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ te(), o = /* @__PURE__ */ te(), r = /* @__PURE__ */ te(!1), a = /* @__PURE__ */ te(""), p = /* @__PURE__ */ te({}), f = (P) => s.original && P.original || P.title, g = (P, M, H) => Math.min(H, Math.max(M, P));
    let x = !1;
    function D() {
      x && l("save", p.value);
    }
    function O(P) {
      const M = { ...p.value };
      for (const H of P) {
        let ne = 0;
        for (; Object.values(M).some((ae) => Math.abs(ae.x - [0.173, 0.5, 0.827][ne % 3]) < 0.13 && Math.abs(ae.y - (0.5 + Math.floor(ne / 3))) < 0.4); ) ne++;
        M[H] = { x: [0.173, 0.5, 0.827][ne % 3], y: 0.5 + Math.floor(ne / 3), scale: 1, z: ne + 1 };
      }
      p.value = M;
    }
    function j() {
      O(s.items.slice(0, 6).map((P) => P.id));
    }
    function b() {
      if (x || !s.items.length) return;
      x = !0;
      const P = new Set(s.items.map((M) => M.id));
      s.saved ? p.value = Object.fromEntries(Object.entries(s.saved).filter(([M, H]) => P.has(M) && H && [H.x, H.y, H.scale, H.z].every(Number.isFinite) && H.x >= 0 && H.x <= 1 && H.y >= 0 && H.y < 1e4 && H.scale >= 0.42 && H.scale <= 1.65)) : j();
    }
    yt(() => s.items, () => {
      i.value?.open && b();
    });
    const F = be(() => Math.max(2, ...Object.values(p.value).map((P) => Math.ceil(P.y + 0.4)))), T = be(() => Object.entries(p.value).map(([P, M]) => ({ item: s.items.find((H) => H.id === P), id: P, pose: M })).filter((P) => !!P.item)), B = be(() => s.items.filter((P) => !p.value[P.id])), q = be(() => T.value.find((P) => P.id === a.value));
    function re() {
      b(), r.value = !T.value.length, a.value = "", i.value?.showModal(), o.value && (o.value.parentElement.scrollTop = 0);
    }
    function z(P) {
      if (r.value) {
        a.value = P.id;
        return;
      }
      i.value?.close(), location.hash = P.url;
    }
    function J(P) {
      O([P.id]), a.value = P.id, D(), requestAnimationFrame(() => o.value?.querySelector(".selected")?.scrollIntoView({ block: "center" }));
    }
    function N() {
      if (!a.value) return;
      const P = { ...p.value };
      delete P[a.value], p.value = P, a.value = "", D();
    }
    function S(P) {
      const M = q.value;
      M && (p.value = { ...p.value, [M.id]: { ...M.pose, scale: g(M.pose.scale + P, 0.42, 1.65) } }, D());
    }
    function W() {
      confirm("恢复初始陈列？你手动摆放的位置会被重置。") && (p.value = {}, j(), a.value = "", D());
    }
    let I = null, $ = !1;
    function ie(P, M) {
      if (!r.value || I || P.button !== 0) return;
      P.preventDefault(), $ = !1, a.value = M.id;
      const H = p.value[M.id];
      p.value = { ...p.value, [M.id]: { ...H, z: Math.max(...Object.values(p.value).map((ne) => ne.z)) + 1 } }, I = { id: M.id, pointer: P.pointerId, x: H.x, y: H.y, startX: P.clientX, startY: P.clientY, moved: !1 }, P.currentTarget.setPointerCapture(P.pointerId);
    }
    function ue(P) {
      if (!I || I.pointer !== P.pointerId || !o.value) return;
      const M = o.value.getBoundingClientRect();
      I.moved = I.moved || Math.abs(P.clientX - I.startX) + Math.abs(P.clientY - I.startY) > 3;
      const H = p.value[I.id];
      p.value = { ...p.value, [I.id]: {
        ...H,
        x: g(I.x + (P.clientX - I.startX) / M.width, 0.06, 0.94),
        y: g(I.y + (P.clientY - I.startY) * F.value / M.height, 0.32, F.value - 0.41)
      } };
    }
    function Z() {
      I && ($ = I.moved, I = null, D(), $ && setTimeout(() => {
        $ = !1;
      }, 0));
    }
    function Y(P) {
      if ($) {
        $ = !1;
        return;
      }
      z(P);
    }
    function G(P, M) {
      if (!r.value || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(P.key)) return;
      P.preventDefault();
      const H = p.value[M], ne = P.key === "ArrowLeft" ? -0.01 : P.key === "ArrowRight" ? 0.01 : 0, ae = P.key === "ArrowUp" ? -0.01 : P.key === "ArrowDown" ? 0.01 : 0;
      p.value = { ...p.value, [M]: { ...H, x: g(H.x + ne, 0.06, 0.94), y: g(H.y + ae * 2, 0.32, F.value - 0.41) } }, D();
    }
    return t({ open: re }), (P, M) => (_(), C("dialog", {
      class: "room scrapbook",
      ref_key: "dialog",
      ref: i,
      "aria-label": "私人展厅",
      onClose: D
    }, [
      u("header", Hc, [
        M[5] || (M[5] = u("div", { class: "roomIdentity" }, [
          u("b", null, "GV"),
          u("span", null, [
            u("strong", null, "私人展厅")
          ])
        ], -1)),
        u("div", Bc, [
          u("strong", null, K(String(T.value.length).padStart(2, "0")), 1),
          M[4] || (M[4] = u("span", null, "件展品", -1))
        ]),
        u("div", qc, [
          u("button", {
            class: "editRoom",
            onClick: M[0] || (M[0] = (H) => {
              r.value = !r.value, a.value = "";
            })
          }, [
            r.value ? (_(), Ne(Q(An), { key: 0 })) : (_(), Ne(Q(Go), { key: 1 })),
            u("span", null, K(r.value ? "完成布置" : "布置展厅"), 1)
          ]),
          u("button", {
            class: "round",
            "aria-label": "关闭展厅",
            title: "关闭 · Esc",
            onClick: M[1] || (M[1] = (H) => i.value?.close())
          }, [
            X(Q(Vt))
          ])
        ])
      ]),
      u("div", zc, [
        u("div", {
          ref_key: "stage",
          ref: o,
          class: je(["roomStage", { editing: r.value }]),
          style: Be({ "--rows": F.value })
        }, [
          (_(!0), C(fe, null, Re(T.value, ({ item: H, id: ne, pose: ae }) => (_(), C("button", {
            key: ne,
            class: je(["exhibit", { selected: a.value === ne, tacked: e.pins.includes(ne) }]),
            style: Be({
              left: ae.x * 100 + "%",
              top: ae.y / F.value * 100 + "%",
              zIndex: ae.z,
              "--w": ae.scale * Math.min(29, 2 + 20 * (H.ratio || 1.8)) + "vw",
              "--ratio": H.ratio || 1.8
            }),
            "aria-label": f(H),
            onPointerdown: (_e) => ie(_e, H),
            onPointermove: ue,
            onPointerup: Z,
            onPointercancel: Z,
            onClick: (_e) => Y(H),
            onKeydown: (_e) => G(_e, ne)
          }, [
            u("span", Uc, [
              H.cover ? (_(), C("img", {
                key: 0,
                src: H.cover,
                alt: "",
                draggable: "false"
              }, null, 8, Kc)) : (_(), C("span", Gc, K(f(H)), 1))
            ]),
            u("span", Yc, [
              u("strong", null, K(f(H)), 1),
              u("small", null, K(H.dev), 1)
            ]),
            r.value ? (_(), C("span", Jc, [
              X(Q(Zu))
            ])) : se("", !0)
          ], 46, Wc))), 128)),
          T.value.length ? se("", !0) : (_(), C("div", Xc, [
            X(Q(al)),
            M[6] || (M[6] = u("h2", null, "从一件作品开始布展", -1)),
            M[7] || (M[7] = u("p", null, "从下方藏品架添加作品。", -1))
          ]))
        ], 6)
      ]),
      u("footer", Zc, [
        r.value ? (_(), C(fe, { key: 0 }, [
          u("div", Qc, [
            M[9] || (M[9] = u("span", { class: "editTip" }, "拖动摆放，方向键微调", -1)),
            q.value ? (_(), C("div", ed, [
              u("strong", null, K(f(q.value.item)), 1),
              u("button", {
                "aria-label": "缩小展品",
                title: "缩小",
                onClick: M[2] || (M[2] = (H) => S(-0.08))
              }, [
                X(Q(Ko))
              ]),
              u("button", {
                "aria-label": "放大展品",
                title: "放大",
                onClick: M[3] || (M[3] = (H) => S(0.08))
              }, [
                X(Q(Ln))
              ]),
              u("button", {
                class: "danger",
                "aria-label": "移出展厅",
                title: "移出展厅",
                onClick: N
              }, [
                X(Q(uc))
              ])
            ])) : (_(), C("span", td, "选择一件展品进行调整")),
            u("button", {
              class: "resetRoom",
              onClick: W
            }, [
              X(Q(nc)),
              M[8] || (M[8] = he("恢复初始陈列", -1))
            ])
          ]),
          u("div", nd, [
            (_(!0), C(fe, null, Re(B.value, (H) => (_(), C("button", {
              key: H.id,
              onClick: (ne) => J(H),
              title: "添加 " + f(H)
            }, [
              H.cover ? (_(), C("img", {
                key: 0,
                src: H.cover,
                alt: "",
                loading: "lazy"
              }, null, 8, ld)) : se("", !0),
              X(Q(Ln)),
              u("span", null, K(f(H)), 1)
            ], 8, sd))), 128)),
            B.value.length ? se("", !0) : (_(), C("p", id, "所有收藏都已放入展厅。"))
          ])
        ], 64)) : (_(), C("div", od, [
          u("span", null, "已摆放 " + K(T.value.length) + " 件作品", 1),
          M[10] || (M[10] = u("span", null, "点击作品查看详情 · Esc 返回", -1))
        ]))
      ])
    ], 544));
  }
}), ad = ["src"], ud = ["href"], cd = { class: "spotChoice" }, dd = {
  key: 0,
  class: "spotArrows"
}, fd = { class: "spotThumbs" }, pd = ["aria-label", "title", "aria-pressed", "onClick", "onDragstart", "onDrop"], hd = ["src"], vd = {
  key: 0,
  class: "wallLabel"
}, gd = ["data-wall", "onDrop"], md = ["href", "title", "draggable", "onDragstart"], yd = { class: "box" }, bd = ["src", "onLoad"], kd = {
  key: 2,
  class: "placeholder"
}, wd = { class: "gameTitle" }, _d = { key: 0 }, xd = { key: 0 }, Cd = ["aria-label", "title", "aria-pressed", "onClick"], $d = /* @__PURE__ */ Lt({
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
    const s = e, l = n, i = (Z) => s.original && Z.original || Z.title, o = (Z) => String(Z).padStart(2, "0"), r = be(() => new Set(s.home && !s.masked ? s.display.pins : [])), a = be(() => s.items.filter((Z) => r.value.has(Z.id))), p = be(() => s.items.filter((Z) => !r.value.has(Z.id))), f = /* @__PURE__ */ te(""), g = be(() => a.value.find((Z) => Z.id === f.value) || a.value[0]), x = be(() => a.value.indexOf(g.value)), D = be(() => s.display.spot && g.value);
    function O(Z) {
      f.value = a.value[(x.value + Z + a.value.length) % a.value.length].id;
    }
    yt(() => D.value && D.value.id, async () => {
      await Dt();
      const Z = B.value?.querySelector(".spotThumbs [aria-pressed=true]");
      if (Z && Z.parentElement) {
        const Y = Z.parentElement;
        Y.scrollTo({ left: Z.offsetLeft - (Y.clientWidth - Z.clientWidth) / 2, behavior: I.matches ? "instant" : "smooth" });
      }
    });
    function j(Z) {
      const Y = s.display.pins.filter((G) => G !== Z);
      r.value.has(Z) || (Y.unshift(Z), f.value = Z), l("pins", Y);
    }
    let b = "";
    function F(Z) {
      const Y = [...s.display.pins], G = Y.indexOf(b), P = Y.indexOf(Z);
      b = "", !(G < 0 || P < 0 || G === P) && (Y.splice(P, 0, Y.splice(G, 1)[0]), l("pins", Y));
    }
    const T = /* @__PURE__ */ te(0), B = /* @__PURE__ */ te(), q = new ResizeObserver(([Z]) => {
      T.value = Math.round(Z.contentRect.width);
    });
    Ss(() => {
      B.value && q.observe(B.value);
    }), Ms(() => q.disconnect());
    const re = /* @__PURE__ */ Ui(/* @__PURE__ */ new Map());
    function z(Z, Y) {
      const G = Y.target;
      !Z.ratio && Z.cover && G.naturalHeight && re.set(Z.cover, G.naturalWidth / G.naturalHeight);
    }
    function J(Z) {
      return s.masked ? 1.84 : Math.min(2.8, Math.max(0.58, Z.ratio || re.get(Z.cover || "") || 1.84));
    }
    const N = be(() => Math.round(Math.min(s.display.rack ? 40 : 22, Math.max(12, T.value * (s.display.rack ? 0.03 : 0.016))) * (s.compact ? 0.76 : 1)));
    function S(Z, Y) {
      const G = T.value || innerWidth * 0.85, P = Math.min(G * 0.57, (s.compact ? 121 : Y ? 224 : 175) * s.display.scale / 100);
      let M = 0;
      const H = [];
      for (; M < Z.length; ) {
        let ne = 0, ae = M;
        for (; ae < Z.length; ) {
          const Fe = J(Z[ae]), le = G - (ae - M) * N.value;
          if (ae > M && (le + N.value) / ne - P < P - le / (ne + Fe)) break;
          ne += Fe, ae++;
        }
        const _e = G - (ae - M - 1) * N.value, De = ae === Z.length && _e / ne > P * 1.28 ? _e / P - ne : 0;
        H.push({ cards: Z.slice(M, ae), start: M, tail: De }), M = ae;
      }
      return H;
    }
    const W = be(() => [
      { pinned: !0, rows: D.value ? [] : S(a.value, !0) },
      { pinned: !1, rows: S(p.value, !1) }
    ]), I = matchMedia("(prefers-reduced-motion: reduce)");
    let $;
    function ie() {
      return [...B.value?.querySelectorAll("[data-wall]") || []];
    }
    function ue() {
      I.matches || s.masked || ($ = new Map(ie().map((Z) => [Z.dataset.wall, Z.getBoundingClientRect()])));
    }
    return co(() => {
      if (!$) return;
      const Z = $;
      $ = void 0;
      const Y = ie();
      for (const P of Y) P.getAnimations().forEach((M) => M.cancel());
      const G = Y.map((P) => ({ el: P, r: P.getBoundingClientRect(), old: Z.get(P.dataset.wall) }));
      for (const { el: P, r: M, old: H } of G) {
        if (!M.width || M.bottom < 0 || M.top > innerHeight) continue;
        const ne = H && H.width ? "translate(" + (H.left - M.left) + "px," + (H.top - M.top) + "px) scale(" + H.width / M.width + ")" : "translateY(10px)";
        P.animate([{ transform: ne, opacity: H ? 1 : 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.2,.82,.24,1)" });
      }
    }), t({ capture: ue, featuredId: () => D.value ? D.value.id : void 0 }), (Z, Y) => (_(), C("div", {
      class: "wallLayout",
      ref_key: "root",
      ref: B,
      style: Be({ "--space": N.value + "px" })
    }, [
      D.value ? (_(), C("section", {
        key: 0,
        class: "spotlight",
        onKeydown: [
          Y[6] || (Y[6] = Tt(Te((G) => O(-1), ["prevent"]), ["left"])),
          Y[7] || (Y[7] = Tt(Te((G) => O(1), ["prevent"]), ["right"]))
        ]
      }, [
        X(Hn, { name: "spot" }, {
          default: un(() => [
            D.value.art ? (_(), C("img", {
              key: D.value.art,
              class: "scenery",
              src: D.value.art,
              alt: ""
            }, null, 8, ad)) : se("", !0)
          ]),
          _: 1
        }),
        (_(), C("div", {
          class: "spotText",
          key: D.value.id
        }, [
          u("small", null, [
            X(Q(Ws)),
            Y[10] || (Y[10] = he(" 置顶收藏", -1))
          ]),
          u("a", {
            class: "spotTitle",
            href: D.value.url
          }, K(i(D.value)), 9, ud),
          u("p", null, K([D.value.dev, D.value.year].filter(Boolean).join("　·　")), 1),
          u("button", {
            onClick: Y[0] || (Y[0] = (G) => l("browse", D.value.id))
          }, [
            Y[11] || (Y[11] = he("全屏欣赏 ", -1)),
            X(Q(Wo))
          ]),
          u("button", {
            "aria-label": "取消置顶",
            title: "取消置顶",
            onClick: Y[1] || (Y[1] = (G) => j(D.value.id))
          }, [
            X(Q(ec))
          ])
        ])),
        u("div", cd, [
          a.value.length > 1 ? (_(), C("div", dd, [
            u("i", null, K(o(x.value + 1)), 1),
            he(" / " + K(o(a.value.length)) + " ", 1),
            u("button", {
              onClick: Y[2] || (Y[2] = (G) => O(-1)),
              "aria-label": "上一部置顶"
            }, [
              X(Q(cn))
            ]),
            u("button", {
              onClick: Y[3] || (Y[3] = (G) => O(1)),
              "aria-label": "下一部置顶"
            }, [
              X(Q(dn))
            ])
          ])) : se("", !0),
          u("div", fd, [
            (_(!0), C(fe, null, Re(a.value, (G) => (_(), C("button", {
              key: G.id,
              "aria-label": i(G),
              title: i(G),
              "aria-pressed": G === D.value,
              onClick: (P) => f.value = G.id,
              draggable: "true",
              onDragstart: (P) => /* @__PURE__ */ Pe(b) ? b.value = G.id : b = G.id,
              onDragover: Y[4] || (Y[4] = Te(() => {
              }, ["prevent"])),
              onDrop: Te((P) => F(G.id), ["prevent"]),
              onDragend: Y[5] || (Y[5] = (P) => /* @__PURE__ */ Pe(b) ? b.value = "" : b = "")
            }, [
              G.cover ? (_(), C("img", {
                key: 0,
                src: G.cover,
                alt: "",
                draggable: "false"
              }, null, 8, hd)) : (_(), C(fe, { key: 1 }, [
                he(K(i(G)), 1)
              ], 64))
            ], 40, pd))), 128))
          ])
        ])
      ], 32)) : se("", !0),
      (_(!0), C(fe, null, Re(W.value, (G) => (_(), C(fe, {
        key: String(G.pinned)
      }, [
        a.value.length && G.rows.length ? (_(), C("div", vd, [
          G.pinned ? (_(), Ne(Q(Ws), { key: 0 })) : se("", !0),
          he(K(G.pinned ? "置顶" : "作品"), 1),
          u("small", null, K(G.pinned ? "PINNED" : "COLLECTION"), 1)
        ])) : se("", !0),
        (_(!0), C(fe, null, Re(G.rows, (P) => (_(), C("div", {
          class: "wallRow",
          key: P.start
        }, [
          (_(!0), C(fe, null, Re(P.cards, (M, H) => (_(), C("div", {
            key: M.id,
            class: je(["mount", { pinned: G.pinned }]),
            "data-wall": M.id,
            style: Be({ flex: J(M) + " 1 0%", "--ratio": J(M) }),
            onDragover: Y[9] || (Y[9] = Te(() => {
            }, ["prevent"])),
            onDrop: Te((ne) => G.pinned && F(M.id), ["prevent"])
          }, [
            u("a", {
              class: "game",
              href: M.url,
              title: e.masked ? void 0 : i(M),
              draggable: G.pinned,
              onDragstart: (ne) => /* @__PURE__ */ Pe(b) ? b.value = G.pinned ? M.id : "" : b = G.pinned ? M.id : "",
              onDragend: Y[8] || (Y[8] = (ne) => /* @__PURE__ */ Pe(b) ? b.value = "" : b = "")
            }, [
              u("div", yd, [
                M.cover && !e.masked ? (_(), C("img", {
                  key: 0,
                  src: M.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async",
                  draggable: "false",
                  onLoad: (ne) => z(M, ne)
                }, null, 40, bd)) : e.masked ? (_(), Ne(Q(qu), {
                  key: 1,
                  class: "veil"
                })) : (_(), C("div", kd, K(i(M)), 1))
              ]),
              u("div", wd, [
                G.pinned ? (_(), C("small", _d, K(o(P.start + H + 1)), 1)) : se("", !0),
                u("strong", null, K(e.masked ? "藏品 " + o(P.start + H + 1) : i(M)), 1)
              ]),
              e.display.dev && !e.masked ? (_(), C("span", xd, K(M.dev), 1)) : se("", !0)
            ], 40, md),
            e.home && !e.masked ? (_(), C("button", {
              key: 0,
              class: "pinAction",
              "aria-label": G.pinned ? "取消置顶" : "置顶",
              title: G.pinned ? "取消置顶 · 拖动封面排序" : "置顶",
              "aria-pressed": G.pinned,
              onClick: (ne) => j(M.id)
            }, [
              X(Q(Ws))
            ], 8, Cd)) : se("", !0)
          ], 46, gd))), 128)),
          P.tail ? (_(), C("div", {
            key: 0,
            style: Be({ flex: P.tail + " 1 0%" })
          }, null, 4)) : se("", !0)
        ]))), 128))
      ], 64))), 128))
    ], 4));
  }
}), Sd = {
  key: 0,
  class: "coverFlow"
}, Md = ["src"], Td = { class: "plateNumber" }, Ed = ["aria-label", "onClick"], Ad = ["src", "onLoad"], Ld = ["src"], Pd = { key: 1 }, Od = { class: "flowCaption" }, Id = ["disabled"], Rd = ["disabled"], jd = ["aria-current", "onClick", "title"], Dd = ["src", "alt"], Fd = { key: 1 }, Nd = {
  key: 1,
  class: "folio"
}, Vd = { class: "sheet" }, Hd = { class: "imprint" }, Bd = ["src", "alt"], qd = { key: 1 }, zd = { class: "pageControls" }, Wd = ["disabled"], Ud = ["disabled"], Kd = { class: "volume" }, Gd = ["aria-current", "onClick"], Yd = ["src"], Jd = /* @__PURE__ */ Lt({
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
    const n = e, s = t, l = be(() => n.items[n.index]), i = (j) => String(j).padStart(2, "0"), o = be(() => [l.value.dev, l.value.year].filter(Boolean).join("　·　")), r = /* @__PURE__ */ te(), a = /* @__PURE__ */ te(), p = be(() => n.items.slice(Math.max(0, n.index - 3), n.index + 4).map((j, b) => ({
      item: j,
      dist: b - Math.min(3, n.index)
    }))), f = /* @__PURE__ */ te(0), g = be(() => Math.min(2.6, Math.max(0.56, f.value || l.value.ratio || 1.84)));
    function x(j) {
      const b = j.target;
      b.naturalHeight && (f.value = b.naturalWidth / b.naturalHeight);
    }
    yt(() => n.art, () => f.value = 0, { flush: "sync" }), yt(() => [n.index, n.flow], async () => {
      await Dt();
      const j = n.flow ? r.value : a.value, b = j?.querySelector("[aria-current=true]");
      if (!j || !b) return;
      const F = b.getBoundingClientRect(), T = j.getBoundingClientRect();
      (F.top < T.top || F.bottom > T.bottom || F.left < T.left || F.right > T.right) && b.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
    }, { immediate: !0 });
    function D(j) {
      r.value && (r.value.scrollLeft += j.deltaX || j.deltaY);
    }
    function O(j) {
      j === n.index ? s("expand") : s("step", j - n.index);
    }
    return (j, b) => e.flow ? (_(), C("div", Sd, [
      X(Hn, { name: "spot" }, {
        default: un(() => [
          e.art ? (_(), C("img", {
            class: "aura",
            key: e.art,
            src: e.art,
            alt: ""
          }, null, 8, Md)) : se("", !0)
        ]),
        _: 1
      }),
      u("div", Td, [
        he(K(i(e.index + 1)) + " ", 1),
        u("i", {
          style: Be({ "--progress": (e.index + 1) * 100 / e.items.length + "%" })
        }, null, 4),
        he(" " + K(i(e.items.length)), 1)
      ]),
      u("div", {
        class: "parade",
        style: Be({ "--current": g.value })
      }, [
        (_(!0), C(fe, null, Re(p.value, ({ item: F, dist: T }) => (_(), C("button", {
          key: F.id,
          class: je(["sleeve", { center: !T }]),
          "aria-label": T ? e.label(F) : "沉浸欣赏",
          onClick: (B) => O(e.index + T),
          style: Be({ "--distance": Math.abs(T), "--side": Math.sign(T), "--ratio": T ? F.ratio || 1.84 : g.value, zIndex: 4 - Math.abs(T) })
        }, [
          (T ? F.cover : e.art) ? (_(), C(fe, { key: 0 }, [
            u("img", {
              class: "frontArt",
              src: T ? F.cover : e.art,
              onLoad: (B) => !T && x(B),
              draggable: "false",
              alt: ""
            }, null, 40, Ad),
            u("img", {
              class: "reflection",
              src: T ? F.cover : e.art,
              draggable: "false",
              alt: ""
            }, null, 8, Ld)
          ], 64)) : (_(), C("span", Pd, K(e.label(F)), 1))
        ], 14, Ed))), 128))
      ], 4),
      u("div", Od, [
        u("button", {
          "aria-label": "上一部",
          disabled: !e.index,
          onClick: b[0] || (b[0] = (F) => s("step", -1))
        }, [
          X(Q(cn))
        ], 8, Id),
        (_(), C("button", {
          class: "flowTitle",
          key: l.value.id,
          onClick: b[1] || (b[1] = (F) => s("visit")),
          title: "查看详情"
        }, [
          u("strong", null, K(e.label(l.value)), 1),
          u("small", null, K(o.value || "查看详情"), 1)
        ])),
        u("button", {
          "aria-label": "下一部",
          disabled: e.index === e.items.length - 1,
          onClick: b[2] || (b[2] = (F) => s("step", 1))
        }, [
          X(Q(dn))
        ], 8, Rd)
      ]),
      u("div", {
        class: "filmRail",
        ref_key: "strip",
        ref: r,
        onWheel: Te(D, ["stop", "prevent"]),
        onPointerdown: b[3] || (b[3] = Te(() => {
        }, ["stop"]))
      }, [
        (_(!0), C(fe, null, Re(e.items, (F, T) => (_(), C("button", {
          key: F.id,
          "aria-current": T === e.index,
          onClick: (B) => O(T),
          title: e.label(F)
        }, [
          F.cover ? (_(), C("img", {
            key: 0,
            src: F.cover,
            alt: e.label(F),
            draggable: "false",
            loading: "lazy"
          }, null, 8, Dd)) : (_(), C("span", Fd, K(i(T + 1)), 1))
        ], 8, jd))), 128))
      ], 544)
    ])) : (_(), C("div", Nd, [
      u("section", Vd, [
        u("div", Hd, [
          b[11] || (b[11] = he("GAMEVAULT　/　COLLECTION ", -1)),
          u("i", null, "Plate " + K(i(e.index + 1)) + " of " + K(i(e.items.length)), 1)
        ]),
        u("button", {
          class: "printArt",
          "aria-label": "沉浸欣赏",
          onClick: b[4] || (b[4] = (F) => s("expand"))
        }, [
          X(Hn, { name: "spot" }, {
            default: un(() => [
              e.art ? (_(), C("img", {
                class: "frontArt",
                key: e.art,
                src: e.art,
                alt: e.label(l.value),
                draggable: "false"
              }, null, 8, Bd)) : (_(), C("span", qd, K(e.label(l.value)), 1))
            ]),
            _: 1
          })
        ]),
        (_(), C("div", {
          class: "colophon",
          key: l.value.id
        }, [
          u("i", null, K(i(e.index + 1)), 1),
          u("div", null, [
            u("h2", null, K(e.label(l.value)), 1),
            u("p", null, K(o.value), 1)
          ])
        ])),
        u("div", zd, [
          u("button", {
            onClick: b[5] || (b[5] = (F) => s("expand"))
          }, [
            X(Q(Wo)),
            b[12] || (b[12] = he("沉浸欣赏", -1))
          ]),
          u("button", {
            onClick: b[6] || (b[6] = (F) => s("visit"))
          }, [
            b[13] || (b[13] = he("查看详情", -1)),
            X(Q(hs))
          ]),
          u("button", {
            "aria-label": "上一部",
            disabled: !e.index,
            onClick: b[7] || (b[7] = (F) => s("step", -1))
          }, [
            X(Q(cn))
          ], 8, Wd),
          u("button", {
            "aria-label": "下一部",
            disabled: e.index === e.items.length - 1,
            onClick: b[8] || (b[8] = (F) => s("step", 1))
          }, [
            X(Q(dn))
          ], 8, Ud)
        ])
      ]),
      u("section", Kd, [
        u("div", null, [
          b[14] || (b[14] = he("作品索引 ", -1)),
          u("small", null, "INDEX　/　" + K(i(e.items.length)), 1)
        ]),
        u("div", {
          ref_key: "list",
          ref: a,
          class: "indices",
          onWheel: b[9] || (b[9] = Te(() => {
          }, ["stop"])),
          onPointerdown: b[10] || (b[10] = Te(() => {
          }, ["stop"]))
        }, [
          (_(!0), C(fe, null, Re(e.items, (F, T) => (_(), C("button", {
            key: F.id,
            "aria-current": T === e.index,
            onClick: (B) => O(T)
          }, [
            u("i", null, K(i(T + 1)), 1),
            F.cover ? (_(), C("img", {
              key: 0,
              src: F.cover,
              alt: "",
              loading: "lazy"
            }, null, 8, Yd)) : se("", !0),
            u("span", null, [
              u("strong", null, K(e.label(F)), 1),
              u("small", null, K(F.dev), 1)
            ])
          ], 8, Gd))), 128))
        ], 544)
      ])
    ]));
  }
}), Xd = ["data-presentation"], Zd = ["src"], Qd = ["src", "alt"], ef = {
  key: 2,
  class: "immersivePlaceholder"
}, tf = {
  key: 2,
  class: "immersiveShade",
  "aria-hidden": "true"
}, nf = {
  key: 3,
  class: "immersiveGrain",
  "aria-hidden": "true"
}, sf = ["inert"], lf = {
  class: "presentationTabs",
  role: "group",
  "aria-label": "浏览方式"
}, of = ["aria-pressed", "onClick"], rf = { class: "immersiveActions" }, af = {
  key: 0,
  class: "shotSwitch"
}, uf = ["aria-label", "title", "aria-pressed"], cf = ["inert", "disabled"], df = ["inert", "disabled"], ff = ["inert"], pf = { key: 0 }, hf = ["inert"], vf = ["disabled"], gf = ["disabled"], mf = ["inert"], yf = { class: "gestureHint" }, bf = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, kf = /* @__PURE__ */ Lt({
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
    const s = e, l = n, i = be(() => s.presentation === "immersive"), o = [["immersive", "沉浸"], ["flow", "回廊"], ["album", "画册"]];
    let r;
    function a(c) {
      if (c === s.presentation) return;
      F.value = !1, b.value = !0;
      const m = async () => {
        l("presentation", c), await Dt(), ae();
      };
      if (r?.skipTransition(), !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        m();
        return;
      }
      r = document.startViewTransition(m);
      const d = r;
      d.ready.catch(() => {
      }), d.finished.finally(() => {
        d === r && (r = void 0);
      });
    }
    const p = /* @__PURE__ */ te(), f = /* @__PURE__ */ te(0), g = /* @__PURE__ */ te(1), x = /* @__PURE__ */ te(!1), D = /* @__PURE__ */ te(!1), O = /* @__PURE__ */ te(!1), j = /* @__PURE__ */ te("1600px"), b = /* @__PURE__ */ te(!0), F = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(localStorage.getItem("gamevault-immersive-muted") === "true"), B = be(() => s.items[f.value]), q = (c) => s.original && c.original || c.title, re = be(() => {
      if (!B.value) return "";
      const c = B.value.original;
      return c && c !== q(B.value) ? c : B.value.dev || "";
    }), z = /* @__PURE__ */ te(!1), J = /* @__PURE__ */ te(0), N = be(() => B.value ? [...new Set([B.value.art || B.value.cover, ...B.value.shots || []].filter(Boolean))] : []), S = () => N.value[J.value] || "";
    function W(c) {
      N.value.length < 2 || (g.value = c, J.value = (J.value + c + N.value.length) % N.value.length, ae());
    }
    let I = Promise.resolve(), $ = !1;
    function ie(c) {
      s.native ? I = I.then(() => s.command(c ? "fullscreen" : "windowed")).then(() => {
      }).catch(() => {
      }) : c && !document.fullscreenElement ? ($ = !0, document.documentElement.requestFullscreen?.().catch(() => {
        $ = !1;
      })) : !c && $ && document.fullscreenElement && ($ = !1, document.exitFullscreen().catch(() => {
      }));
    }
    function ue() {
      const c = p.value?.querySelector(".immersiveArt.loaded");
      c?.naturalWidth && Se(c);
    }
    const Z = (c) => String(c).padStart(2, "0"), Y = be(() => g.value > 0 ? "immersive-next" : "immersive-prev");
    let G, P = null, M = !1, H = 0;
    const ne = globalThis;
    function ae() {
      F.value || (b.value = !0, clearTimeout(G), i.value && (G = setTimeout(() => {
        b.value = !1;
      }, 3200)));
    }
    function _e() {
      i.value && (F.value = b.value, b.value = !F.value, F.value ? clearTimeout(G) : ae());
    }
    function De() {
      if (T.value || document.hidden) return null;
      try {
        const c = ne.__gvAudio;
        (!c || c.state === "closed") && (ne.__gvAudio = new AudioContext());
        const m = ne.__gvAudio;
        return m.state === "suspended" && m.resume(), m;
      } catch {
        return null;
      }
    }
    function Fe(c, m, d, V = 0) {
      const ee = De();
      if (!ee) return;
      const pe = ee.currentTime + V, me = ee.createOscillator(), ye = ee.createGain();
      me.type = "sine", me.frequency.setValueAtTime(c, pe), ye.gain.setValueAtTime(1e-4, pe), ye.gain.exponentialRampToValueAtTime(d, pe + 0.018), ye.gain.exponentialRampToValueAtTime(1e-4, pe + m), me.connect(ye).connect(ee.destination), me.start(pe), me.stop(pe + m + 0.02);
    }
    function le() {
      const c = De();
      if (!c) return;
      const m = Math.floor(c.sampleRate * 0.16), d = c.createBuffer(1, m, c.sampleRate), V = d.getChannelData(0);
      for (let Ee = 0; Ee < m; Ee++) V[Ee] = (Math.random() * 2 - 1) * (1 - Ee / m);
      const ee = c.createBufferSource(), pe = c.createBiquadFilter(), me = c.createGain(), ye = c.currentTime;
      ee.buffer = d, pe.type = "bandpass", pe.Q.value = 0.7, pe.frequency.setValueAtTime(g.value > 0 ? 520 : 760, ye), pe.frequency.exponentialRampToValueAtTime(g.value > 0 ? 920 : 420, ye + 0.15), me.gain.setValueAtTime(1e-4, ye), me.gain.exponentialRampToValueAtTime(0.018, ye + 0.025), me.gain.exponentialRampToValueAtTime(1e-4, ye + 0.16), ee.connect(pe).connect(me).connect(c.destination), ee.start(ye), Fe(g.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function E() {
      T.value = !T.value, localStorage.setItem("gamevault-immersive-muted", String(T.value)), T.value || Fe(330, 0.16, 0.018), ae();
    }
    function Se(c) {
      if (!B.value || c.getAttribute("src") !== S()) return;
      const m = c.naturalWidth / c.naturalHeight, d = innerWidth / innerHeight;
      D.value = c.naturalWidth >= 1280 && c.naturalHeight >= 720 && m > 1.35 && m < 2.25 && Math.abs(m - d) < 0.55, D.value || (j.value = c.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, c.naturalWidth * 1.85))) + "px" : "1600px"), O.value = !1, x.value = !0;
    }
    function oe(c) {
      !B.value || c.getAttribute("src") !== S() || (O.value = !0, D.value = !1, x.value = !0);
    }
    function de(c) {
      const m = Math.min(s.items.length - 1, Math.max(0, f.value + c));
      m !== f.value && (g.value = c > 0 ? 1 : -1, x.value = !1, O.value = !1, J.value = 0, f.value = m, le(), ae());
    }
    function v(c) {
      M = !1, c.button === 0 && (P = { x: c.clientX, y: c.clientY }), ae();
    }
    function y(c) {
      if (!P) return;
      const m = c.clientX - P.x, d = c.clientY - P.y;
      M = Math.abs(m) > 55 && Math.abs(m) > Math.abs(d), M ? de(m < 0 ? 1 : -1) : Math.abs(d) > 55 && N.value.length > 1 && (M = !0, W(d < 0 ? 1 : -1)), P = null;
    }
    function L(c) {
      M && c.detail && (M = !1, c.preventDefault(), c.stopPropagation());
    }
    function U() {
      if (M) {
        M = !1;
        return;
      }
      _e();
    }
    function h(c) {
      const m = Math.abs(c.deltaX) > Math.abs(c.deltaY) ? c.deltaX : c.deltaY;
      Math.abs(m) < 3 || performance.now() - H < 380 || (H = performance.now(), de(m > 0 ? 1 : -1), ae());
    }
    function k() {
      const c = B.value?.url;
      c && (p.value?.close(), location.hash === c ? window.dispatchEvent(new Event("hashchange")) : location.hash = c);
    }
    function R(c) {
      const m = c.key.toLowerCase();
      if (m === "h") {
        c.preventDefault(), _e();
        return;
      }
      if (m === "m") {
        c.preventDefault(), E();
        return;
      }
      if (c.key === "Enter" && !c.target.closest("button")) {
        c.preventDefault(), k();
        return;
      }
      ae();
    }
    async function A(c) {
      if (!s.items.length || p.value?.open) return;
      M = !1, P = null, J.value = 0, z.value = !0, ie(!0), window.addEventListener("resize", ue);
      const m = c ? s.items.findIndex((V) => V.id === c) : -1;
      f.value = m >= 0 ? m : 0, g.value = 1, x.value = !1, O.value = !1, F.value = !1, b.value = !0, p.value?.showModal(), p.value?.focus({ preventScroll: !0 }), await Dt();
      const d = p.value?.querySelector(".immersiveArt");
      d?.complete && d.naturalWidth && Se(d), ae(), Fe(220, 0.24, 0.012), Fe(330, 0.28, 9e-3, 0.055);
    }
    function w() {
      r?.skipTransition(), z.value = !1, ie(!1), window.removeEventListener("resize", ue), clearTimeout(G), F.value = !1, b.value = !0;
      const c = ne.__gvAudio;
      c?.state === "running" && c.suspend();
    }
    return yt(() => s.items, (c, m) => {
      if (!z.value) return;
      const d = m[f.value]?.id, V = c.findIndex((ee) => ee.id === d);
      if (V < 0) {
        p.value?.close();
        return;
      }
      f.value = V, J.value >= N.value.length && (J.value = 0);
    }), yt(S, () => {
      O.value = !1, x.value = !1;
    }, { flush: "sync" }), yt(f, async () => {
      await Dt(), requestAnimationFrame(() => {
        (!B.value || !S()) && (x.value = !0);
      });
    }), Ms(() => {
      p.value?.open && w(), clearTimeout(G);
      const c = ne.__gvAudio;
      c?.state === "running" && c.suspend();
    }), t({ open: A }), (c, m) => (_(), C("dialog", {
      class: je(["shelf immersive", { interfaceHidden: !b.value, full: D.value, contain: !D.value }]),
      "data-presentation": e.presentation,
      ref_key: "dialog",
      ref: p,
      tabindex: "-1",
      style: Be({ "--contain-width": j.value }),
      "aria-label": "全屏浏览",
      onWheel: Te(h, ["prevent"]),
      onKeydown: [
        m[10] || (m[10] = Tt(Te((d) => W(-1), ["prevent"]), ["up"])),
        m[11] || (m[11] = Tt(Te((d) => W(1), ["prevent"]), ["down"])),
        m[12] || (m[12] = Tt(Te((d) => de(-1), ["prevent"]), ["left"])),
        m[13] || (m[13] = Tt(Te((d) => de(1), ["prevent"]), ["right"])),
        m[14] || (m[14] = Tt(Te((d) => de(-e.items.length), ["prevent"]), ["home"])),
        m[15] || (m[15] = Tt(Te((d) => de(e.items.length), ["prevent"]), ["end"])),
        R
      ],
      onPointermove: ae,
      onPointerdown: v,
      onPointerup: y,
      onPointercancel: m[16] || (m[16] = (d) => /* @__PURE__ */ Pe(P) ? P.value = null : P = null),
      onClickCapture: L,
      onClose: m[17] || (m[17] = (d) => !p.value?.open && w())
    }, [
      B.value && z.value ? (_(), C(fe, { key: 0 }, [
        i.value ? se("", !0) : (_(), Ne(Jd, {
          key: 0,
          flow: e.presentation === "flow",
          items: e.items,
          index: f.value,
          art: S(),
          label: q,
          onStep: de,
          onExpand: m[0] || (m[0] = (d) => a("immersive")),
          onVisit: k
        }, null, 8, ["flow", "items", "index", "art"])),
        i.value ? (_(), C("div", {
          key: 1,
          class: "immersiveWorld",
          onClick: U
        }, [
          X(Hn, { name: Y.value }, {
            default: un(() => [
              (_(), C("div", {
                class: "immersiveScene",
                key: B.value.url + S()
              }, [
                S() && !O.value ? (_(), C("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: S(),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, Zd)) : se("", !0),
                S() && !O.value ? (_(), C("img", {
                  key: 1,
                  class: je(["immersiveArt", { loaded: x.value }]),
                  src: S(),
                  alt: q(B.value),
                  draggable: "false",
                  onLoad: m[1] || (m[1] = (d) => Se(d.target)),
                  onError: m[2] || (m[2] = (d) => oe(d.target))
                }, null, 42, Qd)) : (_(), C("div", ef, K(q(B.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ])) : se("", !0),
        i.value ? (_(), C("div", tf)) : se("", !0),
        i.value ? (_(), C("div", nf)) : se("", !0),
        u("header", {
          class: "immersiveTop chrome",
          inert: !b.value
        }, [
          u("div", lf, [
            (_(), C(fe, null, Re(o, ([d, V]) => u("button", {
              key: d,
              "aria-pressed": d === e.presentation,
              onClick: (ee) => a(d)
            }, K(V), 9, of)), 64))
          ]),
          u("div", rf, [
            N.value.length > 1 ? (_(), C("div", af, [
              u("button", {
                title: "上一张 · ↑",
                "aria-label": "上一张作品图片",
                onClick: m[3] || (m[3] = Te((d) => W(-1), ["stop"]))
              }, [
                X(Q(Bu))
              ]),
              u("span", null, K(J.value === 0 && B.value.art ? "封面" : "截图") + " " + K(J.value + 1) + " / " + K(N.value.length), 1),
              u("button", {
                title: "下一张 · ↓",
                "aria-label": "下一张作品图片",
                onClick: m[4] || (m[4] = Te((d) => W(1), ["stop"]))
              }, [
                X(Q(Hu))
              ])
            ])) : se("", !0),
            u("button", {
              class: "soundButton",
              "aria-label": T.value ? "开启音效" : "静音",
              title: T.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": T.value,
              onClick: Te(E, ["stop"])
            }, [
              T.value ? (_(), Ne(Q(dc), { key: 0 })) : (_(), Ne(Q(cc), { key: 1 }))
            ], 8, uf),
            u("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: m[5] || (m[5] = (d) => p.value?.close())
            }, [
              m[18] || (m[18] = he("返回收藏", -1)),
              X(Q(Vt))
            ])
          ])
        ], 8, sf),
        i.value ? (_(), C(fe, { key: 4 }, [
          u("button", {
            class: "edgeStep previous chrome",
            inert: !b.value,
            "aria-label": "上一部",
            disabled: !f.value,
            onClick: m[6] || (m[6] = Te((d) => de(-1), ["stop"]))
          }, [
            X(Q(cn))
          ], 8, cf),
          u("button", {
            class: "edgeStep next chrome",
            inert: !b.value,
            "aria-label": "下一部",
            disabled: f.value === e.items.length - 1,
            onClick: m[7] || (m[7] = Te((d) => de(1), ["stop"]))
          }, [
            X(Q(dn))
          ], 8, df),
          X(Hn, {
            name: Y.value,
            mode: "out-in"
          }, {
            default: un(() => [
              (_(), C("section", {
                class: "immersiveCaption chrome",
                key: B.value.url,
                inert: !b.value,
                "aria-live": "polite"
              }, [
                u("h1", null, K(q(B.value)), 1),
                re.value ? (_(), C("p", pf, K(re.value), 1)) : se("", !0),
                u("button", {
                  class: "enterWork",
                  onClick: k
                }, [
                  m[19] || (m[19] = u("i", null, null, -1)),
                  m[20] || (m[20] = u("span", null, "查看详情", -1)),
                  X(Q(hs))
                ])
              ], 8, ff))
            ]),
            _: 1
          }, 8, ["name"]),
          u("aside", {
            class: "immersiveChapter chrome",
            inert: !b.value
          }, [
            u("div", null, [
              u("strong", null, K(Z(f.value + 1)), 1),
              u("span", null, "/ " + K(Z(e.items.length)), 1)
            ]),
            u("footer", null, [
              u("button", {
                "aria-label": "上一部",
                disabled: !f.value,
                onClick: m[8] || (m[8] = (d) => de(-1))
              }, [
                X(Q(cn))
              ], 8, vf),
              u("button", {
                "aria-label": "下一部",
                disabled: f.value === e.items.length - 1,
                onClick: m[9] || (m[9] = (d) => de(1))
              }, [
                X(Q(dn))
              ], 8, gf)
            ])
          ], 8, hf),
          u("footer", {
            class: "immersiveFooter chrome",
            inert: !b.value
          }, [
            u("span", yf, "← → 作品　" + K(N.value.length > 1 ? "↑ ↓ 图片" : ""), 1),
            u("div", bf, [
              u("i", {
                style: Be({ width: (f.value + 1) / e.items.length * 100 + "%" })
              }, null, 4)
            ]),
            m[21] || (m[21] = u("div", { class: "immersiveHints" }, [
              u("span", null, [
                u("kbd", null, "H"),
                he("隐藏界面")
              ]),
              u("span", null, [
                u("kbd", null, "M"),
                he("静音")
              ]),
              u("span", null, [
                u("kbd", null, "Esc"),
                he("返回")
              ])
            ], -1))
          ], 8, mf)
        ], 64)) : se("", !0)
      ], 64)) : se("", !0)
    ], 46, Xd));
  }
}), wf = { class: "viewerTop" }, _f = { "aria-live": "polite" }, xf = ["disabled"], Cf = { key: 1 }, $f = ["disabled"], Sf = { class: "viewerBody" }, Mf = { key: 0 }, Tf = ["src", "alt"], Ef = ["aria-current", "onClick"], Af = ["src", "alt"], Lf = /* @__PURE__ */ Lt({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ te(), s = /* @__PURE__ */ te(), l = /* @__PURE__ */ te(), i = /* @__PURE__ */ te(), o = /* @__PURE__ */ sn([]), r = /* @__PURE__ */ te(0), a = /* @__PURE__ */ te(""), p = /* @__PURE__ */ te(!1), f = be(() => o.value[r.value]), g = /* @__PURE__ */ te(1), x = /* @__PURE__ */ te(0), D = /* @__PURE__ */ te(0);
    let O, j;
    function b() {
      g.value = 1, x.value = 0, D.value = 0, j = void 0;
    }
    function F(S, W) {
      const I = l.value, $ = s.value;
      if (!I || !$) return;
      const ie = (ue, Z) => Math.sign(ue) * Math.min(Math.abs(ue), Math.max(0, Z / 2));
      x.value = ie(S, I.clientWidth * g.value - $.clientWidth), D.value = ie(W, I.clientHeight * g.value - $.clientHeight);
    }
    function T(S, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const I = s.value.getBoundingClientRect(), $ = W ? W.clientX - I.left - I.width / 2 : 0, ie = W ? W.clientY - I.top - I.height / 2 : 0, ue = g.value;
      g.value = Math.max(1, Math.min(5, ue + S)), F($ + (x.value - $) * g.value / ue, ie + (D.value - ie) * g.value / ue);
    }
    function B(S) {
      S.button || g.value === 1 || (s.value?.setPointerCapture(S.pointerId), j = { id: S.pointerId, x: S.clientX - x.value, y: S.clientY - D.value });
    }
    function q() {
      j = void 0;
    }
    function re(S) {
      j?.id === S.pointerId && F(S.clientX - j.x, S.clientY - j.y);
    }
    async function z(S) {
      o.value.length && (r.value = (S + o.value.length) % o.value.length, b(), p.value = !1, O(r.value), await Dt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function J(S, W, I, $) {
      a.value = S, o.value = W, O = $, z(I), n.value?.showModal();
    }
    function N(S) {
      if (S.key === "ArrowLeft") z(r.value - 1);
      else if (S.key === "ArrowRight") z(r.value + 1);
      else if (S.key === "+" || S.key === "=") T(0.5);
      else if (S.key === "-") T(-0.5);
      else if (S.key === "0") b();
      else return;
      S.preventDefault();
    }
    return t({ open: J }), (S, W) => (_(), C("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Te(N, ["stop"]),
      onClose: W[8] || (W[8] = (I) => o.value = [])
    }, [
      u("div", wf, [
        u("strong", null, K(a.value), 1),
        u("small", _f, K(f.value?.label) + "　" + K(r.value + 1) + " / " + K(o.value.length), 1),
        u("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: W[0] || (W[0] = (I) => T(-0.5))
        }, [
          X(Q(pc))
        ], 8, xf),
        u("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: b
        }, [
          g.value === 1 ? (_(), Ne(Q(sc), { key: 0 })) : (_(), C("span", Cf, K(g.value) + "×", 1))
        ]),
        u("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: W[1] || (W[1] = (I) => T(0.5))
        }, [
          X(Q(fc))
        ], 8, $f),
        u("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (I) => n.value?.close())
        }, [
          X(Q(Vt))
        ])
      ]),
      u("div", Sf, [
        o.value.length > 1 ? (_(), C("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (I) => z(r.value - 1))
        }, [
          X(Q(cn))
        ])) : se("", !0),
        u("div", {
          ref_key: "stage",
          ref: s,
          class: je(["stage", { magnified: g.value > 1 }]),
          onWheel: W[5] || (W[5] = Te((I) => T(I.deltaY < 0 ? 0.5 : -0.5, I), ["prevent"])),
          onDblclick: W[6] || (W[6] = (I) => g.value === 1 ? T(1, I) : b()),
          onPointerdown: B,
          onPointermove: re,
          onLostpointercapture: q
        }, [
          p.value ? (_(), C("p", Mf, "图片无法加载")) : f.value ? (_(), C("img", {
            ref_key: "image",
            ref: l,
            key: f.value.url,
            src: f.value.url,
            alt: f.value.label,
            draggable: "false",
            style: Be({ transform: "translate(" + x.value + "px," + D.value + "px) scale(" + g.value + ")" }),
            onError: W[4] || (W[4] = (I) => p.value = !0)
          }, null, 44, Tf)) : se("", !0)
        ], 34),
        o.value.length > 1 ? (_(), C("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (I) => z(r.value + 1))
        }, [
          X(Q(dn))
        ])) : se("", !0)
      ]),
      o.value.length > 1 ? (_(), C("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (_(!0), C(fe, null, Re(o.value, (I, $) => (_(), C("button", {
          key: $,
          "aria-current": r.value === $,
          onClick: (ie) => z($)
        }, [
          u("img", {
            src: I.thumb,
            alt: I.label,
            loading: "lazy"
          }, null, 8, Af)
        ], 8, Ef))), 128))
      ], 512)) : se("", !0)
    ], 544));
  }
}), Pf = { class: "impHead" }, Of = { key: 0 }, If = { key: 1 }, Rf = { key: 2 }, jf = { key: 3 }, Df = { key: 4 }, Ff = { key: 5 }, Nf = ["disabled"], Vf = { class: "impBody" }, Hf = { class: "impChoices" }, Bf = { class: "impIcon" }, qf = { class: "impIcon" }, zf = { class: "impIcon" }, Wf = {
  key: 0,
  class: "impError",
  role: "alert"
}, Uf = { class: "impProgress" }, Kf = { class: "impProgressTop" }, Gf = { class: "impBar" }, Yf = {
  key: 0,
  class: "impCurrentName"
}, Jf = { class: "impRows" }, Xf = { class: "impRowMain" }, Zf = {
  key: 0,
  class: "impBadge"
}, Qf = {
  key: 1,
  class: "impBadge warn"
}, ep = { class: "impSummary" }, tp = { key: 0 }, np = { key: 1 }, sp = {
  key: 2,
  class: "impCheck"
}, lp = { class: "impRows" }, ip = ["onUpdate:modelValue", "aria-label"], op = { class: "impRowMain" }, rp = { class: "impPath" }, ap = {
  key: 0,
  class: "impError"
}, up = { class: "impFoot" }, cp = ["disabled"], dp = ["disabled"], fp = { class: "impProgress" }, pp = { class: "impProgressTop" }, hp = { class: "impBar" }, vp = { class: "impGameMeta" }, gp = { class: "impForm" }, mp = { class: "impCover" }, yp = { class: "impPreview" }, bp = ["src"], kp = { class: "impFields" }, wp = { class: "wide" }, _p = { class: "wide" }, xp = {
  key: 0,
  class: "impError",
  role: "alert"
}, Cp = { class: "impFoot" }, $p = ["disabled"], Sp = ["disabled"], Mp = ["disabled"], Tp = { class: "impProgress" }, Ep = { class: "impProgressTop" }, Ap = { class: "impBar" }, Lp = { class: "impLead" }, Pp = { class: "impDone" }, Op = { class: "impDoneIcon" }, Ip = { key: 0 }, Rp = { key: 1 }, jp = /* @__PURE__ */ Lt({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ te(), l = /* @__PURE__ */ te(), i = /* @__PURE__ */ te("choose"), o = /* @__PURE__ */ te("batch"), r = /* @__PURE__ */ te(""), a = /* @__PURE__ */ te([]), p = /* @__PURE__ */ te(0), f = /* @__PURE__ */ te(""), g = /* @__PURE__ */ te(""), x = /* @__PURE__ */ te(!1), D = /* @__PURE__ */ te(0), O = /* @__PURE__ */ te(0), j = /* @__PURE__ */ te(0), b = /* @__PURE__ */ te(!1), F = /* @__PURE__ */ te(""), T = /* @__PURE__ */ te(0), B = /* @__PURE__ */ te(0), q = /* @__PURE__ */ te("");
    let re = 0;
    const z = /* @__PURE__ */ ws({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), J = /* @__PURE__ */ te(null), N = be(() => a.value.filter((w) => w.state === "ready")), S = be(() => a.value.filter((w) => w.state === "ready" && w.included)), W = be(() => a.value.filter((w) => w.state === "ready" && w.included)), I = be(() => W.value[T.value]), $ = be(() => a.value.filter((w) => w.state === "existing").length), ie = be(() => a.value.filter((w) => w.state === "error").length), ue = be(() => a.value.length ? Math.round(p.value / a.value.length * 100) : 0), Z = be(() => S.value.length ? Math.round(B.value / S.value.length * 100) : 0);
    function Y() {
      re++, i.value = "choose", o.value = "batch", r.value = "", a.value = [], p.value = 0, f.value = "", g.value = "", x.value = !1, D.value = 0, O.value = 0, j.value = 0, b.value = !1, F.value = "", T.value = 0, B.value = 0, q.value = "", y();
    }
    function G() {
      Y(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function P(w, c) {
      const m = await fetch("/api/import/" + w, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) }), d = await m.json().catch(() => ({ error: "请求失败" }));
      if (!m.ok) throw Error(d.error || "请求失败");
      return d;
    }
    const M = (w) => [...new Set(w.split(/[\n,，、]/).map((c) => c.trim()).filter(Boolean))];
    async function H(w) {
      if (n.desktop) {
        g.value = "";
        try {
          const c = await P("pick", { mode: w });
          if (!c.path) return;
          if (w === "root") {
            const m = await P("scan", { folder: c.path });
            if (!m.items.length) {
              g.value = m.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = m.root, a.value = m.items.map((d) => ({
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
            o.value = "single", r.value = "", a.value = [{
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
          await ne();
        } catch (c) {
          g.value = c.message || String(c);
        }
      }
    }
    async function ne() {
      i.value = "probing", p.value = 0, f.value = "", g.value = "";
      const w = ++re, c = a.value;
      for (let m = 0; m < c.length; m++) {
        if (w !== re) return;
        const d = c[m];
        if (d.state === "existing") {
          p.value = m + 1;
          continue;
        }
        f.value = d.name || d.path;
        try {
          const V = await P("probe", { path: d.path });
          if (w !== re) return;
          Object.assign(d, V), d.state = V.registered ? "existing" : "ready", d.included = !V.registered && (!!V.exe || o.value === "single");
        } catch (V) {
          if (w !== re) return;
          d.state = "error", d.error = V.message, d.included = !1;
        }
        p.value = m + 1;
      }
      w === re && (f.value = "", o.value === "single" && c[0]?.state === "ready" ? De() : i.value = "detected");
    }
    function ae() {
      re++, i.value = "choose", a.value = [], p.value = 0, f.value = "";
    }
    function _e(w) {
      N.value.forEach((c) => c.included = w);
    }
    function De() {
      W.value.length && (T.value = 0, Fe(), q.value = "", i.value = "review");
    }
    function Fe() {
      const w = I.value;
      w && (z.title_cn = w.title_cn || w.name, z.title_jp = w.title_jp || "", z.dev = "", z.release = "", z.genres = "", z.desc = "", q.value = "", y());
    }
    function le() {
      if (T.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      T.value++, Fe();
    }
    function E() {
      x.value || (O.value++, le());
    }
    function Se() {
      const w = { title_cn: z.title_cn.trim() };
      z.title_jp.trim() && (w.title_jp = z.title_jp.trim()), z.dev.trim() && (w.dev = z.dev.trim()), z.release.trim() && (w.release = z.release.trim()), z.desc.trim() && (w.desc = z.desc.trim());
      const c = M(z.genres);
      return c.length && (w.genres = c), w;
    }
    async function oe() {
      const w = I.value;
      if (!(!w || x.value)) {
        if (!z.title_cn.trim()) {
          q.value = "请填写收藏标题";
          return;
        }
        x.value = !0, q.value = "";
        try {
          const c = await P("confirm", {
            path: w.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Se(),
            cover: J.value?.base64 || null
          });
          D.value++, b.value = !0, F.value = c.id, x.value = !1, le();
        } catch (c) {
          q.value = c.message || "导入失败", x.value = !1;
        }
      }
    }
    async function de() {
      const w = S.value;
      if (!w.length) return;
      i.value = "importing", B.value = 0, q.value = "", x.value = !0;
      let c = "";
      for (const m of w) {
        try {
          const d = await P("confirm", { path: m.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          D.value++, b.value = !0, c || (c = d.id);
        } catch {
          j.value++;
        }
        B.value++;
      }
      x.value = !1, F.value = c, i.value = "done";
    }
    function v(w) {
      const c = w.target, m = c.files?.[0];
      if (!m) return;
      if (m.size > 8 * 1024 * 1024) {
        q.value = "封面请小于 8 MB", c.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(m.type)) {
        q.value = "请选择 PNG、JPEG 或 WebP 图片", c.value = "";
        return;
      }
      const d = new FileReader();
      d.onerror = () => {
        q.value = "读取封面失败";
      }, d.onload = () => {
        const V = String(d.result);
        J.value = { base64: V.split(",")[1], url: V, name: m.name }, q.value = "";
      }, d.readAsDataURL(m), c.value = "";
    }
    function y() {
      J.value = null, l.value && (l.value.value = "");
    }
    function L() {
      if (x.value) return;
      const w = b.value;
      Y(), b.value = w;
    }
    function U() {
      s.value?.close();
    }
    function h() {
      b.value && (b.value = !1, window.dispatchEvent(new CustomEvent("vault-imported", { detail: D.value === 1 ? F.value : null })));
    }
    function k(w) {
      w.target !== s.value || x.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function R(w) {
      return w >= 1024 ? (w / 1024).toFixed(1) + " GB" : w.toFixed(w >= 100 ? 0 : 1) + " MB";
    }
    function A(w) {
      return w.folder || w.path;
    }
    return t({ open: G }), (w, c) => (_(), C("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: h,
      onClick: k
    }, [
      u("div", Pf, [
        u("div", null, [
          c[14] || (c[14] = u("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (_(), C("small", Of, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (_(), C("small", If, "选择要加入收藏的作品")) : i.value === "review" ? (_(), C("small", Rf, "确认作品资料，可只填标题")) : i.value === "importing" ? (_(), C("small", jf, "正在写入收藏")) : i.value === "done" ? (_(), C("small", Df, "导入完成")) : (_(), C("small", Ff, "目录只读，资料保存在 GameVault"))
        ]),
        u("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: x.value,
          onClick: c[0] || (c[0] = (m) => s.value?.close())
        }, [
          X(Q(Vt))
        ], 8, Nf)
      ]),
      u("div", Vf, [
        i.value === "choose" ? (_(), C(fe, { key: 0 }, [
          c[18] || (c[18] = u("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          u("div", Hf, [
            u("button", {
              type: "button",
              class: "impChoice primary",
              onClick: c[1] || (c[1] = (m) => H("root"))
            }, [
              u("span", Bf, [
                X(Q(Wu))
              ]),
              c[15] || (c[15] = u("span", null, [
                u("strong", null, "批量导入"),
                u("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              X(Q(zs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: c[2] || (c[2] = (m) => H("folder"))
            }, [
              u("span", qf, [
                X(Q(Uo))
              ]),
              c[16] || (c[16] = u("span", null, [
                u("strong", null, "选择单个游戏文件夹"),
                u("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              X(Q(zs))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: c[3] || (c[3] = (m) => H("exe"))
            }, [
              u("span", zf, [
                X(Q(zu))
              ]),
              c[17] || (c[17] = u("span", null, [
                u("strong", null, "选择 exe 可执行文件"),
                u("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              X(Q(zs))
            ])
          ]),
          g.value ? (_(), C("p", Wf, K(g.value), 1)) : se("", !0)
        ], 64)) : i.value === "probing" ? (_(), C(fe, { key: 1 }, [
          u("div", Uf, [
            u("div", Kf, [
              u("span", null, "正在识别" + K(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              u("b", null, K(p.value) + " / " + K(a.value.length), 1)
            ]),
            u("div", Gf, [
              u("i", {
                style: Be({ width: ue.value + "%" })
              }, null, 4)
            ]),
            f.value ? (_(), C("p", Yf, [
              X(Q(pi), { class: "spin" }),
              u("span", null, K(f.value), 1)
            ])) : se("", !0)
          ]),
          u("div", Jf, [
            (_(!0), C(fe, null, Re(a.value, (m) => (_(), C("div", {
              key: m.path,
              class: je(["impRow", m.state])
            }, [
              u("div", Xf, [
                u("strong", null, K(m.name || m.path), 1),
                u("small", null, K(m.state === "pending" ? "等待识别" : m.state === "existing" ? "已在收藏" : m.state === "error" ? "识别失败" : (m.exe_name || "未找到主程序") + (m.size_mb ? " · " + R(m.size_mb) : "")), 1)
              ]),
              m.state === "existing" ? (_(), C("span", Zf, "已有")) : m.state === "error" ? (_(), C("span", Qf, "失败")) : se("", !0)
            ], 2))), 128))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: ae
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (_(), C(fe, { key: 2 }, [
          u("div", ep, [
            u("span", null, [
              u("b", null, K(a.value.length), 1),
              c[19] || (c[19] = he(" 个文件夹", -1))
            ]),
            u("span", null, [
              u("b", null, K(N.value.length), 1),
              c[20] || (c[20] = he(" 部待确认", -1))
            ]),
            $.value ? (_(), C("span", tp, [
              u("b", null, K($.value), 1),
              c[21] || (c[21] = he(" 部已在收藏", -1))
            ])) : se("", !0),
            ie.value ? (_(), C("span", np, [
              u("b", null, K(ie.value), 1),
              c[22] || (c[22] = he(" 个失败", -1))
            ])) : se("", !0),
            o.value === "batch" && N.value.length ? (_(), C("span", sp, [
              u("button", {
                type: "button",
                onClick: c[4] || (c[4] = (m) => _e(!0))
              }, "全选"),
              u("button", {
                type: "button",
                onClick: c[5] || (c[5] = (m) => _e(!1))
              }, "全不选")
            ])) : se("", !0)
          ]),
          u("div", lp, [
            (_(!0), C(fe, null, Re(a.value, (m) => (_(), C("label", {
              key: m.path,
              class: je(["impRow", [m.state, { picked: m.included }]])
            }, [
              m.state === "ready" ? $t((_(), C("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (d) => m.included = d,
                "aria-label": "选择 " + m.name
              }, null, 8, ip)), [
                [$u, m.included]
              ]) : (_(), C("span", {
                key: 1,
                class: je(["impBadge", { warn: m.state === "error" }])
              }, K(m.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              u("div", op, [
                u("strong", null, K(m.title_cn || m.name), 1),
                u("small", null, K(m.title_jp ? m.title_jp + " · " : "") + K(m.exe_name || (m.state === "error" ? m.error : "未找到主程序")) + K(m.size_mb ? " · " + R(m.size_mb) : ""), 1),
                u("small", rp, K(A(m)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (_(), C("p", ap, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : se("", !0),
          u("div", up, [
            u("button", {
              type: "button",
              onClick: L
            }, "重新选择"),
            c[23] || (c[23] = u("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (_(), C("button", {
              key: 0,
              type: "button",
              disabled: !S.value.length,
              onClick: de
            }, "全部直接导入（" + K(S.value.length) + "）", 9, cp)) : se("", !0),
            u("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: De
            }, "逐个确认导入（" + K(W.value.length) + "）", 9, dp)
          ])
        ], 64)) : i.value === "review" && I.value ? (_(), C(fe, { key: 3 }, [
          u("div", fp, [
            u("div", pp, [
              c[24] || (c[24] = u("span", null, "逐个确认", -1)),
              u("b", null, K(T.value + 1) + " / " + K(W.value.length), 1)
            ]),
            u("div", hp, [
              u("i", {
                style: Be({ width: Math.round(T.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          u("div", vp, [
            u("strong", null, K(I.value.name), 1),
            u("small", null, K(A(I.value)), 1),
            u("small", null, K(I.value.exe_name ? "主程序 " + I.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + K(I.value.size_mb ? " · " + R(I.value.size_mb) : ""), 1)
          ]),
          u("div", gp, [
            u("div", mp, [
              u("div", yp, [
                J.value ? (_(), C("img", {
                  key: 0,
                  src: J.value.url,
                  alt: "封面预览"
                }, null, 8, bp)) : (_(), C(fe, { key: 1 }, [
                  X(Q(Yu)),
                  c[25] || (c[25] = u("span", null, "可选封面", -1))
                ], 64))
              ]),
              u("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: c[6] || (c[6] = (m) => l.value?.click())
              }, K(J.value ? "更换封面" : "选择封面"), 1),
              J.value ? (_(), C("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: y
              }, "移除")) : se("", !0),
              u("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: v
              }, null, 544),
              c[26] || (c[26] = u("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            u("div", kp, [
              u("label", null, [
                c[27] || (c[27] = he("收藏标题", -1)),
                $t(u("input", {
                  "onUpdate:modelValue": c[7] || (c[7] = (m) => z.title_cn = m),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [Kt, z.title_cn]
                ])
              ]),
              u("label", null, [
                c[28] || (c[28] = he("原文名", -1)),
                $t(u("input", {
                  "onUpdate:modelValue": c[8] || (c[8] = (m) => z.title_jp = m),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [Kt, z.title_jp]
                ])
              ]),
              u("label", null, [
                c[29] || (c[29] = he("开发商", -1)),
                $t(u("input", {
                  "onUpdate:modelValue": c[9] || (c[9] = (m) => z.dev = m),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [Kt, z.dev]
                ])
              ]),
              u("label", null, [
                c[30] || (c[30] = he("发售日期", -1)),
                $t(u("input", {
                  "onUpdate:modelValue": c[10] || (c[10] = (m) => z.release = m),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [Kt, z.release]
                ])
              ]),
              u("label", wp, [
                c[31] || (c[31] = he("类型", -1)),
                $t(u("input", {
                  "onUpdate:modelValue": c[11] || (c[11] = (m) => z.genres = m),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [Kt, z.genres]
                ])
              ]),
              u("label", _p, [
                c[32] || (c[32] = he("作品简介", -1)),
                $t(u("textarea", {
                  "onUpdate:modelValue": c[12] || (c[12] = (m) => z.desc = m),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [Kt, z.desc]
                ])
              ])
            ])
          ]),
          q.value ? (_(), C("p", xp, K(q.value), 1)) : se("", !0),
          u("div", Cp, [
            u("button", {
              type: "button",
              disabled: x.value,
              onClick: E
            }, "跳过这部", 8, $p),
            c[33] || (c[33] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "impGhost",
              disabled: x.value,
              onClick: c[13] || (c[13] = (m) => i.value = "detected")
            }, "返回列表", 8, Sp),
            u("button", {
              type: "button",
              class: "accent",
              disabled: x.value,
              onClick: oe
            }, K(x.value ? "导入中…" : "确认并导入"), 9, Mp)
          ])
        ], 64)) : i.value === "importing" ? (_(), C(fe, { key: 4 }, [
          u("div", Tp, [
            u("div", Ep, [
              c[34] || (c[34] = u("span", null, "正在导入收藏", -1)),
              u("b", null, K(B.value) + " / " + K(S.value.length), 1)
            ]),
            u("div", Ap, [
              u("i", {
                style: Be({ width: Z.value + "%" })
              }, null, 4)
            ])
          ]),
          u("p", Lp, [
            X(Q(pi), { class: "spin" }),
            c[35] || (c[35] = he(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (_(), C(fe, { key: 5 }, [
          u("div", Pp, [
            u("span", Op, [
              X(Q(An))
            ]),
            u("h3", null, "已导入 " + K(D.value) + " 部作品", 1),
            O.value || j.value ? (_(), C("p", Ip, "跳过 " + K(O.value) + " 部" + K(j.value ? "，失败 " + j.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (_(), C("p", Rp, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: L
            }, "继续导入"),
            c[36] || (c[36] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "accent",
              onClick: U
            }, "完成")
          ])
        ], 64)) : se("", !0)
      ])
    ], 544));
  }
}), Yo = matchMedia("(prefers-reduced-motion: reduce)"), Jo = () => !Yo.matches && !document.documentElement.classList.contains("masked"), Us = /* @__PURE__ */ new WeakMap();
function Dp(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Us.has(e)) return Us.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), p = Math.max(...a), f = (p - Math.min(...a)) * s[r + 3];
    p < 45 || !f || (i += f, a.forEach((g, x) => l[x] += f * g));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Us.set(e, o), o;
}
function Fp(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!Jo() || i.pointerType === "touch") return l();
    const o = i.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return l();
    if (n !== r) {
      l(), n = r;
      const a = Dp(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), p = (x) => Math.min(1, Math.max(0, x)), f = p((i.clientX - a.left) / a.width), g = p((i.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), r.style.setProperty("--tiltY", (f - 0.5) * 6 + "deg"), r.style.setProperty("--spot", f * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), Yo.addEventListener("change", l);
}
let yn;
function hi(e, t, n = !1) {
  const s = !!yn;
  if (yn?.(), s || !Jo() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const a = l.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const p = l.naturalWidth / l.naturalHeight, f = (q) => Math.min(q.width, q.height * p), g = f(a) / f(o);
  if (!Number.isFinite(g) || !g) return;
  const x = a.left + a.width / 2 - o.left - o.width / 2, D = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const q = l.cloneNode();
    q.alt = "", q.loading = "eager", i.after(q), i.decode().then(() => q.remove(), () => q.remove());
  }
  const O = (i.naturalWidth ? i : l).cloneNode();
  O.decoding = "sync", O.className = "flyingCover", O.alt = "", O.loading = "eager", Object.assign(O.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(O);
  const j = [{ transform: "translate(" + x + "px," + D + "px) scale(" + g + ")" }, { transform: "none" }], b = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, F = O.animate(n ? j.reverse() : j, b);
  r.classList.add("landing");
  const T = n ? l : i.parentElement;
  T.style.visibility = "hidden";
  function B() {
    yn === B && (yn = null, T.style.removeProperty("visibility"), O.remove(), r.classList.remove("landing"), window.removeEventListener("resize", B), t.removeEventListener("scroll", B), t.removeEventListener("close", B));
  }
  yn = B, window.addEventListener("resize", B), n || (t.addEventListener("scroll", B), t.addEventListener("close", B)), F.finished.then(B, B);
}
const vi = (e) => document.getElementById(e), Xo = {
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
}, Zo = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), gi = [...Zo], mi = Object.keys(Xo).filter((e) => !Zo.has(e)), yi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, bi = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Np = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Ks = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Vp({ api: e, esc: t, series: n, meta: s, studios: l, href: i, refresh: o }) {
  const r = vi("editor");
  function a(p = null, f = !1) {
    const g = { ...p, aliases: p?.own_aliases || [], developers: p?.developers || [p?.dev || ""], publishers: p?.publishers || [p?.publisher || ""] }, x = (N, S) => '<option value="">未指定</option>' + N.map(([W, I]) => '<option value="' + t(W) + '" ' + (W === S ? "selected" : "") + ">" + t(I) + "</option>").join(""), D = (N, S) => N === "series_id" ? '<select name="series_id">' + x(n.map((W) => [W.id, W.name || W.id]), S) + "</select>" : N === "lookup_id" ? '<select name="lookup_id">' + x(s.lookup_ids.map((W) => [W, W]), S) + "</select>" : bi.has(N) || ["desc", "notes"].includes(N) ? '<textarea rows="' + (N === "desc" ? 4 : 2) + '" name="' + N + '">' + t(Array.isArray(S) ? S.join(`
`) : S) + "</textarea>" : '<input name="' + N + '" value="' + t(S) + '" ' + (N === "title_cn" ? "required" : "") + ">", O = (N) => '<div><label for="edit-' + N + '">' + Xo[N] + "</label>" + D(N, g[N]).replace(" name=", ' id="edit-' + N + '" name=') + "</div>";
    let j = p?.assets?.cover ? "/img?id=" + encodeURIComponent(p.id) + "&f=" + encodeURIComponent(p.assets.cover) : "";
    r.innerHTML = '<form><div class="row"><h2>' + (p ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + gi.map(O).join("") + "</div></div>" + (p ? '<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div><div class="galleryGrid"></div><input type="file" hidden id="replaceShot" accept="image/png,image/jpeg,image/webp"><small>拖动调整顺序。图片操作立即保存，可撤销；移出画廊会保留已设为封面的图片。</small></div>' : "") + '<details class="extra"><summary>更多字段</summary><div class="formGrid">' + mi.map(O).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(yi).map(([N, S]) => "<label>" + S + '<input type="url" name="url-' + N + '" value="' + t(p?.links?.[N]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const b = r.querySelector("form"), F = b.elements.cover, T = b.querySelector(".preview"), B = b.querySelector(".revert");
    function q(N) {
      if (T.textContent = "暂无封面", !N) return;
      const S = new Image();
      S.alt = "封面预览", S.src = N, T.replaceChildren(S);
    }
    if (q(j), B.onclick = () => {
      F.value = "", B.hidden = !0, b.querySelector("output").textContent = "", q(j);
    }, F.onchange = async () => {
      const N = F.files[0];
      if (!N) return B.click();
      try {
        const S = await Ks(N);
        if (F.files[0] !== N) return;
        q("data:" + N.type + ";base64," + S), B.hidden = !1, b.querySelector("output").textContent = "";
      } catch (S) {
        B.click(), b.querySelector("output").textContent = S.message;
      }
    }, p && b.querySelector(".galleryEdit")) {
      let G = function(M, H) {
        const ne = [...$.shots];
        M === H || M < 0 || M >= ne.length || H < 0 || H >= ne.length || (ne.splice(H, 0, ne.splice(M, 1)[0]), Y({ order: ne }));
      }, P = function() {
        S.innerHTML = ($.shots || []).map((M, H) => '<figure draggable="true" data-index="' + H + '"><img draggable="false" loading="lazy" alt="截图 ' + (H + 1) + '" src="' + t(Z(M)) + '"><figcaption><button type="button" data-act="cover" ' + ($.cover === M ? "disabled>当前封面" : ">设为封面") + '</button><button type="button" data-act="replace">替换</button><button type="button" data-act="remove">移出</button></figcaption><div class="moveShot"><button type="button" aria-label="前移" data-act="left" ' + (H ? "" : "disabled") + '>←</button><button type="button" aria-label="后移" data-act="right" ' + (H === $.shots.length - 1 ? "disabled" : "") + ">→</button></div></figure>").join("");
      };
      var z = G, J = P;
      const N = b.querySelector("output"), S = b.querySelector(".galleryGrid"), W = b.querySelector("#replaceShot");
      let I = p.revision, $ = p.assets || {}, ie, ue;
      const Z = (M) => "/img?id=" + encodeURIComponent(p.id) + "&f=" + encodeURIComponent(M) + "&v=" + I, Y = async (M) => {
        if (!b.dataset.writing) {
          b.dataset.writing = "1", N.textContent = "正在保存…";
          try {
            const H = await e("gallery", { id: p.id, expected: I, ...M });
            I = H.revision, $ = H.assets, p = { ...p, revision: I, assets: $ }, j = $.cover ? Z($.cover) : "", (M.cover || !F.files.length) && B.click(), P(), N.textContent = "图片已保存", window.dispatchEvent(new Event("vault-changed"));
          } catch (H) {
            N.textContent = H.message;
          } finally {
            delete b.dataset.writing;
          }
        }
      };
      P(), S.onclick = (M) => {
        const H = M.target.closest("button")?.dataset.act;
        if (!H) return;
        const ne = Number(M.target.closest("figure").dataset.index), ae = $.shots[ne];
        H === "cover" && Y({ cover: ae }), H === "remove" && confirm("从画廊移出这张截图？") && Y({ remove: [ae] }), H === "replace" && (ie = ae, W.click()), (H === "left" || H === "right") && G(ne, ne + (H === "left" ? -1 : 1));
      }, S.ondragstart = (M) => {
        ue = Number(M.target.closest("figure").dataset.index), M.dataTransfer.setData("text/plain", String(ue));
      }, S.ondragend = () => {
        ue = null;
      }, S.ondragover = (M) => {
        ue != null && M.preventDefault();
      }, S.ondrop = (M) => {
        M.preventDefault();
        const H = M.target.closest("figure");
        ue != null && H && G(ue, Number(H.dataset.index));
      }, W.onchange = b.querySelector("#galleryAdd").onchange = async (M) => {
        const H = Array.from(M.target.files);
        if (M.target.value = "", !!H.length)
          try {
            if (H.length > 16 || H.reduce((ae, _e) => ae + _e.size, 0) > 44e6) throw Error("请分批添加，每批最多 16 张、总计 44 MB");
            const ne = await Promise.all(H.map(Ks));
            await Y(M.target === W ? { add: ne, replace: ie } : { add: ne });
          } catch (ne) {
            N.textContent = ne.message;
          }
      };
    }
    const re = new FormData(b);
    b.onsubmit = async (N) => {
      if (N.preventDefault(), b.dataset.writing) return;
      const S = b.querySelector(".accent");
      S.disabled = !0;
      const W = new FormData(b), I = {};
      try {
        for (const Z of [...gi, ...mi]) {
          const Y = W.get(Z).trim();
          Y !== re.get(Z).trim() && (I[Z] = bi.has(Z) ? Np(Y) : Y);
        }
        if ("developers" in I) {
          I.dev = I.developers.join(", "), I.studio_id = null;
          const Z = I.developers[0], Y = l.filter((G) => !G.id.startsWith("name-") && Z && [G.id, G.name_cn, G.name_jp, ...G.aliases || []].includes(Z));
          Y.length === 1 && (I.studio_id = Y[0].id);
        }
        "publishers" in I && (I.publisher = I.publishers.join(", "));
        for (const Z of Object.keys(yi)) {
          const Y = "url-" + Z;
          re.get(Y) !== W.get(Y) && ((I.links ??= {})[Z] = W.get(Y).trim());
        }
        const $ = W.get("cover"), ie = await e("card", {
          action: p ? "edit" : "create",
          id: p?.id,
          expected: p?.revision,
          patch: I,
          cover: $.size ? await Ks($) : null
        });
        r.close(), await o(!0);
        const ue = i("game", ie.id);
        location.hash !== ue && (location.hash = ue);
      } catch ($) {
        b.querySelector("output").textContent = $.message, S.disabled = !1;
      }
    }, r.showModal(), r.scrollTop = 0, f && b.querySelector(".galleryEdit")?.scrollIntoView({ block: "start" });
  }
  return vi("addCard").onclick = () => a(), a;
}
const Gs = new URLSearchParams(location.search).has("desktop"), Le = (e) => document.getElementById(e), Zn = encodeURIComponent, Ce = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), lt = (e, t) => (e || []).map(t).join(""), Hp = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${Ce(e)}">${Ce(t)} ↗</a>` : "";
async function dt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Bp(e) {
  const t = () => Promise.all("cards studios series groups meta".split(" ").map((h) => dt(h)));
  let n = (await dt("changes").catch(() => null))?.stamp, [s, l, i, o, r] = await t(), a = (h) => new Map(h.map((k) => [k.id, k])), p = a(s), f = a(l);
  const g = (h) => h.name_cn || h.name || h.name_jp || h.title_cn || h.id, x = (h) => f.get(h.studio_id), D = (h) => x(h) ? g(x(h)) : h.dev, O = (h, k) => "#/" + h + "/" + Zn(k), j = Vp({ api: dt, esc: Ce, series: i, meta: r, studios: l, href: O, refresh: H }), b = (h, k, R) => "/" + (R ? "thumb" : "img") + "?id=" + Zn(h.id) + "&f=" + Zn(k) + "&v=" + Zn(h.revision || n), F = (h, k = !0) => h?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${Ce(g(h))}" src="${b(h, k ? h.thumbs.cover : h.assets.cover, k)}">` : "", T = Le("search"), B = Le("grid"), q = Le("detail"), re = Le("options");
  let z = "", J = "", N = "#/", S = [], W = 0, I;
  Fp(B);
  let $ = [], ie, ue;
  function Z() {
    const h = new Set($.filter((A) => A.checked).map((A) => JSON.stringify([A.name, A.value]))), k = r.facets;
    ue = l.filter((A) => !A.id.startsWith("name-"));
    const R = { 状态: ["收藏中", "全部", "待确认"], 语言: k.langs, 平台: k.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: k.genres, 厂商: ue.map((A) => A.id) };
    re.innerHTML = lt(Object.entries(R), ([A, w]) => `<h3>${A}</h3>` + lt(w, (c, m) => `<label><input type="${["状态", "评分"].includes(A) ? "radio" : "checkbox"}" name="${A}" value="${Ce(c)}" ${A === "状态" && !m ? "checked" : ""}>${Ce(A === "厂商" ? g(f.get(c)) + " · " + f.get(c).card_count : c)}</label>`)), $ = [...re.querySelectorAll("input")], ie = $[0];
    for (const A of $) h.has(JSON.stringify([A.name, A.value])) && (A.checked = !0);
  }
  Z();
  const Y = (h) => h.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), G = (h) => Y(JSON.stringify(h)).includes(Y(T.value));
  e.saveSort || (Le("sort").selectedIndex = Number(localStorage.wallSort) || 0);
  let P = Promise.resolve();
  const M = () => document.querySelector("#editor[open],#zoom[open],.firmEditor[open],.shelf[open],.importer[open]");
  function H(h = !1) {
    const k = P.then(async () => {
      if (!h && M()) return;
      const R = (await dt("changes").catch(() => null))?.stamp;
      if (!h && (!R || R === n)) return;
      const [A, w, c, m, d] = await t();
      if (!h && M()) return;
      s = A, l.splice(0, l.length, ...w), i.splice(0, i.length, ...c), o = m, Object.assign(r, d), p = a(s), f = a(l), n = R;
      const V = window.scrollY;
      if (Z(), _e(), window.scrollTo(0, V), q.open && I) {
        const ee = q.scrollTop, pe = W, me = p.get(I.id);
        me ? (v(me), De(pe), q.scrollTop = ee) : q.close();
      }
    });
    return P = k.catch(() => {
    }), k;
  }
  const ne = () => {
    document.hidden || H().catch(() => {
    });
  };
  n !== void 0 && (setInterval(ne, 4e3), window.addEventListener("focus", ne), document.addEventListener("visibilitychange", ne), window.addEventListener("vault-changed", ne), document.addEventListener("close", ne, !0), window.addEventListener("vault-imported", async (h) => {
    await H(!0), h.detail && (location.hash = O("game", h.detail));
  })), Le("refresh").onclick = async () => {
    n !== void 0 && await dt("refresh", {}), await H(!0);
  };
  function ae() {
    $.forEach((h) => h.checked = h === ie), T.value = "", Le("sort").selectedIndex = 0, _e();
  }
  function _e() {
    const h = { studios: ue, series: J ? null : i, groups: o }[z], k = a({ studio: l, series: i, group: o }[z] || []).get(J);
    e.firm.value = z === "studio" ? k : null, e.page.value = { route: z, title: k ? g(k) : { studios: "厂商", series: "系列", groups: "分组" }[z] || "我的收藏", list: !!h, homepage: /^https?:\/\//i.test(k?.homepage) ? k.homepage : "" };
    const R = (d, V = D(d)) => ({
      id: d.id,
      url: O("game", d.id),
      title: g(d),
      original: d.title_jp,
      dev: V,
      year: String(d.release || "").match(/^[0-9]{4}/)?.[0],
      ratio: d.cover_ratio,
      shots: (d.assets?.shots || []).map((ee) => b(d, ee, !1)),
      cover: d.assets?.cover ? b(d, d.thumbs.cover, !0) : null,
      art: d.assets?.cover ? b(d, d.assets.cover, !1) : null
    });
    if (e.collection.value = s.filter((d) => !d.archived && !d.duplicate_of && d.status !== "ignored").map((d) => R(d)), h) {
      e.items.value = h.filter((d) => G(d)).map((d) => {
        const V = d.works || d.ids;
        return {
          id: d.id,
          title: g(d),
          url: O({ studios: "studio", series: "series", groups: "group" }[z], d.id),
          count: V.length,
          color: d.color,
          homepage: /^https?:\/\//i.test(d.homepage) ? d.homepage : null,
          roles: d.roles ? "开发 " + (d.roles.developer?.length || 0) + " · 发行 " + (d.roles.publisher?.length || 0) : d.type,
          pictures: V.map((ee) => p.get(ee)).filter((ee) => ee?.assets?.cover).slice(0, 4).map((ee) => b(ee, ee.thumbs.cover, !0))
        };
      });
      return;
    }
    const A = $.filter((d) => d.checked && d !== $[0]);
    e.filters.value = A.map((d) => ({ index: $.indexOf(d), label: d.parentNode.textContent }));
    const w = (d, V) => A.some((ee) => ee.name === d && ee.value === V), c = (d, V) => !A.some((ee) => ee.name === d) || A.some((ee) => ee.name === d && V?.includes(ee.value));
    S = s.filter((d) => !d.archived && (!J || (k?.works || k?.ids || []).includes(d.id)) && (w("状态", "全部") || (w("状态", "待确认") ? !["verified", "ignored"].includes(d.status) : d.status !== "ignored")) && (!d.duplicate_of || w("其他", "显示重复副本")) && G([d.id, d.title_cn, d.title_jp, d.aliases, d.dev, x(d)?.aliases, D(d), d.genres, d.publisher, d.developers, d.publishers, d.notes, d.lookup, d.clues, d.links_norm]) && c("厂商", d.companies?.map((V) => V.id) || [d.studio_id]) && c("语言", d.langs) && c("平台", d.platforms_norm) && c("类型", d.genres) && (!w("其他", "有 DLC") || d.dlcs?.length) && (!w("其他", "可更新") || d.update_available) && (!w("其他", "有本地副本") || d.copies.some((V) => V.folder_ok)) && (!w("其他", "已分组") || o.some((V) => V.ids.includes(d.id))) && (d.rating || 0) >= (w("评分", "≥4") ? 4 : w("评分", "≥3") ? 3 : 0));
    const m = [null, (d, V) => V.rating - d.rating, (d, V) => String(V.release || "").localeCompare(d.release || ""), (d, V) => g(d).localeCompare(g(V), "zh"), (d, V) => String(V.updated).localeCompare(d.updated), (d, V) => V.size_mb - d.size_mb][Le("sort").selectedIndex];
    if (m && S.sort(m), !z) {
      const d = new Map(e.pinned().map((V, ee) => [V, ee]));
      S.sort((V, ee) => (d.get(V.id) ?? 1 / 0) - (d.get(ee.id) ?? 1 / 0));
    }
    e.empty.value = !s.length, e.items.value = S.map((d) => R(d, z === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([V]) => k?.roles?.[V]?.includes(d.id)).map(([, V]) => V).join(" · ") : D(d)));
  }
  function De(h) {
    const k = I.assets?.shots || [];
    k.length && (W = (h + k.length) % k.length, Le("shot").innerHTML = `<img alt="截图 ${W + 1}" src="${b(I, k[W])}">`, Le("shotPosition").textContent = W + 1 + " / " + k.length, [...Le("film").children].forEach((R, A) => R.classList.toggle("active", A === W)), Le("film").scrollLeft = Le("film").children[W].offsetLeft - Le("film").children[0].offsetLeft);
  }
  function Fe() {
    Le("members").innerHTML = lt(o, (h) => `<label><input type="checkbox" data-group="${Ce(h.id)}" ${h.ids.includes(I.id) ? "checked" : ""}>${Ce(h.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function le(h, k, R) {
    const A = h.companies?.filter((w) => w.role === k && f.has(w.id)) || [];
    return A.length ? '<div class="company">' + R + "　" + lt(A, (w) => w.id.startsWith("name-") ? `<span>${Ce(g(f.get(w.id)))}</span>` : `<a href="${O("studio", w.id)}">${f.get(w.id).logo ? `<img alt="" src="data:image/png;base64,${Ce(f.get(w.id).logo)}">` : ""}${Ce(g(f.get(w.id)))}</a>`) + "</div>" : "";
  }
  function E(h) {
    try {
      const k = new URL(h).hostname.replace(/^www[.]/, ""), [R, A, w] = k === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : k === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : k.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [k, "↗", "web"];
      return /^https?:/.test(h) ? `<a class="platform ${w}" title="${Ce(k)}" href="${Ce(h)}" target="_blank" rel="noopener noreferrer"><b>${A}</b>${R}</a>` : "";
    } catch {
      return "";
    }
  }
  function Se(h) {
    const k = lt([...new Set(Object.values(h.links_norm || {}))], E);
    return k ? '<h3>作品出处</h3><div class="tools">' + k + "</div>" : "";
  }
  function oe(h) {
    const { assets: k, thumbs: R } = I, A = k.cover ? 1 : 0, w = (m, d, V) => ({ url: b(I, m), thumb: b(I, d, !0), label: V }), c = (k.shots || []).map((m, d) => w(m, R.shots[d], "截图 " + (d + 1)));
    A && c.unshift(w(k.cover, R.cover, "封面")), c.length && e.viewer.open(g(I), c, h ? 0 : W + A, (m) => {
      m >= A && De(m - A);
    });
  }
  let de;
  function v(h) {
    const k = !q.open;
    k && (de = { y: scrollY, link: [...B.querySelectorAll(".game")].find((d) => d.hash === location.hash) });
    const R = S.indexOf(h);
    I = h;
    const A = s.filter((d) => d !== h && (d.duplicate_of || d.id) === (h.duplicate_of || h.id)), w = h.archived ? -1 : h.copies.findIndex((d) => d.exe_ok), c = h.series_id ? s.filter((d) => d.id !== h.id && d.series_id === h.series_id && !d.archived && !d.duplicate_of && d.status !== "ignored") : [], m = F(h, !1);
    q.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${R >= 0 && S.length > 1 ? R + 1 + " / " + S.length : ""}</span><button id="editCard">编辑资料</button>${e.shelf() && R >= 0 ? '<button id="shelfFromDetail">全屏浏览</button>' : ""}
    ${Gs || h.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Gs && !h.archived ? '<button id="bind">关联目录</button>' : ""}
    ${h.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${S.includes(h) && S.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${m ? "" : "noCover"}"><div class="haze" aria-hidden="true">${m}</div>
    ${m ? '<button class="art" aria-label="放大封面">' + m + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${Ce([h.release, h.rating != null ? "★ " + h.rating : "", h.sales != null ? "销量 " + h.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${Ce(g(h))}</h1><p>${h.title_jp !== g(h) ? Ce(h.title_jp) : ""}</p>
    ${le(h, "developer", "开发商")}${le(h, "publisher", "发行商")}
    ${h.series_id ? `<a href="${O("series", h.series_id)}">查看系列 →</a>` : ""}
    <p>${lt([...h.langs || [], ...h.genres || []], (d) => '<span class="tag">' + Ce(d) + "</span>")}</p>
    <div class="tools">${w >= 0 ? `<button class="accent" data-run="launch" data-i="${w}">▶　启动游戏</button>` : ""}
    ${h.copies.some((d) => d.folder_ok) ? `<button data-run="folder" data-i="${h.copies.findIndex((d) => d.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${h.desc ? "<h3>作品简介</h3><p>" + Ce(h.desc) + "</p>" : ""}
  <div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small><button id="manageShots">管理图片</button></div>
  ${h.thumbs.shots.length ? `<button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${lt(h.thumbs.shots, (d, V) => `<button data-slide="${V}"><img loading="lazy" alt="第 ${V + 1} 张" src="${b(h, d, !0)}"></button>`)}</div>` : ""}
  <p>${Ce(h.notes)}</p>
  ${h.dlcs?.length ? "<h3>DLC · " + h.dlcs.length + "</h3>" : ""}
  ${lt(h.dlcs, (d) => `<p>${d.local ? "本地已有" : d.local === !1 ? "本地未收录" : "未知"} · ${Hp(d.link, d.title) || Ce(d.title)}</p>`)}</div>
  <div>${Se(h)}
  ${c.length ? "<h3>同系列收藏</h3>" + lt(c, (d) => `<a class="sibling" href="${O("game", d.id)}">${F(d)}<span>${Ce(g(d))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${h.copies.length ? `<details><summary>本地副本 · ${h.copies.length}　${Ce(h.version_local)}</summary>
  <p>最新 ${Ce(h.version_latest || "未知")} · ${h.update_available == null ? "更新未知" : h.update_available ? "可更新" : "无更新"}</p>
  ${lt(h.copies, (d, V) => `<article><p>${Ce(d.path)}<br>${Ce(d.exe || "未指定主程序")} · ${Ce(d.size_mb ?? "—")} MB · ${Ce(d.version || "版本未知")}</p>
  <button data-run="launch" data-i="${V}" ${d.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${V}" ${d.folder_ok ? "" : "disabled"}>打开目录</button><p>${d.folder_ok ? d.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${A.length ? "<h3>同作品其他副本</h3>" + lt(A, (d) => `<a href="${O("game", d.id)}">${Ce(d.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(q), Fe(), q.showModal(), De(0), q.scrollTop = 0, k && hi(de?.link, q);
  }
  function y() {
    const [h = "", k = ""] = location.hash.slice(2).split("/");
    if (h === "archive") {
      location.replace("#/");
      return;
    }
    const R = decodeURIComponent(k);
    if (h === "game" && p.has(R)) {
      B.children.length || _e(), Le("zoom").close(), v(p.get(R));
      return;
    }
    Le("zoom").close(), q.close(), (z !== h || J !== R) && (T.value = "", $.forEach((A) => A.checked = A === ie), window.scrollTo(0, 0)), z = h, J = R, N = location.hash || "#/", _e();
  }
  q.onclose = () => {
    q.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", N), de && location.hash === N && (de.link?.focus({ preventScroll: !0 }), window.scrollTo(0, de.y)), de = null);
  }, q.addEventListener("click", (h) => {
    h.target.closest('a[href^="#/"]') && !h.target.closest("a").hash.startsWith("#/game/") && ae();
  });
  function L() {
    hi(de?.link, q, !0), q.close();
  }
  q.addEventListener("cancel", (h) => {
    h.preventDefault(), L();
  }), document.querySelectorAll("dialog").forEach((h) => h.addEventListener("click", (k) => {
    k.target === h && (h === q ? L() : h.close());
  })), window.onhashchange = y, T.oninput = _e, re.onchange = _e, Le("sort").onchange = () => {
    const h = Le("sort").selectedIndex;
    e.saveSort ? e.saveSort(h) : localStorage.wallSort = String(h), _e();
  }, Le("filter").onclick = () => Le("sheet").showModal();
  async function U(h) {
    o = await dt("groups", h), q.open && Fe(), _e();
  }
  return document.onchange = async (h) => {
    const k = h.target;
    if (k.type === "color" && await U({ action: "set_color", id: k.parentNode.dataset.id, color: k.value }), k.dataset.group) try {
      await U({ action: k.checked ? "add_game" : "remove_game", id: k.dataset.group, card_id: I.id });
    } finally {
      Fe();
    }
  }, document.onclick = async (h) => {
    const k = h.target.closest("button");
    if (!k) return;
    const R = k.dataset;
    if ("close" in R && (k.closest("dialog") === q ? L() : k.closest("dialog").close()), "reset" in R && ae(), "index" in R && ($[R.index].checked = !1, $.some((A) => A.name === "状态" && A.checked) || ($[0].checked = !0), _e()), R.next && location.replace(O("game", S[(S.indexOf(I) + Number(R.next) + S.length) % S.length].id)), (k.id === "editCard" || k.id === "manageShots") && j(I, k.id === "manageShots"), k.id === "shelfFromDetail" && (q.close(), e.shelf()?.open(I.id)), k.id === "bind" && (await dt("bind", { id: I.id })).changed && await H(!0), R.card === "undo" && (await dt("card", { action: R.card, id: I.id, expected: I.revision }), await H(!0)), (k.id === "shot" || k.classList.contains("art")) && oe(k.id !== "shot"), R.slide && De(+R.slide), !(R.run === "launch" && I.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + I.copies[+R.i].exe)) && (R.run && await dt("launch", { id: I.id, index: +R.i, action: R.run }), R.op)) {
      const A = R.op, w = k.parentNode.dataset.id || "";
      if (A === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await U({ action: A, id: w });
        return;
      }
      const c = prompt("分组名称")?.trim();
      if (!c) return;
      await U({ action: A, id: w, name: c }), q.open && A === "create" && await U({ action: "add_game", id: o.at(-1).id, card_id: I.id });
    }
  }, document.onkeydown = (h) => {
    q.open && !Le("zoom").open && !Le("editor").open && ["ArrowLeft", "ArrowRight"].includes(h.key) && (h.preventDefault(), De(W + (h.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (h.key === "/" && document.activeElement !== T && (h.preventDefault(), T.focus()), h.key === "Escape" && !document.querySelector(":popover-open") && (T.value = "", _e()));
  }, y(), Gs && await dt("ready", {}), _e;
}
const qp = {
  key: 2,
  id: "frame",
  class: "frame"
}, zp = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Wp = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Up = {
  "data-win": "close",
  "aria-label": "关闭"
}, Kp = ["href", "aria-label", "title"], Gp = { class: "heading" }, Yp = { class: "titleLine" }, Jp = {
  key: 0,
  class: "count"
}, Xp = { class: "search" }, Zp = { class: "controls" }, Qp = {
  class: "sort",
  title: "排序"
}, eh = {
  class: "chooseView",
  popovertarget: "views",
  "aria-label": "视图",
  title: "视图"
}, th = {
  id: "views",
  popover: ""
}, nh = { class: "viewTypes" }, sh = ["aria-pressed"], lh = ["aria-pressed"], ih = ["aria-pressed"], oh = { key: 1 }, rh = ["aria-pressed"], ah = ["aria-pressed"], uh = ["value"], ch = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, dh = { id: "addCard" }, fh = { id: "refresh" }, ph = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, hh = {
  key: 1,
  id: "chips"
}, vh = ["data-index"], gh = {
  key: 2,
  role: "alert"
}, mh = ["href"], yh = {
  key: 0,
  class: "strip"
}, bh = ["src"], kh = ["href"], wh = ["data-id"], _h = ["value"], xh = {
  key: 2,
  class: "welcome"
}, Ch = {
  key: 1,
  "data-op": "create"
}, $h = {
  key: 2,
  "data-reset": ""
}, Sh = { class: "row prefsHead" }, Mh = ["aria-checked"], Th = ["aria-checked"], Eh = { class: "help" }, Ah = { class: "row" }, Lh = ["disabled"], Ph = { role: "status" }, Oh = ["value"], Ih = /* @__PURE__ */ Lt({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ te(), n = /* @__PURE__ */ te(), s = /* @__PURE__ */ te(), l = /* @__PURE__ */ sn(), i = /* @__PURE__ */ te(), o = /* @__PURE__ */ te(), r = /* @__PURE__ */ sn({ route: "", title: "我的收藏", list: !1, homepage: "" }), a = /* @__PURE__ */ sn([]), p = /* @__PURE__ */ sn([]), f = /* @__PURE__ */ sn([]), g = [["", "收藏", al], ["studios", "厂商", Vu], ["series", "系列", Xu], ["groups", "分组", Uu]], x = { studio: "studios", group: "groups" }, D = be(() => x[r.value.route] ?? r.value.route), O = /* @__PURE__ */ te(!1), j = /* @__PURE__ */ te(!1), b = /* @__PURE__ */ te(""), F = /* @__PURE__ */ te(), T = /* @__PURE__ */ te(!1), B = /* @__PURE__ */ te(!1), q = new URLSearchParams(location.search).has("desktop"), re = (le) => document.getElementById(le);
    async function z(le, E) {
      const Se = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: le, display: E }) });
      if (!Se.ok) throw Error("窗口操作失败");
      return Se.json();
    }
    function J(le) {
      if (T.value) {
        const E = re("frame").cloneNode(!0);
        E.removeAttribute("id"), le.prepend(E);
      }
    }
    function N(le) {
      B.value = le, document.documentElement.classList.toggle("masked", le);
    }
    const S = /* @__PURE__ */ te(localStorage.originalTitle === "true");
    async function W() {
      const le = !S.value;
      T.value ? await z(le ? "original" : "translated") : localStorage.originalTitle = String(le), S.value = le;
    }
    function I(le) {
      const E = Array.isArray(le?.pins) ? le.pins.filter((Se) => typeof Se == "string") : [];
      return {
        rack: le?.rack === !0,
        spot: le?.spot === !0,
        dev: le?.dev !== !1,
        scale: [85, 100, 115, 130].includes(le?.scale) ? le.scale : 100,
        mode: ["immersive", "flow", "album"].includes(le?.mode) ? le.mode : "immersive",
        pins: [...new Set(E)],
        poses: le?.poses && typeof le.poses == "object" ? le.poses : null
      };
    }
    const $ = /* @__PURE__ */ te(I(null));
    if (!q) try {
      $.value = I(JSON.parse(localStorage.gvDisplay || "null"));
    } catch {
    }
    let ie, ue = Promise.resolve();
    function Z(le) {
      const E = { ...$.value, ...le };
      $.value = E, ue = ue.then(async () => {
        T.value ? await z("display", E) : localStorage.gvDisplay = JSON.stringify(E);
      }).catch(() => {
        b.value = "无法保存陈列偏好，请检查本地存储空间或目录权限。";
      });
    }
    function Y(le) {
      n.value?.capture(), Z({ pins: le }), ie?.();
    }
    function G(le) {
      n.value?.capture(), Z(le);
    }
    const P = be(() => {
      const le = new Map($.value.pins.map((E, Se) => [E, Se]));
      return [...p.value].sort((E, Se) => (le.get(E.id) ?? 1 / 0) - (le.get(Se.id) ?? 1 / 0));
    }), M = /* @__PURE__ */ te(localStorage.compactDisplay === "true"), H = /* @__PURE__ */ te(""), ne = /* @__PURE__ */ te("");
    async function ae(le) {
      T.value ? await z(le ? "compact" : "standard") : localStorage.compactDisplay = String(le), M.value = le;
    }
    async function _e() {
      F.value?.showModal(), F.value.scrollTop = 0, ne.value = "";
      try {
        const le = await fetch("/api/mcp-config");
        if (!le.ok) throw Error();
        H.value = JSON.stringify(await le.json(), null, 2);
      } catch {
        ne.value = "配置读取失败，请查看 README";
      }
    }
    async function De() {
      try {
        await navigator.clipboard.writeText(H.value), ne.value = "已复制";
      } catch {
        F.value?.querySelector("textarea")?.select(), ne.value = "请按 Ctrl+C 复制";
      }
    }
    async function Fe() {
      const le = !B.value;
      T.value ? await z(le ? "hide" : "show") : localStorage.setItem("privateDisplay", String(le)), N(le);
    }
    return Ss(async () => {
      try {
        if (q)
          try {
            const de = await z("init");
            T.value = !0, $.value = I(de.display), re("sort").selectedIndex = Number(de.sort) || 0, M.value = !!de.compact, S.value = !!de.original, document.documentElement.classList.add("desktop"), N(de.private);
          } catch {
            N(localStorage.privateDisplay === "true");
          }
        else N(localStorage.privateDisplay === "true");
        const le = (de) => de.target instanceof Element && !!de.target.closest(".drag");
        let E = null, Se = !1;
        document.addEventListener("mousedown", (de) => {
          if (!(de.button !== 0 || !le(de))) {
            if (de.detail >= 2) {
              E = null, z("maximize");
              return;
            }
            E = { x: de.screenX, y: de.screenY }, Se = !1;
          }
        }), document.addEventListener("mousemove", (de) => {
          !E || Se || !(de.buttons & 1) || Math.abs(de.screenX - E.x) + Math.abs(de.screenY - E.y) < 4 || (Se = !0, E = null, z("start_dragging"));
        });
        const oe = () => {
          E = null, Se = !1;
        };
        document.addEventListener("mouseup", oe), window.addEventListener("blur", oe), document.addEventListener("click", (de) => {
          const v = de.target.closest("[data-win]")?.dataset.win;
          v && z(v);
        }), await Dt(), ie = await Bp({
          pinned: () => $.value.pins,
          page: r,
          firm: l,
          items: a,
          collection: p,
          empty: O,
          filters: f,
          attachWindow: J,
          viewer: i.value,
          shelf: () => s.value,
          saveSort: T.value ? (de) => z("sort:" + de) : null
        }), j.value = !0;
      } catch (le) {
        b.value = String(le);
      }
    }), (le, E) => {
      const Se = aa("EyeOff");
      return _(), C(fe, null, [
        X(Lf, {
          ref_key: "viewer",
          ref: i
        }, null, 512),
        X(jp, {
          ref_key: "importer",
          ref: o,
          desktop: Q(q)
        }, null, 8, ["desktop"]),
        B.value ? se("", !0) : (_(), Ne(rd, {
          key: 0,
          ref_key: "room",
          ref: t,
          items: P.value,
          original: S.value,
          pins: $.value.pins,
          saved: $.value.poses,
          onSave: E[0] || (E[0] = (oe) => Z({ poses: oe }))
        }, null, 8, ["items", "original", "pins", "saved"])),
        B.value ? se("", !0) : (_(), Ne(kf, {
          key: 1,
          presentation: $.value.mode,
          onPresentation: E[1] || (E[1] = (oe) => Z({ mode: oe })),
          ref_key: "shelf",
          ref: s,
          native: T.value,
          command: z,
          items: a.value,
          original: S.value
        }, null, 8, ["presentation", "native", "items", "original"])),
        T.value ? (_(), C("div", qp, [
          E[16] || (E[16] = u("div", { class: "drag" }, null, -1)),
          u("button", zp, [
            X(Q(Ko))
          ]),
          u("button", Wp, [
            X(Q(rc))
          ]),
          u("button", Up, [
            X(Q(Vt))
          ])
        ])) : se("", !0),
        u("nav", {
          "aria-label": "主导航",
          class: je({ ivory: $.value.rack && !r.value.list && !B.value })
        }, [
          E[19] || (E[19] = u("a", {
            class: "brand",
            href: "#/",
            "aria-label": "GameVault 首页",
            title: "GameVault"
          }, [
            u("b", null, "GV")
          ], -1)),
          E[20] || (E[20] = u("span", {
            class: "navRule",
            "aria-hidden": "true"
          }, null, -1)),
          (_(), C(fe, null, Re(g, ([oe, de, v]) => u("a", {
            key: oe,
            href: "#/" + oe,
            class: je({ active: D.value === oe }),
            "aria-label": de,
            title: de
          }, [
            (_(), Ne(ua(v))),
            u("span", null, K(de), 1)
          ], 10, Kp)), 64)),
          B.value ? se("", !0) : (_(), C("button", {
            key: 0,
            id: "exhibition",
            title: "私人展厅",
            onClick: E[2] || (E[2] = (oe) => t.value?.open())
          }, [
            X(Q(Qu)),
            E[17] || (E[17] = u("span", null, "展厅", -1))
          ])),
          X(kc),
          u("button", {
            id: "settings",
            onClick: _e,
            "aria-label": "设置",
            title: "设置"
          }, [
            X(Q(ic)),
            E[18] || (E[18] = u("span", null, "设置", -1))
          ])
        ], 2),
        u("main", {
          class: je({ cabinet: $.value.rack && !r.value.list && !B.value })
        }, [
          u("header", null, [
            u("div", Gp, [
              u("div", Yp, [
                u("h1", null, K(r.value.title), 1),
                j.value ? (_(), C("span", Jp, K(String(a.value.length).padStart(2, "0")), 1)) : se("", !0)
              ])
            ]),
            u("div", Xp, [
              X(Q(lc)),
              E[21] || (E[21] = u("input", {
                type: "search",
                id: "search",
                placeholder: "搜索收藏",
                "aria-label": "搜索"
              }, null, -1)),
              E[22] || (E[22] = u("kbd", null, "/", -1))
            ]),
            $t(u("div", Zp, [
              u("label", Qp, [
                X(Q(Nu)),
                E[23] || (E[23] = u("select", {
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
                class: je({ on: f.value.length })
              }, [
                X(Q(oc))
              ], 2),
              !B.value && a.value.length ? (_(), C("button", {
                key: 0,
                class: "shelfEntry",
                title: "全屏浏览",
                "aria-label": "全屏浏览",
                onClick: E[3] || (E[3] = (oe) => s.value?.open(n.value?.featuredId()))
              }, [
                X(Q(Ku)),
                E[24] || (E[24] = u("span", null, "全屏", -1))
              ])) : se("", !0),
              u("button", eh, [
                X(Q(Gu))
              ]),
              u("div", th, [
                E[29] || (E[29] = u("strong", null, "陈列样式", -1)),
                u("div", nh, [
                  u("button", {
                    "aria-pressed": !$.value.rack,
                    onClick: E[4] || (E[4] = (oe) => G({ rack: !1 }))
                  }, "画廊", 8, sh),
                  u("button", {
                    "aria-pressed": $.value.rack,
                    onClick: E[5] || (E[5] = (oe) => G({ rack: !0 }))
                  }, "藏品架", 8, lh)
                ]),
                !r.value.route && !B.value ? (_(), C("button", {
                  key: 0,
                  "aria-pressed": $.value.spot,
                  onClick: E[6] || (E[6] = (oe) => G({ spot: !$.value.spot }))
                }, [
                  E[25] || (E[25] = he("置顶主视觉", -1)),
                  $.value.spot ? (_(), Ne(Q(An), { key: 0 })) : se("", !0)
                ], 8, ih)) : se("", !0),
                !r.value.route && !B.value && !$.value.pins.length ? (_(), C("small", oh, "悬停作品，点击图钉置顶")) : se("", !0),
                u("button", {
                  "aria-pressed": $.value.dev,
                  onClick: E[7] || (E[7] = (oe) => Z({ dev: !$.value.dev }))
                }, [
                  E[26] || (E[26] = he("显示厂商", -1)),
                  $.value.dev ? (_(), Ne(Q(An), { key: 0 })) : se("", !0)
                ], 8, rh),
                u("button", {
                  class: "density",
                  "aria-pressed": M.value,
                  onClick: E[8] || (E[8] = (oe) => {
                    n.value?.capture(), ae(!M.value);
                  })
                }, [
                  E[27] || (E[27] = he("紧凑排列", -1)),
                  M.value ? (_(), Ne(Q(An), { key: 0 })) : se("", !0)
                ], 8, ah),
                u("label", null, [
                  E[28] || (E[28] = he("封面大小 ", -1)),
                  u("input", {
                    type: "range",
                    min: "85",
                    max: "130",
                    step: "15",
                    value: $.value.scale,
                    onInput: E[9] || (E[9] = (oe) => G({ scale: Number(oe.target.value) }))
                  }, null, 40, uh)
                ])
              ]),
              u("button", ch, [
                X(Q(Ln))
              ]),
              u("div", {
                id: "addMenu",
                popover: "",
                onClick: E[11] || (E[11] = (oe) => oe.currentTarget.hidePopover())
              }, [
                Q(q) ? (_(), C("button", {
                  key: 0,
                  id: "importGames",
                  onClick: E[10] || (E[10] = (oe) => o.value?.open())
                }, [
                  X(Q(Uo)),
                  E[30] || (E[30] = he("导入游戏…", -1))
                ])) : se("", !0),
                u("button", dh, [
                  X(Q(Ln)),
                  E[31] || (E[31] = he("添加作品", -1))
                ]),
                u("button", fh, [
                  X(Q(tc)),
                  E[32] || (E[32] = he("刷新收藏", -1))
                ])
              ])
            ], 512), [
              [ru, !r.value.list]
            ]),
            r.value.route === "groups" ? (_(), C("button", ph, [
              X(Q(Ln))
            ])) : se("", !0)
          ]),
          l.value ? (_(), Ne(Vc, {
            key: l.value.id,
            firm: l.value,
            title: r.value.title,
            background: B.value ? void 0 : a.value.find((oe) => oe.cover)?.cover
          }, null, 8, ["firm", "title", "background"])) : se("", !0),
          !r.value.list && f.value.length ? (_(), C("div", hh, [
            (_(!0), C(fe, null, Re(f.value, (oe) => (_(), C("button", {
              "data-index": oe.index,
              key: oe.index
            }, K(oe.label) + " ×", 9, vh))), 128)),
            E[33] || (E[33] = u("button", { "data-reset": "" }, "重置", -1))
          ])) : se("", !0),
          b.value ? (_(), C("p", gh, K(b.value), 1)) : se("", !0),
          u("section", {
            id: "grid",
            class: je({ list: r.value.list, compact: M.value && !r.value.list, laidOut: !r.value.list && a.value.length })
          }, [
            r.value.list ? (_(!0), C(fe, { key: 0 }, Re(a.value, (oe) => (_(), C("article", {
              key: oe.id
            }, [
              u("a", {
                href: oe.url
              }, [
                oe.pictures?.length ? (_(), C("div", yh, [
                  (_(!0), C(fe, null, Re(oe.pictures, (de) => (_(), C("img", {
                    src: de,
                    loading: "lazy",
                    alt: ""
                  }, null, 8, bh))), 256))
                ])) : se("", !0),
                u("h2", null, K(oe.title), 1),
                u("small", null, K(oe.count) + " 部作品　" + K(oe.roles), 1)
              ], 8, mh),
              oe.homepage ? (_(), C("a", {
                key: 0,
                href: oe.homepage,
                target: "_blank",
                rel: "noreferrer",
                class: "gold"
              }, "官网 ↗", 8, kh)) : se("", !0),
              r.value.route === "groups" ? (_(), C("div", {
                key: 1,
                class: "tools",
                "data-id": oe.id
              }, [
                u("input", {
                  type: "color",
                  "aria-label": "换色",
                  value: oe.color
                }, null, 8, _h),
                E[34] || (E[34] = u("button", { "data-op": "rename" }, "重命名", -1)),
                E[35] || (E[35] = u("button", { "data-op": "delete" }, "删除", -1))
              ], 8, wh)) : se("", !0)
            ]))), 128)) : a.value.length ? (_(), Ne($d, {
              key: 1,
              ref_key: "wall",
              ref: n,
              items: a.value,
              home: !r.value.route,
              original: S.value,
              masked: B.value,
              compact: M.value,
              display: $.value,
              onPins: Y,
              onBrowse: E[12] || (E[12] = (oe) => s.value?.open(oe))
            }, null, 8, ["items", "home", "original", "masked", "compact", "display"])) : se("", !0),
            j.value && !a.value.length ? (_(), C("article", xh, [
              X(Q(al)),
              u("h2", null, K(O.value ? "收藏第一部作品" : r.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
              O.value && !r.value.list ? (_(), C(fe, { key: 0 }, [
                E[36] || (E[36] = u("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
                Q(q) ? (_(), C("button", {
                  key: 0,
                  class: "accent",
                  onClick: E[13] || (E[13] = (oe) => o.value?.open())
                }, "导入游戏")) : se("", !0),
                u("button", {
                  class: je({ accent: !Q(q) }),
                  onClick: E[14] || (E[14] = (oe) => re("addCard").click())
                }, "添加作品", 2)
              ], 64)) : r.value.route === "groups" ? (_(), C("button", Ch, "新建分组")) : (_(), C("button", $h, "清空搜索和筛选"))
            ])) : se("", !0)
          ], 2)
        ], 2),
        u("dialog", {
          ref_key: "settings",
          ref: F,
          class: "prefs"
        }, [
          u("div", Sh, [
            E[37] || (E[37] = u("h2", null, "设置", -1)),
            u("button", {
              type: "button",
              onClick: E[15] || (E[15] = (oe) => F.value?.close()),
              "aria-label": "关闭设置"
            }, [
              X(Q(Vt))
            ])
          ]),
          u("section", null, [
            u("button", {
              role: "switch",
              "aria-checked": S.value,
              onClick: W
            }, [
              X(Q(Ju)),
              E[38] || (E[38] = he("优先显示原名", -1)),
              E[39] || (E[39] = u("i", null, null, -1))
            ], 8, Mh),
            E[42] || (E[42] = u("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
            u("button", {
              id: "privacy",
              role: "switch",
              "aria-checked": B.value,
              onClick: Fe
            }, [
              X(Se),
              E[40] || (E[40] = he("隐蔽模式", -1)),
              E[41] || (E[41] = u("i", null, null, -1))
            ], 8, Th),
            E[43] || (E[43] = u("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
          ]),
          u("details", Eh, [
            E[52] || (E[52] = u("summary", null, "使用帮助 · GameVault 1.0", -1)),
            u("section", null, [
              E[47] || (E[47] = Na("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>接入自己的 AI 助手</h3><p>GameVault 不内置模型和聊天框。通过 MCP 把收藏交给你的 Agent，可以查找作品、补充资料、整理分组、查看内容缺口或起草公共线索。</p>", 7)),
              u("div", Ah, [
                u("button", {
                  disabled: !H.value,
                  onClick: De
                }, "复制 MCP 配置", 8, Lh),
                u("small", Ph, K(ne.value), 1)
              ]),
              u("details", null, [
                E[44] || (E[44] = u("summary", null, "如何连接", -1)),
                E[45] || (E[45] = u("p", null, [
                  he("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                  u("code", null, "python -m pip install -r requirements.txt"),
                  he("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
                ], -1)),
                u("textarea", {
                  readonly: "",
                  "aria-label": "MCP 配置",
                  value: H.value,
                  rows: "7"
                }, null, 8, Oh),
                E[46] || (E[46] = u("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
              ]),
              E[48] || (E[48] = u("h3", null, "备份与迁移", -1)),
              E[49] || (E[49] = u("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
              E[50] || (E[50] = u("h3", null, "常见问题", -1)),
              E[51] || (E[51] = u("ul", null, [
                u("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
                u("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
                u("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
              ], -1))
            ])
          ])
        ], 512)
      ], 64);
    };
  }
});
Pu(Ih).mount("#app");
