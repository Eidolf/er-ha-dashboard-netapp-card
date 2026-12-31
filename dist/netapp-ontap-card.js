/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const yr = globalThis, La = yr.ShadowRoot && (yr.ShadyCSS === void 0 || yr.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ia = Symbol(), hl = /* @__PURE__ */ new WeakMap();
let th = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Ia) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (La && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = hl.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && hl.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const vd = (i) => new th(typeof i == "string" ? i : i + "", void 0, Ia), nh = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, r) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[r + 1], i[0]);
  return new th(t, i, Ia);
}, xd = (i, e) => {
  if (La) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = yr.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, dl = La ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return vd(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: yd, defineProperty: Md, getOwnPropertyDescriptor: bd, getOwnPropertyNames: Sd, getOwnPropertySymbols: wd, getPrototypeOf: Ed } = Object, Nr = globalThis, ul = Nr.trustedTypes, Td = ul ? ul.emptyScript : "", Ad = Nr.reactiveElementPolyfillSupport, Ps = (i, e) => i, Cr = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Td : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, Ua = (i, e) => !yd(i, e), fl = { attribute: !0, type: String, converter: Cr, reflect: !1, useDefault: !1, hasChanged: Ua };
Symbol.metadata ??= Symbol("metadata"), Nr.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Hi = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = fl) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Md(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: r } = bd(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const a = s?.call(this);
      r?.call(this, o), this.requestUpdate(e, a, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? fl;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ps("elementProperties"))) return;
    const e = Ed(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ps("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ps("properties"))) {
      const t = this.properties, n = [...Sd(t), ...wd(t)];
      for (const s of n) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, s] of t) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const s = this._$Eu(t, n);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const s of n) t.unshift(dl(s));
    } else e !== void 0 && t.push(dl(e));
    return t;
  }
  static _$Eu(e, t) {
    const n = t.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return xd(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, n) {
    this._$AK(e, n);
  }
  _$ET(e, t) {
    const n = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, n);
    if (s !== void 0 && n.reflect === !0) {
      const r = (n.converter?.toAttribute !== void 0 ? n.converter : Cr).toAttribute(t, n.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = n.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : Cr;
      this._$Em = s;
      const a = o.fromAttribute(t, r.type);
      this[s] = a ?? this._$Ej?.get(s) ?? a, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? Ua)(r, t) || n.useDefault && n.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: r }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, r] of n) {
        const { wrapped: o } = r, a = this[s];
        o !== !0 || this._$AL.has(s) || a === void 0 || this.C(s, void 0, r, a);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Hi.elementStyles = [], Hi.shadowRootOptions = { mode: "open" }, Hi[Ps("elementProperties")] = /* @__PURE__ */ new Map(), Hi[Ps("finalized")] = /* @__PURE__ */ new Map(), Ad?.({ ReactiveElement: Hi }), (Nr.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Na = globalThis, pl = (i) => i, Rr = Na.trustedTypes, ml = Rr ? Rr.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, ih = "$lit$", Hn = `lit$${Math.random().toFixed(9).slice(2)}$`, sh = "?" + Hn, Cd = `<${sh}>`, pi = document, Is = () => pi.createComment(""), Us = (i) => i === null || typeof i != "object" && typeof i != "function", ka = Array.isArray, Rd = (i) => ka(i) || typeof i?.[Symbol.iterator] == "function", Yr = `[ 	
\f\r]`, vs = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _l = /-->/g, gl = />/g, Zn = RegExp(`>|${Yr}(?:([^\\s"'>=/]+)(${Yr}*=${Yr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), vl = /'/g, xl = /"/g, rh = /^(?:script|style|textarea|title)$/i, Pd = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), ge = Pd(1), mi = Symbol.for("lit-noChange"), Ye = Symbol.for("lit-nothing"), yl = /* @__PURE__ */ new WeakMap(), di = pi.createTreeWalker(pi, 129);
function oh(i, e) {
  if (!ka(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ml !== void 0 ? ml.createHTML(e) : e;
}
const Dd = (i, e) => {
  const t = i.length - 1, n = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = vs;
  for (let a = 0; a < t; a++) {
    const l = i[a];
    let c, h, d = -1, u = 0;
    for (; u < l.length && (o.lastIndex = u, h = o.exec(l), h !== null); ) u = o.lastIndex, o === vs ? h[1] === "!--" ? o = _l : h[1] !== void 0 ? o = gl : h[2] !== void 0 ? (rh.test(h[2]) && (s = RegExp("</" + h[2], "g")), o = Zn) : h[3] !== void 0 && (o = Zn) : o === Zn ? h[0] === ">" ? (o = s ?? vs, d = -1) : h[1] === void 0 ? d = -2 : (d = o.lastIndex - h[2].length, c = h[1], o = h[3] === void 0 ? Zn : h[3] === '"' ? xl : vl) : o === xl || o === vl ? o = Zn : o === _l || o === gl ? o = vs : (o = Zn, s = void 0);
    const m = o === Zn && i[a + 1].startsWith("/>") ? " " : "";
    r += o === vs ? l + Cd : d >= 0 ? (n.push(c), l.slice(0, d) + ih + l.slice(d) + Hn + m) : l + Hn + (d === -2 ? a : m);
  }
  return [oh(i, r + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ns {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const a = e.length - 1, l = this.parts, [c, h] = Dd(e, t);
    if (this.el = Ns.createElement(c, n), di.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = di.nextNode()) !== null && l.length < a; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(ih)) {
          const u = h[o++], m = s.getAttribute(d).split(Hn), _ = /([.?@])?(.*)/.exec(u);
          l.push({ type: 1, index: r, name: _[2], strings: m, ctor: _[1] === "." ? Id : _[1] === "?" ? Ud : _[1] === "@" ? Nd : kr }), s.removeAttribute(d);
        } else d.startsWith(Hn) && (l.push({ type: 6, index: r }), s.removeAttribute(d));
        if (rh.test(s.tagName)) {
          const d = s.textContent.split(Hn), u = d.length - 1;
          if (u > 0) {
            s.textContent = Rr ? Rr.emptyScript : "";
            for (let m = 0; m < u; m++) s.append(d[m], Is()), di.nextNode(), l.push({ type: 2, index: ++r });
            s.append(d[u], Is());
          }
        }
      } else if (s.nodeType === 8) if (s.data === sh) l.push({ type: 2, index: r });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Hn, d + 1)) !== -1; ) l.push({ type: 7, index: r }), d += Hn.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const n = pi.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ts(i, e, t = i, n) {
  if (e === mi) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const r = Us(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = ts(i, s._$AS(i, e.values), s, n)), e;
}
class Ld {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? pi).importNode(t, !0);
    di.currentNode = s;
    let r = di.nextNode(), o = 0, a = 0, l = n[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let c;
        l.type === 2 ? c = new Os(r, r.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (c = new kd(r, this, e)), this._$AV.push(c), l = n[++a];
      }
      o !== l?.index && (r = di.nextNode(), o++);
    }
    return di.currentNode = pi, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Os {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = Ye, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = ts(this, e, t), Us(e) ? e === Ye || e == null || e === "" ? (this._$AH !== Ye && this._$AR(), this._$AH = Ye) : e !== this._$AH && e !== mi && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Rd(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== Ye && Us(this._$AH) ? this._$AA.nextSibling.data = e : this.T(pi.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ns.createElement(oh(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const r = new Ld(s, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = yl.get(e.strings);
    return t === void 0 && yl.set(e.strings, t = new Ns(e)), t;
  }
  k(e) {
    ka(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const r of e) s === t.length ? t.push(n = new Os(this.O(Is()), this.O(Is()), this, this.options)) : n = t[s], n._$AI(r), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = pl(e).nextSibling;
      pl(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class kr {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, r) {
    this.type = 1, this._$AH = Ye, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = Ye;
  }
  _$AI(e, t = this, n, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = ts(this, e, t, 0), o = !Us(e) || e !== this._$AH && e !== mi, o && (this._$AH = e);
    else {
      const a = e;
      let l, c;
      for (e = r[0], l = 0; l < r.length - 1; l++) c = ts(this, a[n + l], t, l), c === mi && (c = this._$AH[l]), o ||= !Us(c) || c !== this._$AH[l], c === Ye ? e = Ye : e !== Ye && (e += (c ?? "") + r[l + 1]), this._$AH[l] = c;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === Ye ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Id extends kr {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === Ye ? void 0 : e;
  }
}
class Ud extends kr {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== Ye);
  }
}
class Nd extends kr {
  constructor(e, t, n, s, r) {
    super(e, t, n, s, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ts(this, e, t, 0) ?? Ye) === mi) return;
    const n = this._$AH, s = e === Ye && n !== Ye || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, r = e !== Ye && (n === Ye || s);
    s && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class kd {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ts(this, e);
  }
}
const Fd = Na.litHtmlPolyfillSupport;
Fd?.(Ns, Os), (Na.litHtmlVersions ??= []).push("3.3.3");
const Od = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const r = t?.renderBefore ?? null;
    n._$litPart$ = s = new Os(e.insertBefore(Is(), r), r, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fa = globalThis;
let Yi = class extends Hi {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Od(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return mi;
  }
};
Yi._$litElement$ = !0, Yi.finalized = !0, Fa.litElementHydrateSupport?.({ LitElement: Yi });
const Bd = Fa.litElementPolyfillSupport;
Bd?.({ LitElement: Yi });
(Fa.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zd = { attribute: !0, type: String, converter: Cr, reflect: !1, hasChanged: Ua }, Hd = (i = zd, e, t) => {
  const { kind: n, metadata: s } = t;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), n === "setter" && ((i = Object.create(i)).wrapped = !0), r.set(t.name, i), n === "accessor") {
    const { name: o } = t;
    return { set(a) {
      const l = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(o, l, i, !0, a);
    }, init(a) {
      return a !== void 0 && this.C(o, void 0, i, a), a;
    } };
  }
  if (n === "setter") {
    const { name: o } = t;
    return function(a) {
      const l = this[o];
      e.call(this, a), this.requestUpdate(o, l, i, !0, a);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function Oa(i) {
  return (e, t) => typeof t == "object" ? Hd(i, e, t) : ((n, s, r) => {
    const o = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, n), o ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function qn(i) {
  return Oa({ ...i, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vd = { CHILD: 2 }, Gd = (i) => (...e) => ({ _$litDirective$: i, values: e });
class $d {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, n) {
    this._$Ct = e, this._$AM = t, this._$Ci = n;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class ko extends $d {
  constructor(e) {
    if (super(e), this.it = Ye, e.type !== Vd.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(e) {
    if (e === Ye || e == null) return this._t = void 0, this.it = e;
    if (e === mi) return e;
    if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (e === this.it) return this._t;
    this.it = e;
    const t = [e];
    return t.raw = t, this._t = { _$litType$: this.constructor.resultType, strings: t, values: [] };
  }
}
ko.directiveName = "unsafeHTML", ko.resultType = 1;
const Wd = Gd(ko), Xd = "1.0.0", Yd = "er-ha-netapp-ontap-card", ah = {
  mode: "3d",
  auto_discovery: !0,
  show_header: !0,
  show_topology: !0,
  show_performance: !0,
  show_capacity: !0,
  show_health: !0,
  show_network: !0,
  show_alerts: !0,
  camera_preset: "isometric"
};
function ye(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i) ? i : {};
}
function Pt(i) {
  return Array.isArray(i) ? i : [];
}
function Q(i) {
  return typeof i == "number" && Number.isFinite(i) ? String(i) : typeof i == "string" && i.trim() ? i.trim() : void 0;
}
function kt(i) {
  if (typeof i == "number") return Number.isFinite(i) ? i : null;
  if (typeof i != "string" || i.trim() === "") return null;
  const e = Number(i);
  return Number.isFinite(e) ? e : null;
}
function rt(...i) {
  for (const e of i) {
    const t = kt(e);
    if (t !== null) return t;
  }
}
function Ds(i) {
  return typeof i == "boolean" ? i : void 0;
}
function qd(i, e) {
  const t = Q(e)?.replace(/\s+/g, "");
  if (!t) return i;
  const n = t?.match(/^([kKMGT]?)(i?)B(?:\/s|ps)$/);
  if (n) {
    const r = { "": 0, k: 1, m: 2, g: 3, t: 4 }[n[1].toLowerCase()];
    return i * 1024 ** r;
  }
  const s = t.match(/^([kKMGT]?)(?:b|bit)(?:\/s|ps)$/);
  if (s) {
    const r = { "": 0, k: 1, m: 2, g: 3, t: 4 }[s[1].toLowerCase()];
    return i * 1e3 ** r / 8;
  }
  return null;
}
function Fo(i) {
  return Pt(i).filter((e) => typeof e == "string" && e.trim() !== "");
}
function En(i) {
  return Q(i) ?? Q(ye(i).name);
}
function qi(i) {
  if (typeof i == "boolean") return i ? "healthy" : "degraded";
  if (typeof i != "string") return "unknown";
  switch (i.toLowerCase()) {
    case "healthy":
    case "online":
    case "ok":
    case "normal":
    case "off":
    case "up":
      return "healthy";
    case "degraded":
    case "warning":
    case "booting":
    case "waiting_for_giveback":
      return "degraded";
    case "error":
    case "critical":
    case "failed":
    case "offline":
    case "on":
    case "down":
    case "taken_over":
      return "error";
    default:
      return "unknown";
  }
}
function lh(i) {
  switch (Q(i)?.toLowerCase()) {
    case "up":
      return "healthy";
    case "booting":
    case "waiting_for_giveback":
    case "degraded":
      return "degraded";
    case "down":
    case "taken_over":
      return "error";
    default:
      return qi(i);
  }
}
function jd(i) {
  switch (Q(i)?.toLowerCase()) {
    case "present":
    case "partner":
      return "present";
    case "spare":
      return "spare";
    case "broken":
    case "removed":
    case "failed":
    case "unresponsive":
      return "broken";
    case "reconstructing":
    case "maintenance":
    case "unfail":
      return "degraded";
    case "copy":
    case "pending":
    case "zeroing":
      return "transitional";
    default:
      return "unknown";
  }
}
function Kd(i) {
  switch (Q(i)?.toLowerCase()) {
    case "up":
    case "online":
      return "up";
    case "down":
    case "offline":
    case "link_not_connected":
    case "link_disconnected":
    case "linked_down":
      return "down";
    case "degraded":
      return "degraded";
    default:
      return "unknown";
  }
}
function Zd(i) {
  switch (Q(i)?.toLowerCase()) {
    case "ok":
      return "healthy";
    case "error":
      return "error";
    default:
      return qi(i);
  }
}
function Ml(i, e) {
  return i === void 0 || i <= 0 || e === void 0 ? null : Math.round(e / i * 100);
}
function ch(i, e) {
  const t = ye(i.attributes);
  return Q(t.friendly_name) || e;
}
function bl(i, e) {
  return ch(i, e).replace(new RegExp(`^netapp\\s+${e}\\s+`, "i"), "").replace(new RegExp(`^${e}\\s+`, "i"), "").replace(/\s+(usage|used percent|percent|used)$/i, "").trim() || e;
}
const Jd = /^(\d+)\.(\d+)\.(\d+)$/;
function Qd(i, e, t = []) {
  const n = rt(i.bay), s = i.shelf, r = ye(s), o = Q(r.uid), a = o ? t.find((u) => u.uid === o) : void 0, l = a?.name ?? Q(r.name) ?? Q(s) ?? Q(r.id) ?? a?.id, c = Jd.exec(e);
  if (!c && (l === void 0 || n === void 0)) return;
  const h = c && !l?.includes(".") ? `${c[1]}.${l ?? c[2]}` : l, d = n ?? (c ? Number(c[3]) : void 0);
  if (!(!h || d === void 0 || !Number.isSafeInteger(d) || d < 0))
    return {
      stack: h.includes(".") ? h.split(".")[0] : void 0,
      shelf: h,
      bay: d,
      drawer: rt(ye(i.drawer).id),
      shelf_uid: o,
      source: l !== void 0 && n !== void 0 ? "reported" : "disk-name"
    };
}
function eu(i) {
  const e = ye(i.controller), t = ye(e.failed_fan), n = ye(e.failed_power_supply), s = ye(e.cpu), r = Pt(e.frus).map((a) => ye(a)).map((a) => ({ id: Q(a.id) || "", type: Q(a.type), state: Q(a.state) })).filter((a) => a.id), o = {
    over_temperature: Q(e.over_temperature),
    failed_fan_count: rt(t.count),
    failed_fan_message: Q(ye(t.message).message),
    failed_power_supply_count: rt(n.count),
    failed_power_supply_message: Q(ye(n.message).message),
    frus: r.length ? r : void 0,
    nvram_battery_state: Q(ye(i.nvram).battery_state),
    service_processor_state: Q(ye(i.service_processor).state),
    cpu_count: rt(s.count),
    cpu_processor: Q(s.processor),
    board: Q(e.board)
  };
  return Object.values(o).some((a) => a !== void 0) ? o : void 0;
}
function tu(i, e) {
  const t = ye(i), n = Q(t.name) || `Node ${e + 1}`, s = ye(t.ha), r = Pt(s.partners).map(En).filter((l) => !!l), o = t.state ?? t.health ?? t.is_healthy, a = ye(t.metric);
  return {
    uuid: Q(t.uuid) || Q(t.id) || `node-${e + 1}`,
    name: n,
    model: Q(t.model) || "Unknown model",
    serial_number: Q(t.serial_number),
    system_id: Q(t.system_id),
    location: Q(t.location),
    version: Q(t.version) ?? Q(ye(t.version).full),
    state: typeof o == "string" ? lh(o) : qi(o),
    operational_state: Q(t.state),
    uptime_seconds: rt(t.uptime_seconds, t.uptime),
    cpu_percent: rt(t.cpu_percent, a.processor_utilization),
    memory_used_percent: rt(t.memory_used_percent),
    temperature_c: rt(t.temperature_c),
    alerts: Fo(t.alerts),
    ha_enabled: Ds(s.enabled),
    ha_partner_names: r.length ? r : void 0,
    takeover_state: Q(ye(s.takeover).state),
    giveback_state: Q(ye(s.giveback).state),
    controller: eu(t)
  };
}
function nu(i, e, t) {
  const n = ye(i), s = Q(n.name) || `Disk ${e + 1}`, r = Q(n.state), o = Qd(n, s, t), a = Pt(n.aggregates).map(En).filter((c) => !!c), l = rt(n.usable_size, n.physical_size);
  return {
    name: s,
    uid: Q(n.uid) || Q(n.serial_number) || s,
    shelf: o?.shelf ?? Q(n.shelf),
    bay: o?.bay ?? rt(n.bay),
    state: jd(r),
    raw_state: r,
    type: Q(n.type),
    class: Q(n.class),
    container_type: Q(n.container_type),
    capacity_gb: rt(n.capacity_gb) ?? (l !== void 0 ? l / 1e9 : void 0),
    model: Q(n.model),
    vendor: Q(n.vendor),
    serial_number: Q(n.serial_number),
    firmware_version: Q(n.firmware_version),
    rpm: rt(n.rpm),
    node_name: En(n.node),
    home_node_name: En(n.home_node),
    aggregate_names: a.length ? a : void 0,
    location: o
  };
}
function qr(i, e, t) {
  const n = ye(i), s = Q(n.type)?.toLowerCase(), r = t !== "unknown" ? t : s === "ethernet" || s === "fc" ? s : "unknown", o = ye(n.speed), a = r === "ethernet" ? kt(n.speed) : null, l = r === "fc" ? kt(o.configured) : null;
  return {
    uuid: Q(n.uuid) || Q(n.id) || `${r}-port-${e + 1}`,
    name: Q(n.name) || `Port ${e + 1}`,
    type: r,
    state: Kd(n.state),
    speed_gbps: rt(n.speed_gbps) ?? (a !== null ? a / 1e3 : l ?? void 0),
    node_name: Q(n.node_name) ?? En(n.node),
    rx_bps: rt(n.rx_bps),
    tx_bps: rt(n.tx_bps),
    port_type: t === "ethernet" ? s : void 0,
    mac_address: Q(n.mac_address),
    mtu: rt(n.mtu),
    enabled: Ds(n.enabled),
    broadcast_domain: En(n.broadcast_domain)
  };
}
function iu(i, e) {
  const t = ye(i), n = Q(t.state), s = Pt(t.bays).flatMap((r) => {
    const o = ye(r), a = rt(o.id);
    return a !== void 0 && Number.isSafeInteger(a) && a >= 0 ? [{ id: a, has_disk: Ds(o.has_disk) }] : [];
  });
  return {
    uid: Q(t.uid),
    id: Q(t.id) || Q(t.name) || `shelf-${e + 1}`,
    name: Q(t.name),
    model: Q(t.model),
    module_type: Q(t.module_type),
    serial_number: Q(t.serial_number),
    state: Zd(n),
    raw_state: n,
    internal: Ds(t.internal),
    disk_count: rt(t.disk_count),
    local: Ds(t.local),
    connection_type: Q(t.connection_type),
    bay_count: s.length || void 0,
    bays: s.length ? s : void 0,
    location_led: Q(t.location_led)
  };
}
function Sl(i) {
  const e = ye(ye(i.space).block_storage), t = ye(i.space), n = rt(i.size_total_bytes, e.size, t.size), s = rt(i.size_used_bytes, e.used, t.used), r = rt(i.size_available_bytes, e.available, t.available) ?? (n !== void 0 && s !== void 0 ? Math.max(0, n - s) : void 0);
  return { total: n, used: s, available: r };
}
class su {
  static discover(e, t) {
    if (!e?.states) return null;
    const n = Object.values(e.states), s = new Set([
      t.entities?.topology_sensor,
      t.entities?.cluster_health,
      t.entities?.disk_overview,
      t.entities?.performance_iops,
      t.entities?.performance_latency,
      t.entities?.performance_throughput,
      ...t.entities?.node_health || []
    ].filter(($) => !!$)), r = ($) => {
      if (s.has($.entity_id)) return !0;
      if (t.entity_prefix && !$.entity_id.startsWith(t.entity_prefix)) return !1;
      if (t.cluster_name) {
        const Y = ye($.attributes), M = Q(Y.cluster_name) ?? Q(ye(Y.cluster).name);
        if (M && M.toLowerCase() !== t.cluster_name.toLowerCase()) return !1;
      }
      return !0;
    }, o = t.auto_discovery !== !1, a = ($) => {
      if (!o || !r($)) return !1;
      const Y = ye($.attributes), M = Q(Y.friendly_name)?.toLowerCase() || "";
      return $.entity_id.toLowerCase().includes("topology") || M.includes("topology") || Q(ye(Y.cluster).name) !== void 0 && Array.isArray(Y.nodes);
    }, l = ($) => {
      if (!o || !r($)) return !1;
      const Y = ye($.attributes);
      return Q(Y.cluster_name) !== void 0 || Array.isArray(Y.nodes) || Array.isArray(Y.shelves) || Array.isArray(Y.aggregates) || Array.isArray(Y.disks) || Array.isArray(Y.volumes);
    }, c = t.entities?.topology_sensor ? e.states[t.entities.topology_sensor] : n.find(a) ?? n.find(($) => l($) && Pt(ye($.attributes).nodes).length > 0) ?? n.find(l), h = ye(c?.attributes), d = ye(h.cluster), u = ($, Y, M) => n.find((v) => {
      if ($ && v.entity_id === $) return !0;
      if (!o || !r(v) || M && !v.entity_id.startsWith(`${M}.`)) return !1;
      const k = v.entity_id.toLowerCase(), q = Q(ye(v.attributes).friendly_name)?.toLowerCase() || "";
      return Y.some((Z) => k.includes(Z) || q.includes(Z));
    }), m = t.entities?.cluster_health ? e.states[t.entities.cluster_health] : u(void 0, ["cluster_health", "cluster health"], "binary_sensor"), _ = [
      ...(t.entities?.node_health || []).map(($) => e.states[$]).filter(Boolean),
      ...n.filter(($) => {
        if (!o || !r($) || !$.entity_id.startsWith("binary_sensor.") || t.entities?.node_health?.includes($.entity_id)) return !1;
        const Y = $.entity_id.toLowerCase(), M = Q(ye($.attributes).friendly_name)?.toLowerCase() || "";
        return Y.includes("node_health") || M.includes("node") && M.includes("health");
      })
    ], g = ($) => Q(ye($.attributes).node_name) || ch($, "").replace(/NetApp Node | Health|Node: /gi, "").trim(), p = ($) => {
      const Y = Q(ye($.attributes).node_state);
      return Y ? lh(Y) : qi($.state);
    }, f = Pt(h.nodes), E = f.map(tu);
    _.forEach(($) => {
      const Y = ye($.attributes), M = g($) || "Node", v = Fo(Y.recent_alerts), k = E.find((q) => q.name.toLowerCase() === M.toLowerCase());
      if (k) {
        const q = p($);
        (q !== "unknown" || k.state === "unknown") && (k.state = q), k.operational_state = k.operational_state ?? Q(Y.node_state), k.health_entity_id = $.entity_id, v.length && (k.alerts = v);
      } else (!f.length || t.entities?.node_health?.includes($.entity_id)) && E.push({
        uuid: $.entity_id,
        name: M,
        model: "Unknown model",
        state: p($),
        operational_state: Q(Y.node_state),
        health_entity_id: $.entity_id,
        alerts: v
      });
    });
    const w = Pt(h.aggregates).map(($, Y) => {
      const M = ye($), { total: v, used: k, available: q } = Sl(M);
      return {
        uuid: Q(M.uuid) || Q(M.id) || `aggregate-${Y + 1}`,
        name: Q(M.name) || `Aggregate ${Y + 1}`,
        state: Q(M.state) || "unknown",
        size_total_bytes: v,
        size_used_bytes: k,
        size_available_bytes: q,
        used_percent: rt(M.used_percent) ?? Ml(v, k),
        raid_type: Q(M.raid_type) ?? Q(ye(ye(M.block_storage).primary).raid_type),
        disk_count: rt(M.disk_count, ye(ye(M.block_storage).primary).disk_count),
        node_name: Q(M.node_name) ?? En(M.home_node)
      };
    }), b = n.filter(($) => {
      if (!o || !r($)) return !1;
      const Y = $.entity_id.toLowerCase();
      return Y.includes("aggregate") && (Y.includes("usage") || Y.includes("percent"));
    });
    b.forEach(($) => {
      const Y = bl($, "Aggregate"), M = kt($.state), v = w.find((k) => k.name.toLowerCase() === Y.toLowerCase());
      v ? v.used_percent = M : w.push({
        uuid: $.entity_id,
        name: Y,
        state: "unknown",
        size_total_bytes: void 0,
        size_used_bytes: void 0,
        size_available_bytes: void 0,
        used_percent: M
      });
    });
    const C = Pt(h.volumes).map(($, Y) => {
      const M = ye($), { total: v, used: k, available: q } = Sl(M), Z = ye(M.metric), j = kt(ye(Z.latency).total);
      return {
        uuid: Q(M.uuid) || Q(M.id) || `volume-${Y + 1}`,
        name: Q(M.name) || `Volume ${Y + 1}`,
        state: Q(M.state) || "unknown",
        size_total_bytes: v,
        size_used_bytes: k,
        size_available_bytes: q,
        used_percent: rt(M.used_percent) ?? Ml(v, k),
        aggregate_name: Q(M.aggregate_name) ?? En(Pt(M.aggregates)[0]),
        svm_name: Q(M.svm_name) ?? En(M.svm),
        type: Q(M.type),
        efficiency_ratio: rt(M.efficiency_ratio),
        iops: rt(M.iops, ye(Z.iops).total),
        latency_ms: rt(M.latency_ms) ?? (j !== null ? j / 1e3 : void 0),
        throughput_bps: rt(M.throughput_bps, ye(Z.throughput).total)
      };
    }), T = n.filter(($) => {
      if (!o || !r($)) return !1;
      const Y = $.entity_id.toLowerCase();
      return Y.includes("volume") && (Y.includes("usage") || Y.includes("percent"));
    });
    T.forEach(($) => {
      const Y = bl($, "Volume"), M = kt($.state), v = C.find((k) => k.name.toLowerCase() === Y.toLowerCase());
      v ? v.used_percent = M : C.push({
        uuid: $.entity_id,
        name: Y,
        state: "unknown",
        used_percent: M
      });
    });
    const A = t.entities?.disk_overview ? e.states[t.entities.disk_overview] : u(void 0, ["disk_overview", "disk_count", "total_physical_disks", "total physical disks"], "sensor"), D = ye(A?.attributes), S = Pt(h.disks), y = S.length ? S : Pt(D.disks), P = Pt(h.shelves).map(iu), G = y.map(($, Y) => nu($, Y, P)), F = [
      ...Pt(h.ports).map(($, Y) => qr($, Y, "unknown")),
      ...Pt(h.ethernet_ports).map(($, Y) => qr($, Y, "ethernet")),
      ...Pt(h.fc_ports).map(($, Y) => qr($, Y, "fc"))
    ], H = ($, Y, M = [], v = [], k) => {
      const q = M.map(kt).find((ve) => ve !== null);
      if (q !== void 0) return q;
      const Z = $ ? u($, [], "sensor") : n.find((ve) => {
        if (!o || !r(ve) || !ve.entity_id.startsWith("sensor.")) return !1;
        const oe = ve.entity_id.toLowerCase(), me = ye(ve.attributes), Ve = Q(me.friendly_name)?.toLowerCase() || "";
        if (/(?:^|[^a-z0-9])volumes?(?:[^a-z0-9]|$)/.test(oe) || /(?:^|[^a-z0-9])volumes?(?:[^a-z0-9]|$)/.test(Ve) || me.volume_name != null || me.volume != null) return !1;
        const te = /(?:^|[^a-z0-9])cluster(?:[^a-z0-9]|$)/;
        return !te.test(oe) && !te.test(Ve) && oe !== "sensor.ontap_read_iops" && oe !== "sensor.ontap_write_iops" ? !1 : Y.some((fe) => oe.includes(fe) || Ve.includes(fe)) && !v.some((fe) => oe.includes(fe) || Ve.includes(fe));
      });
      if (!Z) return null;
      const j = kt(Z.state);
      return j === null ? null : k ? k(j, Z) : j;
    }, W = ye(d.metric), O = kt(ye(W.latency).total), ee = H(t.entities?.performance_iops, ["total_iops", "iops"], [h.total_iops, ye(W.iops).total], ["read", "write"]), V = H(void 0, ["read_iops"], [h.read_iops, ye(W.iops).read]), re = H(void 0, ["write_iops"], [h.write_iops, ye(W.iops).write]), he = H(
      t.entities?.performance_latency,
      ["average_latency", "avg_latency", "latency"],
      [h.avg_latency_ms, h.latency_ms, O !== null ? O / 1e3 : null],
      ["read", "write"]
    ), _e = ($, Y) => {
      const M = ye(Y.attributes);
      return qd($, M.unit_of_measurement ?? M.native_unit_of_measurement);
    }, Be = H(t.entities?.performance_throughput, ["total_throughput", "throughput"], [h.total_throughput_bps, h.throughput_bps, ye(W.throughput).total], ["read", "write", "nfs", "smb", "san", "snapmirror"], _e), et = H(void 0, ["read_throughput"], [h.read_throughput_bps, ye(W.throughput).read], [], _e), K = H(void 0, ["write_throughput"], [h.write_throughput_bps, ye(W.throughput).write], [], _e), ie = Q(h.cluster_name) || Q(d.name) || Q(h.name) || t.cluster_name, Me = s.size > 0 && [...s].some(($) => !!e.states[$]), le = !!c, Re = !!(A || m || _.length || b.length || T.length) || [ee, V, re, he, Be, et, K].some(($) => $ !== null) || n.some(($) => {
      if (!o || !r($)) return !1;
      const Y = $.entity_id.toLowerCase();
      return Y.includes("netapp") || Y.includes("ontap");
    });
    if (!le && !Me && !Re) return null;
    const Pe = w.length > 0 && w.every(($) => $.size_total_bytes !== void 0) ? w.reduce(($, Y) => $ + (Y.size_total_bytes || 0), 0) : null, Ne = w.length > 0 && w.every(($) => $.size_used_bytes !== void 0) ? w.reduce(($, Y) => $ + (Y.size_used_bytes || 0), 0) : null, ut = Pe !== null && Ne !== null ? Math.max(0, Pe - Ne) : w.length > 0 && w.every(($) => $.size_available_bytes !== void 0) ? w.reduce(($, Y) => $ + (Y.size_available_bytes || 0), 0) : null, Xe = Pe !== null && Pe > 0 && Ne !== null ? Math.round(Ne / Pe * 100) : null, mt = C.length > 0 && C.every(($) => $.iops !== void 0) ? C.reduce(($, Y) => $ + (Y.iops || 0), 0) : null, N = C.length > 0 && C.every(($) => $.throughput_bps !== void 0) ? C.reduce(($, Y) => $ + (Y.throughput_bps || 0), 0) : null, Ot = Object.keys(d).length > 0 && d.healthy === void 0 && m?.state === "off", Ge = qi(m && !Ot ? ye(m.attributes).health ?? m.state : d.healthy ?? h.healthy), $e = E.flatMap(($) => ($.alerts || []).map((Y) => `${$.name}: ${Y}`)), Ae = kt(h.disk_count) ?? (G.length ? G.length : null) ?? kt(A?.state);
    return {
      cluster_name: ie || "NetApp ONTAP Cluster",
      cluster_uuid: Q(h.cluster_uuid) || Q(d.uuid) || Q(h.uuid),
      version: Q(h.version) ?? Q(ye(d.version).full),
      healthy: Ge === "unknown" ? null : Ge === "healthy",
      health_entity_id: m?.entity_id,
      nodes: E,
      aggregates: w,
      volumes: C,
      disks: G,
      disk_count: Ae,
      spare_disk_count: kt(D.spare_disks),
      broken_disk_count: kt(D.broken_disks),
      shelves: P,
      ports: F,
      cifs_shares_count: kt(h.cifs_shares_count) ?? (Array.isArray(h.cifs_shares) ? h.cifs_shares.length : null),
      svms_count: kt(h.svms_count) ?? (Array.isArray(h.svms) ? h.svms.length : null),
      total_capacity_bytes: Pe,
      used_capacity_bytes: Ne,
      available_capacity_bytes: ut,
      overall_used_percent: Xe,
      total_iops: ee ?? mt,
      read_iops: V,
      write_iops: re,
      avg_latency_ms: he,
      read_latency_ms: H(void 0, ["read_latency"], [h.read_latency_ms]),
      write_latency_ms: H(void 0, ["write_latency"], [h.write_latency_ms]),
      total_throughput_bps: Be ?? N,
      read_throughput_bps: et,
      write_throughput_bps: K,
      nfs_throughput_bps: H(void 0, ["nfs_throughput"], [h.nfs_throughput_bps], [], _e),
      smb_throughput_bps: H(void 0, ["smb_throughput"], [h.smb_throughput_bps], [], _e),
      san_throughput_bps: H(void 0, ["san_throughput"], [h.san_throughput_bps], [], _e),
      snapmirror_throughput_bps: H(void 0, ["snapmirror_throughput"], [h.snapmirror_throughput_bps], [], _e),
      alerts: [
        ...$e.filter(($) => !$.endsWith(": No active alerts detected")),
        ...Fo(h.alerts)
      ].filter(($, Y, M) => M.indexOf($) === Y)
    };
  }
}
class ln {
  /**
   * Formats raw bytes to human readable format (KB, MB, GB, TB, PB)
   */
  static formatBytes(e, t = 1) {
    if (e == null || !Number.isFinite(e)) return "—";
    if (e === 0) return "0 B";
    const n = 1024, s = t < 0 ? 0 : t, r = ["B", "KB", "MB", "GB", "TB", "PB", "EB"], o = Math.floor(Math.log(e) / Math.log(n));
    return `${parseFloat((e / Math.pow(n, o)).toFixed(s))} ${r[o]}`;
  }
  /**
   * Formats bits/bytes per second to throughput rate string (KB/s, MB/s, GB/s)
   */
  static formatThroughput(e, t = 1) {
    if (e == null || !Number.isFinite(e)) return "—";
    if (e === 0) return "0 B/s";
    const n = 1024, s = t < 0 ? 0 : t, r = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"], o = Math.floor(Math.log(e) / Math.log(n));
    return `${parseFloat((e / Math.pow(n, o)).toFixed(s))} ${r[o]}`;
  }
  /**
   * Formats integer number to abbreviated metric string (e.g. 12.4k IOPS)
   */
  static formatMetric(e, t = 1) {
    return e == null || !Number.isFinite(e) ? "—" : e >= 1e6 ? `${(e / 1e6).toFixed(t)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(t)}k` : e.toString();
  }
  /**
   * Returns a normalized heat factor 0.0 -> 1.0 based on CPU or load
   */
  static calculateHeatFactor(e) {
    return Number.isFinite(e) ? Math.min(1, Math.max(0, e / 100)) : 0;
  }
}
const It = 25.4, Qe = {
  fas2500Datasheet: {
    title: "NetApp FAS2500 Series datasheet (p. 4)",
    url: "https://www.zones.com/images/pdf/ds-netapp-fas2500-series.pdf"
  },
  fas2500Specs: {
    title: "NetApp FAS2500 technical specifications (archived netapp.com)",
    url: "https://web.archive.org/web/20181112194956id_/https://www.netapp.com/us/products/storage-systems/hybrid-flash-array/fas2500.aspx"
  },
  fas2554Poster: {
    title: "NetApp FAS2554 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2554/manual?p=2"
  },
  fas2552Poster: {
    title: "NetApp FAS2552 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2552/manual?p=2"
  },
  fas2520Poster: {
    title: "NetApp FAS2520 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2520/manual?p=2"
  },
  internalShelfId: {
    title: "NetApp KB: best practices of shelf numbering (internal shelf is ID 0)",
    url: "https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/What_are_the_best_practices_of_shelf_numbering_for_attaching_SAS_shelves_to_a_storage_system"
  },
  shelfSpecs: {
    title: "NetApp disk shelf specifications (DS212C, DS224C, DS460C, DS2246, DS4246)",
    url: "https://hwstoragesolution.com/uploads/DS212C,%20DS224C%20%26%20DS460C.pdf"
  },
  diskShelfOverview: {
    title: "NetApp DS2246 disk shelf overview",
    url: "https://docs.netapp.com/p/ontap-systems/platforms/Disk-Shelf-Overview.pdf"
  },
  ds424xOverview: {
    title: "NetApp DS4243 and DS4246 disk shelf overview",
    url: "https://docs.netapp.com/p/ontap-systems/platforms/Ds4243-And-Ds4246-Disk-Shelf-Overview.pdf"
  },
  sas3Leds: {
    title: "NetApp SAS3 shelves: monitor LEDs",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-monitor-leds.html"
  },
  sas3Psu: {
    title: "NetApp SAS3 shelves: hot-swap a power supply",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-power-supply.html"
  },
  ds2xxcDrive: {
    title: "NetApp DS224C/DS212C: hot-swap a drive",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-drive-ds224c-ds212c.html"
  },
  ds460cDrive: {
    title: "NetApp DS460C: hot-swap a drive",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-drive-ds460c.html"
  },
  shelfProductIds: {
    title: "NetApp KB: shelf product IDs and modules in ONTAP",
    url: "https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/How_do_shelf_product_IDs_and_modules_in_ONTAP_map_to_a_model_of_a_shelf_or_storage_system_with_embedded_storage"
  }
}, ru = /* @__PURE__ */ new Set(["IOM6E", "IOM12E", "IOM12F", "IOM12G", "NSM8E", "NSM16E", "PSM3E"]), ou = /* @__PURE__ */ new Set(["IOM3", "IOM6", "IOM12", "IOM12B", "NSM100", "NSM100B", "NSM140"]);
function au(i) {
  const e = i?.trim().toUpperCase();
  if (e) {
    if (ru.has(e)) return !0;
    if (ou.has(e)) return !1;
  }
}
const wl = { rows: 6, columns: 4, orientation: "horizontal", numbering: "row-major", firstBay: 0 }, lu = { rows: 1, columns: 24, orientation: "vertical", numbering: "row-major", firstBay: 0 }, jr = ["drive form factor", "front bay grid and numbering", "controller A/B position labels", "rear module dimensions"], cu = [
  {
    id: "FAS2554",
    displayName: "NetApp FAS2554",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2554"],
    rackUnits: 4,
    dimensionsMm: { height: 179, width: 447, depth: 560 },
    bays: { count: 24 },
    controllers: { count: 2, haPairInChassis: !0 },
    internalShelfNumber: "0",
    powerSupplies: { count: 4 },
    rear: { arrangement: "central-stack", psuSlots: 4 },
    sources: [Qe.fas2500Datasheet, Qe.fas2500Specs, Qe.fas2554Poster, Qe.internalShelfId, Qe.shelfProductIds],
    unverified: [...jr, "power supply numbering", "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"]
  },
  {
    id: "FAS2552",
    displayName: "NetApp FAS2552",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2552"],
    rackUnits: 2,
    dimensionsMm: { height: 85, width: 447, depth: 480 },
    bays: { count: 24 },
    controllers: { count: 2, haPairInChassis: !0 },
    internalShelfNumber: "0",
    powerSupplies: { count: 2 },
    rear: { arrangement: "controllers-above-psus", psuSlots: 2 },
    sources: [Qe.fas2500Datasheet, Qe.fas2500Specs, Qe.fas2552Poster, Qe.internalShelfId],
    unverified: [...jr, "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"]
  },
  {
    id: "FAS2520",
    displayName: "NetApp FAS2520",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2520"],
    rackUnits: 2,
    dimensionsMm: { height: 87.6, width: 447, depth: 508 },
    bays: { count: 12 },
    controllers: { count: 2, haPairInChassis: !0 },
    internalShelfNumber: "0",
    powerSupplies: { count: 2 },
    rear: { arrangement: "controllers-above-psus", psuSlots: 2 },
    sources: [Qe.fas2500Datasheet, Qe.fas2500Specs, Qe.fas2520Poster, Qe.internalShelfId],
    unverified: [...jr, "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"]
  },
  {
    id: "DS4246",
    displayName: "NetApp DS4246",
    family: "DS424x",
    kind: "disk-shelf",
    modelNames: ["DS4246"],
    rackUnits: 4,
    dimensionsMm: { height: 7 * It, width: 19 * It, depth: 24 * It },
    bays: { count: 24, formFactor: "3.5", grid: wl },
    ioModules: { count: 2, type: "IOM6" },
    rear: { arrangement: "central-stack", psuSlots: 4, moduleLettersVerified: !0 },
    sources: [Qe.shelfSpecs, Qe.ds424xOverview],
    unverified: ["installed power supply count (four PSU bays)", "rear module dimensions"]
  },
  {
    id: "DS4243",
    displayName: "NetApp DS4243",
    family: "DS424x",
    kind: "disk-shelf",
    modelNames: ["DS4243"],
    rackUnits: 4,
    bays: { count: 24, grid: wl },
    ioModules: { count: 2, type: "IOM3" },
    rear: { arrangement: "central-stack", psuSlots: 4, moduleLettersVerified: !0 },
    sources: [Qe.ds424xOverview],
    unverified: [
      "dimensions",
      "drive form factor",
      "installed power supply count (ships with two or four; two-PSU configurations use bays 1 and 4)",
      "rear module dimensions"
    ]
  },
  {
    id: "DS2246",
    displayName: "NetApp DS2246",
    family: "DS2246",
    kind: "disk-shelf",
    modelNames: ["DS2246"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * It, width: 19 * It, depth: 19.1 * It },
    bays: { count: 24, formFactor: "2.5", grid: lu },
    ioModules: { count: 2, type: "IOM6" },
    sources: [Qe.shelfSpecs, Qe.diskShelfOverview],
    unverified: ["rear module arrangement", "power supply count"]
  },
  {
    id: "DS224C",
    displayName: "NetApp DS224C",
    family: "DS2xxC",
    kind: "disk-shelf",
    modelNames: ["DS224C", "DS224-12"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * It, width: 19 * It, depth: 19.1 * It },
    bays: { count: 24, formFactor: "2.5", orientation: "vertical" },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [Qe.shelfSpecs, Qe.ds2xxcDrive, Qe.sas3Leds, Qe.sas3Psu, Qe.shelfProductIds],
    unverified: ["front bay grid and numbering direction", "rear module arrangement"]
  },
  {
    id: "DS212C",
    displayName: "NetApp DS212C",
    family: "DS2xxC",
    kind: "disk-shelf",
    modelNames: ["DS212C", "DS212-12"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * It, width: 19 * It, depth: 19.1 * It },
    bays: { count: 12, formFactor: "3.5", orientation: "horizontal" },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [Qe.shelfSpecs, Qe.ds2xxcDrive, Qe.sas3Leds, Qe.sas3Psu, Qe.shelfProductIds],
    unverified: ["front bay grid and numbering", "rear module arrangement"]
  },
  {
    id: "DS460C",
    displayName: "NetApp DS460C",
    family: "DS460C",
    kind: "disk-shelf",
    modelNames: ["DS460C", "DS46012", "DS460-12"],
    rackUnits: 4,
    dimensionsMm: { height: 7 * It, width: 19 * It, depth: 36 * It },
    bays: { count: 60, drawers: { count: 5, slotsPerDrawer: 12, firstDrawer: 1 } },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [Qe.shelfSpecs, Qe.ds460cDrive, Qe.shelfProductIds],
    unverified: ["slot ordering inside drawers", "rear module arrangement"]
  }
];
function El(i) {
  return i.replace(/\s+/g, "").toUpperCase();
}
function Gi(i) {
  if (!i) return null;
  const e = El(i);
  return cu.find((t) => t.modelNames.some((n) => El(n) === e)) ?? null;
}
const Kt = 44.45, hh = 482.6, Tl = { unknown: -1, healthy: 0, degraded: 1, error: 2 };
function Mr(i) {
  return i.reduce((e, t) => Tl[t] > Tl[e] ? t : e, "unknown");
}
function hu(i) {
  const e = i.controller;
  if (!e) return [];
  const t = [], n = e.over_temperature?.toLowerCase();
  return n === "over" && t.push("error"), n === "normal" && t.push("healthy"), e.failed_fan_count !== void 0 && t.push(e.failed_fan_count > 0 ? "degraded" : "healthy"), e.failed_power_supply_count !== void 0 && t.push(e.failed_power_supply_count > 0 ? "degraded" : "healthy"), t;
}
function du(i) {
  switch (i.state) {
    case "present":
    case "spare":
    case "transitional":
      return "healthy";
    case "degraded":
      return "degraded";
    case "broken":
      return "error";
    default:
      return "unknown";
  }
}
function Al(i) {
  const e = Mr(i.map(du));
  return e === "error" || e === "degraded" ? "degraded" : "unknown";
}
function uu(i) {
  const e = new Map(i.map((l) => [l.name.toLowerCase(), l])), t = new Map(i.map((l) => [l, l])), n = (l) => {
    let c = l;
    for (; t.get(c) !== c; ) c = t.get(c);
    return c;
  };
  i.forEach((l) => {
    l.ha_partner_names?.forEach((c) => {
      const h = e.get(c.toLowerCase());
      h && t.set(n(h), n(l));
    });
  });
  const s = /* @__PURE__ */ new Map();
  i.forEach((l) => {
    const c = n(l);
    s.set(c, [...s.get(c) || [], l]);
  });
  const r = [], o = i.every((l) => !l.ha_partner_names?.length && l.ha_enabled !== !1), a = i.length === 2 ? Gi(i[0].model) : null;
  return o && a?.controllers?.haPairInChassis && a.controllers.count === 2 && Gi(i[1].model) === a ? [{ nodes: [...i], evidence: [{ code: "ha-pair-inferred", params: { nodes: i.map((l) => l.name).join(", ") } }] }] : (s.forEach((l) => {
    const c = Gi(l[0].model), h = l.every((d) => Gi(d.model) === c);
    if (l.length > 1 && c?.controllers?.haPairInChassis && h && l.length <= c.controllers.count) {
      r.push({ nodes: l, evidence: [{ code: "ha-pair-reported", params: { nodes: l.map((d) => d.name).join(", ") } }] });
      return;
    }
    l.forEach((d) => {
      r.push({
        nodes: [d],
        evidence: d.ha_partner_names?.length ? [] : [{ code: "ha-pairing-not-reported" }]
      });
    });
  }), r);
}
function Oo(i) {
  const e = i.split(".");
  return e[e.length - 1];
}
function fu(i, e) {
  const t = /* @__PURE__ */ new Map(), n = (a) => (t.has(a) || t.set(a, { id: a, disks: [] }), t.get(a)), s = /* @__PURE__ */ new Map(), r = (a, l) => !l.uid || !a.record?.uid || a.record.uid === l.uid;
  i.forEach((a) => {
    a.location && n(a.location.shelf).disks.push(a);
  });
  const o = [...t.values()];
  return e.forEach((a) => {
    const l = a.name?.includes(".") ? a.name : a.id, c = a.uid && o.find((u) => u.disks.some((m) => m.location?.shelf_uid === a.uid)), h = l.includes(".") ? [] : o.filter((u) => Oo(u.id) === l);
    let d;
    if (a.uid && (d = s.get(a.uid)), c && r(c, a) && (d = c), !d) {
      const u = l.includes(".") ? t.get(l) : void 0;
      u && r(u, a) && (d = u);
    }
    if (!d && h.length === 1 && r(h[0], a) && (d = h[0]), !d) {
      const u = l.includes(".") ? l : a.id;
      if (a.uid) {
        if (d = s.get(a.uid), !d) {
          let m = u;
          if (t.has(m) && t.get(m)?.record?.uid !== a.uid) {
            m = `${u}:${a.uid}`;
            let _ = 2;
            for (; t.has(m); ) m = `${u}:${a.uid}:${_++}`;
          }
          d = n(m);
        }
      } else
        d = h.length === 1 ? h[0] : n(u);
    }
    a.uid && s.set(a.uid, d), d.record = a, d.internal = a.internal ?? au(a.module_type);
  }), [...t.values()];
}
function Cl(i, e) {
  const t = e?.record, n = e?.disks ?? [], s = /* @__PURE__ */ new Map(), r = !!i?.bays.count;
  let o = 0;
  const a = i?.bays.grid?.firstBay ?? 0;
  for (let p = 0; p < (i?.bays.count ?? 0); p += 1)
    s.set(a + p, { bay: a + p, occupancy: "unknown" });
  const l = (p) => (!r && !s.has(p) && s.set(p, { bay: p, occupancy: "unknown" }), s.get(p));
  t?.bays?.forEach(({ id: p, has_disk: f }) => {
    const E = l(p);
    r && !s.has(p) && (o += 1), E && f !== void 0 && (E.occupancy = f ? "occupied" : "empty");
  });
  const c = [], h = /* @__PURE__ */ new Set();
  n.forEach((p) => {
    const f = p.location.bay, E = l(f);
    !E || h.has(f) ? c.push(p) : E.disk || E.occupancy === "empty" ? (E.disk && c.push(E.disk), c.push(p), h.add(f), E.disk = void 0, E.occupancy = "unknown") : (E.disk = p, E.occupancy = "occupied");
  });
  const d = [...s.values()].sort((p, f) => p.bay - f.bay), u = d.filter((p) => p.occupancy === "occupied").length, m = t?.bays?.some(({ id: p, has_disk: f }) => f && !s.has(p)) ?? !1, _ = t?.disk_count === u && !c.length && !m;
  _ && d.forEach((p) => {
    p.occupancy === "unknown" && (p.occupancy = "empty");
  });
  const g = _ || r && !c.length && !m && t?.disk_count === void 0 && d.every((p) => p.occupancy !== "unknown");
  return { bays: d, baysFromSpec: r, diskMappingKnown: g, unmappedDisks: c, reportedBayOutOfRange: o };
}
const Rl = { "controller-chassis": 2, "disk-shelf": 2 };
function pu(i) {
  const e = i.internal_shelf;
  return typeof e == "string" && e.trim() ? e.split(",").map((t) => t.trim()).filter(Boolean) : Array.isArray(e) ? e.filter((t) => typeof t == "string" && t.trim() !== "") : [];
}
function mu(i, e) {
  const t = i.disks, n = fu(t, i.shelves ?? []), s = t.length > 0, r = uu(i.nodes), o = /* @__PURE__ */ new Set(), a = [], l = t.filter((u) => !u.location), c = [], h = pu(e), d = /* @__PURE__ */ new Set();
  return r.forEach(({ nodes: u, evidence: m }) => {
    const _ = u.find((S) => S.model && S.model !== "Unknown model")?.model, g = Gi(_), p = g?.kind === "controller-chassis" ? g : null, f = new Set(u.map((S) => S.name.toLowerCase())), E = [
      p ? { code: "model-reported", params: { model: _ } } : _ ? { code: "model-not-in-registry", params: { model: _ } } : { code: "model-not-reported" },
      ...m
    ], w = n.filter((S) => {
      if (S.internal === !1 || o.has(S.id)) return !1;
      if (r.length === 1) return !0;
      const y = S.disks.map((P) => P.home_node_name || P.node_name).filter((P) => P !== void 0);
      return y.length > 0 && y.every((P) => f.has(P.toLowerCase()));
    });
    let b = w.filter((S) => S.internal === !0), C = "internal-shelf-reported";
    !b.length && h.length ? (b = w.filter((S) => h.includes(S.id)), C = "internal-shelf-configured", !b.length && p?.internalShelfNumber !== void 0 && (b = w.filter((S) => Oo(S.id) === p.internalShelfNumber), C = "internal-shelf-documented")) : !b.length && p?.internalShelfNumber !== void 0 && (b = w.filter((S) => Oo(S.id) === p.internalShelfNumber), C = "internal-shelf-documented"), b.length > 1 && b.forEach((S) => d.add(S.id));
    const T = b.length === 1 ? b[0] : void 0;
    T ? (o.add(T.id), E.push({ code: C, params: { shelf: T.id } })) : p?.bays.count && s && E.push({ code: "internal-shelf-unknown" }), p?.controllers && E.push({ code: "controller-slots-not-reported" });
    const A = Cl(p, T);
    A.unmappedDisks.length && E.push({ code: "bays-out-of-range", params: { count: A.unmappedDisks.length } }), A.reportedBayOutOfRange && E.push({ code: "bays-out-of-range", params: { count: A.reportedBayOutOfRange } });
    const D = Mr([
      ...u.map((S) => S.state),
      ...u.flatMap(hu),
      T?.record?.state ?? "unknown"
    ]);
    c.push({
      id: `controller:${u.map((S) => S.name).sort().join("+")}`,
      kind: "controller-chassis",
      spec: p,
      identification: p ? "reported" : "unidentified",
      model: _,
      nodes: u,
      shelfIds: T ? [T.id] : [],
      shelf: T?.record,
      rackUnits: p?.rackUnits ?? Rl["controller-chassis"],
      rackUnitsVerified: !!p,
      ...A,
      hardwareHealth: D,
      health: Mr([D, Al(T?.disks ?? [])]),
      evidence: E
    });
  }), n.sort((u, m) => u.id.localeCompare(m.id, void 0, { numeric: !0 })).forEach((u) => {
    const { id: m, disks: _, record: g } = u;
    if (o.has(m)) return;
    if (d.has(m)) {
      a.push(m), l.push(..._);
      return;
    }
    if (u.internal === !0) {
      a.push(m), l.push(..._);
      return;
    }
    const p = e.shelf_models?.[m], f = (S) => {
      const y = Gi(S);
      return y?.kind === "disk-shelf" ? y : null;
    }, E = f(g?.model), w = g?.model ? null : f(p), b = E ?? w, C = g?.model ?? p, T = [g ? { code: "shelf-reported", params: { shelf: m } } : { code: "shelf-from-disk-names", params: { shelf: m } }];
    E ? T.push({ code: "model-reported", params: { model: g.model } }) : w ? T.push({ code: "model-configured", params: { model: p } }) : C ? T.push({ code: "model-not-in-registry", params: { model: C } }) : T.push({ code: "model-not-reported" });
    const A = Cl(b, u);
    A.unmappedDisks.length && T.push({ code: "bays-out-of-range", params: { count: A.unmappedDisks.length } }), A.reportedBayOutOfRange && T.push({ code: "bays-out-of-range", params: { count: A.reportedBayOutOfRange } });
    const D = g?.state ?? "unknown";
    c.push({
      id: `shelf:${m}`,
      kind: "disk-shelf",
      spec: b,
      identification: E ? "reported" : w ? "configured" : "unidentified",
      model: C,
      nodes: [],
      shelfIds: [m],
      shelf: g,
      rackUnits: b?.rackUnits ?? Rl["disk-shelf"],
      rackUnitsVerified: !!b,
      ...A,
      hardwareHealth: D,
      health: Mr([D, Al(_)]),
      evidence: T
    });
  }), {
    enclosures: c,
    unassignedInternalShelves: a,
    unplacedDisks: l,
    diskInventoryReported: s
  };
}
function _u(i) {
  return i.enclosures.map((e) => [
    e.id,
    e.spec?.id ?? `unidentified:${e.model ?? ""}`,
    e.rackUnits,
    e.bays.map((t) => `${t.bay}:${t.occupancy}`).join(","),
    e.nodes.map((t) => t.name).join(",")
  ].join("|")).join(";");
}
const gu = [12, 18, 24, 27, 32, 37, 42, 45, 47, 48], vu = 2, xu = 60;
function Pl(i, e) {
  return i.bottomU < e.bottomU + e.heightU && e.bottomU < i.bottomU + i.heightU;
}
function yu(i) {
  return typeof i == "number" && Number.isInteger(i) && i >= 4 && i <= 60 ? i : null;
}
function Mu(i, e) {
  const t = yu(e.rack_units), n = e.rack_positions || {}, s = [], r = [];
  i.forEach((h) => {
    const d = n[h.id];
    if (d === void 0) return;
    const u = { enclosureId: h.id, bottomU: d, heightU: h.rackUnits, source: "configured" };
    if (!Number.isInteger(d) || d < 1 || d + h.rackUnits - 1 > xu || t !== null && d + h.rackUnits - 1 > t) {
      s.push({ code: "position-invalid", enclosureId: h.id });
      return;
    }
    if (r.some((_) => Pl(_, u))) {
      s.push({ code: "position-overlap", enclosureId: h.id });
      return;
    }
    r.push(u);
  }), i.filter((h) => !r.some((d) => d.enclosureId === h.id)).sort((h, d) => h.kind === d.kind ? 0 : h.kind === "controller-chassis" ? -1 : 1).forEach((h) => {
    const d = { enclosureId: h.id, bottomU: vu, heightU: h.rackUnits, source: "automatic" };
    for (; r.some((u) => Pl(u, d)); ) d.bottomU += 1;
    r.push(d);
  });
  const a = r.reduce((h, d) => Math.max(h, d.bottomU + d.heightU - 1), 0);
  let l = t ?? gu.find((h) => h >= a + 2) ?? a + 2;
  t !== null && a > t && (s.push({ code: "rack-too-small" }), l = a);
  const c = r.filter((h) => h.source === "configured").length;
  return {
    rackUnits: l,
    rackUnitsSource: t !== null ? "configured" : "automatic",
    mode: c === 0 ? "automatic" : c === r.length ? "configured" : "mixed",
    placements: r,
    warnings: s
  };
}
function dh(i, e) {
  if (!e) return [];
  const t = i.w * 0.58, n = Math.max(1, Math.floor(t / 16)), s = Math.ceil(e / n), r = Math.min(17, i.h * 0.48 / s), o = r * 0.5, a = i.y + i.h * 0.49 - ((s - 1) * r + o) / 2;
  return Array.from({ length: e }, (l, c) => ({
    x: i.x + 6 + c % n * 16,
    y: a + Math.floor(c / n) * r,
    w: 12,
    h: o
  }));
}
const li = 17.8, bu = 610, Si = 1.4;
function uh(i, e) {
  const t = e * Kt - 0.8;
  return Math.min(i?.dimensionsMm?.height ?? e * Kt - 1.2, t);
}
function Su(i) {
  return i?.dimensionsMm ? { depth: i.dimensionsMm.depth, verified: !0 } : { depth: bu, verified: !1 };
}
function wu(i, e, t) {
  let n = { rows: 1, columns: Math.max(1, i), orientation: t ?? "vertical", numbering: "row-major", firstBay: 0 }, s = Number.POSITIVE_INFINITY;
  for (let r = 1; r <= Math.max(1, i); r += 1) {
    const o = Math.ceil(i / r);
    if (r * o - i >= o) continue;
    const a = e.w / o / (e.h / r), l = Math.abs(Math.log(a / 4)), c = Math.abs(Math.log(a / 0.25)), h = t ?? (l <= c ? "horizontal" : "vertical"), d = (h === "horizontal" ? l : c) + (r * o - i) * 0.05;
    d < s && (s = d, n = { rows: r, columns: o, orientation: h, numbering: "row-major", firstBay: 0 });
  }
  return n;
}
function Ba(i, e, t) {
  const n = hh, s = uh(i, e), r = { x: li, y: 0, w: n - li * 2, h: s }, o = [
    { x: 0, y: 0, w: li, h: s },
    { x: n - li, y: 0, w: li, h: s }
  ], a = Math.min(6, s * 0.07), l = { x: r.x + 6, y: a, w: r.w - 12, h: s - a * 2 }, c = t ?? (i ? Array.from({ length: i.bays.count }, (f, E) => E) : []), h = i?.bays.drawers;
  if (h) {
    const f = (l.h - Si * (h.count - 1)) / h.count, E = Array.from({ length: h.count }, (C, T) => ({
      x: l.x,
      y: l.y + T * (f + Si),
      w: l.w,
      h: f
    })), w = (l.w - 24) / h.slotsPerDrawer, b = c.map((C) => {
      const T = Math.floor(C / h.slotsPerDrawer), A = C % h.slotsPerDrawer, D = E[Math.min(T, E.length - 1)];
      return {
        bay: C,
        row: T,
        column: A,
        drawer: T + h.firstDrawer,
        x: D.x + 12 + A * w + 0.6,
        y: D.y + D.h * 0.55,
        w: w - 1.2,
        h: D.h * 0.3
      };
    });
    return { width: n, height: s, ears: o, body: r, bayArea: l, bays: b, orientation: "vertical", drawers: E, schematic: !0 };
  }
  const d = i?.bays.grid && !t ? i.bays.grid : void 0, u = d ?? wu(c.length, l, t ? void 0 : i?.bays.orientation), m = (l.w - Si * (u.columns - 1)) / u.columns, _ = (l.h - Si * (u.rows - 1)) / u.rows, p = (d ? c : [...c].sort((f, E) => f - E)).map((f, E) => {
    const w = d ? f - d.firstBay : E, b = Math.floor(w / u.columns), C = w % u.columns;
    return {
      bay: f,
      row: b,
      column: C,
      x: l.x + C * (m + Si),
      y: l.y + b * (_ + Si),
      w: m,
      h: _
    };
  });
  return { width: n, height: s, ears: o, body: r, bayArea: l, bays: p, orientation: u.orientation, drawers: [], schematic: !d };
}
function Bs(i, e) {
  const t = hh, n = uh(i, e), s = { x: li, y: 0, w: t - li * 2, h: n }, r = (g, p, f, E) => ({
    x: s.x + g * s.w,
    y: s.y + p * s.h,
    w: f * s.w,
    h: E * s.h
  }), o = [], a = i?.controllers?.count ?? i?.ioModules?.count ?? 0, l = i?.kind === "controller-chassis" ? "controller" : "iom", c = i?.rear?.psuSlots ?? i?.powerSupplies?.count ?? 0, h = i?.rear?.moduleLettersVerified === !0, d = (g) => {
    const p = String.fromCharCode(65 + g);
    return l === "iom" ? h ? `IOM ${p}` : `IOM ${g + 1}` : h ? `Controller ${p}` : `Controller ${g + 1}`;
  }, u = 0.03, m = 0.04;
  if ((i?.rear?.arrangement ?? "central-stack") === "controllers-above-psus") {
    const p = a ? (1 - u * 2 - m * (a - 1)) / a : 0;
    for (let w = 0; w < a; w += 1)
      o.push({
        ...r(u + w * (p + m), u, p, 0.56),
        kind: l,
        id: String.fromCharCode(65 + w),
        label: d(w)
      });
    const f = u + 0.56 + m, E = c ? (1 - u * 2 - m * (c - 1)) / c : 0;
    for (let w = 0; w < c; w += 1)
      o.push({
        ...r(u + w * (E + m), f, E, 1 - f - u),
        kind: "psu",
        id: String(w + 1),
        label: `PSU ${w + 1}`
      });
  } else {
    const g = c ? 0.16 : 0, p = u + (c ? g + u : 0), f = 1 - p * 2, E = a ? (1 - u * 2 - m * (a - 1)) / a : 0;
    for (let C = 0; C < a; C += 1)
      o.push({
        ...r(p, u + C * (E + m), f, E),
        kind: l,
        id: String.fromCharCode(65 + C),
        label: d(C)
      });
    const w = Math.ceil(c / 2), b = w ? (1 - u * 2 - m * (w - 1)) / w : 0;
    for (let C = 0; C < c; C += 1) {
      const T = C % 2 === 0, A = Math.floor(C / 2);
      o.push({
        ...r(T ? u : 1 - u - g, u + A * (b + m), g, b),
        kind: "psu",
        id: String(C + 1),
        label: `PSU ${C + 1}`
      });
    }
  }
  return { width: t, height: n, body: s, modules: o, schematic: !0, arrangementVerified: !!i?.rear };
}
const Tn = {
  healthy: "#22c55e",
  degraded: "#f59e0b",
  error: "#ef4444",
  unknown: "#64748b"
}, Fr = {
  present: "#22c55e",
  spare: "#38bdf8",
  transitional: "#a78bfa",
  degraded: "#f59e0b",
  broken: "#ef4444",
  unknown: "#94a3b8"
}, Pr = {
  up: "#22c55e",
  down: "#475569",
  degraded: "#f59e0b",
  unknown: "#64748b"
}, fh = "#38bdf8", Bo = "#1e293b", In = 600, Kr = 40, Eu = 430, Zr = 60;
function ct(i) {
  return i.replace(/[&<>"']/g, (e) => {
    switch (e) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&apos;";
    }
  });
}
function za(i, e) {
  return e && i !== "unknown" ? Tn[i] : Bo;
}
function Dl(i, e) {
  return e ? Fr[i?.state ?? "unknown"] : "#64748b";
}
function Te(i) {
  return Number(i.toFixed(2)).toString();
}
function _t(i, e) {
  return `<rect x="${Te(i.x)}" y="${Te(i.y)}" width="${Te(i.w)}" height="${Te(i.h)}" ${e}/>`;
}
function Tu(i) {
  return [i.name, i.raw_state ?? i.state, i.type, i.capacity_gb === void 0 ? void 0 : `${i.capacity_gb} GB`].filter(Boolean).join(" · ");
}
function Au(i) {
  return [...i.nodes].sort((e, t) => e.name.localeCompare(t.name));
}
function ph(i, e, t, n, s, r, o) {
  const a = [], { ears: l, body: c } = e;
  a.push(_t(c, 'fill="#20242b" stroke="#3a4049" stroke-width="0.8" rx="1.5"')), a.push(_t({ x: c.x + 1, y: e.bayArea.y - 0.5, w: c.w - 2, h: e.bayArea.h + 1 }, 'fill="#0f1216"')), l.forEach((_, g) => {
    a.push(_t(_, 'fill="#3b4149" stroke="#4b525c" stroke-width="0.6" rx="1.2"'));
    const p = _.x + _.w / 2, f = g === 0 ? Math.min(18, _.h / 2 - 8) : _.h / 2 - Math.min(12, _.h * 0.15);
    [_.h / 2 - f, _.h / 2 + f].forEach((E) => a.push(`<circle cx="${Te(p)}" cy="${Te(E)}" r="3.2" fill="#aeb5bd"/>`));
  });
  const h = l[0];
  a.push(`<circle class="status-led" cx="${Te(h.x + h.w / 2)}" cy="9" r="2.6" fill="${za(i.hardwareHealth, t)}"/>`);
  const d = i.kind === "disk-shelf" ? i.shelfIds[0]?.split(".").pop() : void 0;
  d !== void 0 && e.height > 60 && (a.push(_t({ x: h.x + 2.5, y: 17, w: h.w - 5, h: 15 }, 'fill="#14090a" rx="1"')), a.push(`<text x="${Te(h.x + h.w / 2)}" y="28.5" fill="#ff8a3d" font-size="11" font-family="Courier New, monospace" font-weight="700" text-anchor="middle">${ct(d.slice(-2))}</text>`));
  const u = l[1], m = i.spec?.displayName ?? (i.model ? `${i.model}?` : "?");
  return a.push(`<text x="${Te(u.x + u.w / 2 + 2.5)}" y="${Te(e.height / 2)}" fill="#d1d5db" font-size="${e.height > 60 ? 7 : 5.5}" font-weight="600" text-anchor="middle" transform="rotate(-90 ${Te(u.x + u.w / 2 + 2.5)} ${Te(e.height / 2)})">${ct(m)}</text>`), e.drawers.length && e.drawers.forEach((_, g) => {
    a.push(_t(_, 'fill="#30353d" stroke="#454c55" stroke-width="0.6" rx="1"')), a.push(_t({ x: _.x + _.w * 0.25, y: _.y + _.h * 0.12, w: _.w * 0.5, h: _.h * 0.16 }, 'fill="#8c939b" rx="1"')), n && a.push(`<text x="${Te(_.x + 4)}" y="${Te(_.y + _.h * 0.3)}" fill="#cbd5e1" font-size="6">${g + 1}</text>`);
  }), e.bays.forEach((_) => {
    const g = i.bays.find((A) => A.bay === _.bay), p = g?.disk, f = s?.enclosureId === i.id && s.bay === _.bay, E = g?.occupancy === "occupied" ? o?.occupied ?? "Bay occupied" : g?.occupancy === "empty" ? o?.empty ?? "Empty bay" : o?.unknown ?? "Occupancy unknown", w = _.drawer !== void 0 ? `${o?.drawer ?? "Drawer"} ${_.drawer}, ${o?.bay ?? "Bay"} ${_.bay}: ${E}` : `${o?.bay ?? "Bay"} ${_.bay}: ${E}`, b = `data-enclosure-id="${ct(i.id)}" data-bay="${_.bay}"${n ? ` aria-label="${ct(w)}" tabindex="0" role="button"` : ""}`, C = { x: _.x + 0.4, y: _.y + 0.4, w: _.w - 0.8, h: _.h - 0.8 }, T = e.orientation === "vertical";
    if (g?.occupancy !== "occupied") {
      const A = g?.occupancy === "empty";
      a.push(
        `<g class="${A ? "bay-empty" : "bay-unknown"}${f ? " selected" : ""}" ${b}>` + _t(C, A ? 'fill="#0b0d10" stroke="#1c2026" stroke-width="0.4" rx="0.9"' : 'fill="url(#bay-unknown-hatch)" stroke="#2b313a" stroke-width="0.4" rx="0.9"') + (n && !e.drawers.length ? `<text x="${Te(C.x + 2.5)}" y="${Te(C.y + Math.min(8, C.h * 0.42))}" fill="#64748b" font-size="${T ? 4.5 : 6}">${_.bay}</text>` : "") + "</g>"
      );
      return;
    }
    if (a.push(`<g class="drive-bay${f ? " selected" : ""}" ${b}>`), p && a.push(`<title>${ct(Tu(p))}</title>`), e.drawers.length)
      a.push(_t(C, `fill="${Dl(p, t)}" rx="0.6"`));
    else {
      const A = T ? { x: C.x + C.w * 0.29, y: C.y + C.h * 0.2, w: C.w * 0.42, h: C.h * 0.62 } : { x: C.x + C.w * 0.1, y: C.y + C.h * 0.48, w: C.w * 0.64, h: C.h * 0.3 }, D = T ? { x: C.x + C.w / 2 - 1.3, y: C.y + 1.5, w: 2.6, h: 2.6 } : { x: C.x + C.w - 7, y: C.y + C.h * 0.2, w: 2.8, h: 2.8 };
      a.push(
        _t(C, 'fill="url(#carrier-vent)" stroke="#4d535c" stroke-width="0.4" rx="0.9"') + _t(A, 'fill="#a4abb3" stroke="#20242b" stroke-width="0.7" rx="1.4"') + _t({ x: A.x + A.w * 0.12, y: A.y + A.h * 0.22, w: A.w * 0.76, h: A.h * 0.56 }, 'fill="#626c77" rx="0.9"') + _t(D, `class="bay-led" fill="${Dl(p, t)}" rx="0.4"`) + (n ? `<text x="${Te(C.x + 2.5)}" y="${Te(C.y + Math.min(8, C.h * 0.42))}" fill="#e5e7eb" font-size="${T ? 4.5 : 6}" font-weight="600">${_.bay}</text>` : "")
      );
    }
    a.push("</g>");
  }), !e.bays.length && !e.drawers.length && a.push(`<text x="${Te(e.width / 2)}" y="${Te(e.height / 2 + 3)}" fill="#94a3b8" font-size="${n ? 9 : 8}" text-anchor="middle">${ct(r)}</text>`), a.join("");
}
function Cu(i, e) {
  const t = Bs(i.spec, i.rackUnits), n = [_t(t.body, 'fill="#20242b" stroke="#3a4049" stroke-width="0.8" rx="1.5"')];
  if (!t.modules.length)
    return n.push(`<text x="${Te(t.width / 2)}" y="${Te(t.height / 2 + 3)}" fill="#94a3b8" font-size="9" text-anchor="middle">${ct(e.labels.rearUnverified)}</text>`), n.join("");
  const s = Au(i), r = t.modules.filter((a) => a.kind === "controller").map((a) => a.id), o = /* @__PURE__ */ new Map();
  return e.ports.forEach((a) => {
    const l = a.node_name?.toLowerCase();
    l && o.set(l, [...o.get(l) || [], a]);
  }), t.modules.forEach((a) => {
    const l = `${a.kind}:${a.id}`, c = e.selection?.enclosureId === i.id && e.selection.moduleId === l, h = a.kind === "controller" ? s[r.indexOf(a.id)] : void 0, d = { x: a.x + 0.6, y: a.y + 0.6, w: a.w - 1.2, h: a.h - 1.2 }, u = a.kind === "controller" ? za(h?.state ?? "unknown", e.showHealth) : Bo, m = a.kind === "controller" && !h, _ = h ? `${a.label} · ${h.name}` : m ? `${a.label} ?` : a.label, g = [
      `<g class="rear-module${c ? " selected" : ""}" data-enclosure-id="${ct(i.id)}" data-module="${ct(l)}" tabindex="0" role="button">`,
      `<title>${ct(_)}</title>`,
      _t(d, `fill="${m ? "url(#bay-unknown-hatch)" : "#353b43"}" stroke="#4b525c" stroke-width="0.6" rx="1.2"`),
      `<circle cx="${Te(d.x + d.w - 6)}" cy="${Te(d.y + 6)}" r="2.2" fill="${u}"/>`,
      `<text x="${Te(d.x + 4)}" y="${Te(d.y + Math.min(11, d.h * 0.3))}" fill="#e2e8f0" font-size="${a.kind === "psu" ? 6 : 8}" font-weight="600">${ct(a.kind === "psu" ? a.label : _)}</text>`
    ];
    if (a.kind === "psu") {
      const p = Math.min(d.w, d.h) * 0.3;
      g.push(`<circle cx="${Te(d.x + d.w / 2)}" cy="${Te(d.y + d.h * 0.56)}" r="${Te(p)}" fill="url(#vent-pattern)" stroke="#5b636d" stroke-width="0.6"/>`);
    } else m || (g.push(_t({ x: d.x + d.w * 0.66, y: d.y + d.h * 0.2, w: d.w * 0.28, h: d.h * 0.6 }, 'fill="url(#vent-pattern)"')), g.push(_t({ x: d.x + d.w * 0.25, y: d.y + d.h - Math.min(d.h * 0.14, 8) - 1.5, w: d.w * 0.5, h: Math.min(d.h * 0.14, 8) }, 'fill="#8c939b" rx="1"')));
    if (g.push("</g>"), n.push(g.join("")), a.kind === "controller" && h && e.showNetwork) {
      const p = [...o.get(h.name.toLowerCase()) || []].sort((E, w) => E.name.localeCompare(w.name, void 0, { numeric: !0 })), f = dh(a, p.length);
      p.forEach((E, w) => {
        const { x: b, y: C, w: T, h: A } = f[w], D = e.selection?.moduleId === `port:${E.uuid}`;
        n.push(
          `<g class="port${D ? " selected" : ""}" data-enclosure-id="${ct(i.id)}" data-module="${ct(`port:${E.uuid}`)}" tabindex="0" role="button"><title>${ct(`${E.name} · ${E.state}${E.speed_gbps === void 0 ? "" : ` · ${E.speed_gbps} Gbps`}`)}</title>` + _t(f[w], 'fill="#07080a" stroke="#929ba5" stroke-width="0.8" rx="0.6"') + `<circle cx="${Te(b + T - 1.8)}" cy="${Te(C - 1.8)}" r="1.2" fill="${e.showHealth ? Pr[E.state] : Bo}"/>` + (A >= 6 ? `<text x="${Te(b + T / 2)}" y="${Te(C + A + 4.2)}" fill="#cbd5e1" font-size="3.4" text-anchor="middle">${ct(E.name)}</text>` : "") + "</g>"
        );
      });
    }
  }), n.join("");
}
function mh() {
  return `<defs>
    <pattern id="bay-unknown-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="4" height="4" fill="#1c2128"/><rect width="1.4" height="4" fill="#2a313a"/>
    </pattern>
    <pattern id="vent-pattern" width="3" height="3" patternUnits="userSpaceOnUse">
      <rect width="3" height="3" fill="#4a515a"/><circle cx="1.5" cy="1.5" r="0.9" fill="#0b0d10"/>
    </pattern>
    <pattern id="carrier-vent" width="2.6" height="2.6" patternUnits="userSpaceOnUse">
      <rect width="2.6" height="2.6" fill="#3a3f47"/><circle cx="1.3" cy="1.3" r="0.72" fill="#15191e"/>
    </pattern>
  </defs>`;
}
function Ru(i, e, t) {
  const n = t.compact === !0, s = n ? 44 : 70, r = e.rackUnits * Kt, o = s + 24, a = o + r + 24 + Zr + 16, l = In + (n ? 0 : Eu) + 20, c = 10, h = c + (In - 482.6) / 2, d = [mh()];
  return d.push(`<text x="${c}" y="30" fill="var(--primary-text-color, #f8fafc)" font-size="24" font-weight="700">${ct(t.labels.title)}</text>`), n || d.push(`<text x="${c}" y="58" fill="var(--secondary-text-color, #94a3b8)" font-size="17">${ct(t.labels.layoutNote)}</text>`), d.push(_t({ x: c, y: o - 24, w: In, h: r + 48 + Zr }, 'fill="#15181c" stroke="#2b3038" stroke-width="2" rx="4"')), d.push(_t({ x: c + 22, y: o, w: In - 44, h: r }, 'fill="#090b0e"')), d.push(_t({ x: c, y: o + r + 24, w: In, h: Zr }, 'fill="#0e1013" rx="3"')), [c + 22, c + In - 22 - Kr].forEach((u, m) => {
    d.push(_t({ x: u, y: o, w: Kr, h: r }, 'fill="#8d949c"'));
    for (let _ = 0; _ < e.rackUnits; _ += 1) {
      const g = o + _ * Kt;
      d.push(`<line x1="${Te(u)}" x2="${Te(u + Kr)}" y1="${Te(g + Kt)}" y2="${Te(g + Kt)}" stroke="#6b737b" stroke-width="0.6"/>`), [0.17, 0.5, 0.83].forEach((p) => {
        d.push(_t({ x: u + (m === 0 ? 24 : 6), y: g + p * Kt - 4.5, w: 9, h: 9 }, 'fill="#0b0d10"'));
      }), m === 0 && d.push(`<text x="${Te(u + 11)}" y="${Te(g + Kt / 2 + 5)}" fill="#f8fafc" font-size="14" font-weight="700" text-anchor="middle">${e.rackUnits - _}</text>`);
    }
  }), e.placements.forEach((u) => {
    const m = i.find((A) => A.id === u.enclosureId);
    if (!m) return;
    const _ = Ba(m.spec, m.rackUnits, m.baysFromSpec ? void 0 : m.bays.map((A) => A.bay)), g = o + (e.rackUnits - (u.bottomU + u.heightU - 1)) * Kt, p = g + (u.heightU * Kt - _.height) / 2, f = t.selection?.enclosureId === m.id, E = t.labels.enclosureName(m);
    if (d.push(
      `<g class="enclosure${f ? " selected" : ""}" data-enclosure-id="${ct(m.id)}" tabindex="0" role="button" aria-label="${ct(E)}" transform="translate(${Te(h)} ${Te(p)})"><title>${ct(E)}</title>` + ph(m, _, t.showHealth, !1, null, t.labels.noBays(m)) + (f ? _t({ x: -3, y: -3, w: _.width + 6, h: _.height + 6 }, `fill="none" stroke="${fh}" stroke-width="3" rx="3"`) : "") + "</g>"
    ), n) return;
    const w = c + In + 24, b = g + u.heightU * Kt / 2, C = m.rackUnits >= 3 ? 2 : 1, T = C === 2 ? b - 4 : b + 7;
    d.push(`<line x1="${Te(c + In + 2)}" x2="${Te(w - 6)}" y1="${Te(b)}" y2="${Te(b)}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>`), d.push(`<circle cx="${Te(w + 7)}" cy="${Te(T - 7)}" r="6" fill="${za(m.health, t.showHealth)}"/>`), d.push(
      `<text class="enclosure-label" data-enclosure-id="${ct(m.id)}" x="${Te(w + 20)}" y="${Te(T)}" fill="var(--primary-text-color, #f8fafc)" font-size="19" font-weight="700">${ct(E)}</text>`
    ), C === 2 && d.push(`<text x="${Te(w + 20)}" y="${Te(T + 24)}" fill="var(--secondary-text-color, #94a3b8)" font-size="15">${ct(t.labels.enclosureSub(m, u))}</text>`);
  }), `<svg class="rack-svg" viewBox="0 0 ${Te(l)} ${Te(a)}" width="100%" role="group" aria-label="${ct(t.labels.title)}">${d.join("")}</svg>`;
}
function Pu(i, e) {
  const t = Ba(i.spec, i.rackUnits, i.baysFromSpec ? void 0 : i.bays.map((c) => c.bay)), n = 12, s = 26 + e.labels.notes.length * 11, r = t.width + n * 2, o = s + t.height + n * 2, a = e.face === "front" ? ph(i, t, e.showHealth, !0, e.selection, e.labels.noBays, e.labels) : Cu(i, e), l = e.labels.notes.map((c, h) => `<text x="${n}" y="${30 + h * 11}" fill="#f59e0b" font-size="8">${ct(c)}</text>`).join("");
  return `<svg class="enclosure-svg" viewBox="0 0 ${Te(r)} ${Te(o)}" width="100%" role="group" aria-label="${ct(e.labels.title)}">
    ${mh()}
    <text x="${n}" y="17" fill="var(--primary-text-color, #f8fafc)" font-size="11" font-weight="700">${ct(e.labels.title)}</text>
    ${l}
    <g transform="translate(${n} ${Te(s + n)})">${a}</g>
  </svg>`;
}
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Ha = "170", ji = { ROTATE: 0, DOLLY: 1, PAN: 2 }, $i = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, Du = 0, Ll = 1, Lu = 2, _h = 1, gh = 2, yn = 3, Xn = 0, Ft = 1, bn = 2, $n = 0, Ki = 1, Il = 2, Ul = 3, Nl = 4, Iu = 5, ci = 100, Uu = 101, Nu = 102, ku = 103, Fu = 104, Ou = 200, Bu = 201, zu = 202, Hu = 203, zo = 204, Ho = 205, Vu = 206, Gu = 207, $u = 208, Wu = 209, Xu = 210, Yu = 211, qu = 212, ju = 213, Ku = 214, Vo = 0, Go = 1, $o = 2, ns = 3, Wo = 4, Xo = 5, Yo = 6, qo = 7, vh = 0, Zu = 1, Ju = 2, Wn = 0, Qu = 1, ef = 2, tf = 3, xh = 4, nf = 5, sf = 6, rf = 7, yh = 300, is = 301, ss = 302, jo = 303, Ko = 304, Or = 306, rs = 1e3, ui = 1001, Zo = 1002, Xt = 1003, of = 1004, $s = 1005, hn = 1006, Jr = 1007, fi = 1008, Cn = 1009, Mh = 1010, bh = 1011, ks = 1012, Va = 1013, _i = 1014, dn = 1015, zs = 1016, Ga = 1017, $a = 1018, os = 1020, Sh = 35902, wh = 1021, Eh = 1022, sn = 1023, Th = 1024, Ah = 1025, Zi = 1026, as = 1027, Wa = 1028, Xa = 1029, Ch = 1030, Ya = 1031, qa = 1033, br = 33776, Sr = 33777, wr = 33778, Er = 33779, Jo = 35840, Qo = 35841, ea = 35842, ta = 35843, na = 36196, ia = 37492, sa = 37496, ra = 37808, oa = 37809, aa = 37810, la = 37811, ca = 37812, ha = 37813, da = 37814, ua = 37815, fa = 37816, pa = 37817, ma = 37818, _a = 37819, ga = 37820, va = 37821, Tr = 36492, xa = 36494, ya = 36495, Rh = 36283, Ma = 36284, ba = 36285, Sa = 36286, af = 3200, lf = 3201, Ph = 0, cf = 1, Sn = "", Ht = "srgb", cs = "srgb-linear", Br = "linear", ot = "srgb", wi = 7680, kl = 519, hf = 512, df = 513, uf = 514, Dh = 515, ff = 516, pf = 517, mf = 518, _f = 519, Fl = 35044, Ol = "300 es", wn = 2e3, Dr = 2001;
class yi {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    if (this._listeners === void 0) return;
    const s = this._listeners[e];
    if (s !== void 0) {
      const r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    if (this._listeners === void 0) return;
    const n = this._listeners[e.type];
    if (n !== void 0) {
      e.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++)
        s[r].call(this, e);
      e.target = null;
    }
  }
}
const Ct = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let Bl = 1234567;
const Ji = Math.PI / 180, Fs = 180 / Math.PI;
function hs() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Ct[i & 255] + Ct[i >> 8 & 255] + Ct[i >> 16 & 255] + Ct[i >> 24 & 255] + "-" + Ct[e & 255] + Ct[e >> 8 & 255] + "-" + Ct[e >> 16 & 15 | 64] + Ct[e >> 24 & 255] + "-" + Ct[t & 63 | 128] + Ct[t >> 8 & 255] + "-" + Ct[t >> 16 & 255] + Ct[t >> 24 & 255] + Ct[n & 255] + Ct[n >> 8 & 255] + Ct[n >> 16 & 255] + Ct[n >> 24 & 255]).toLowerCase();
}
function Dt(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function ja(i, e) {
  return (i % e + e) % e;
}
function gf(i, e, t, n, s) {
  return n + (i - e) * (s - n) / (t - e);
}
function vf(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}
function Ls(i, e, t) {
  return (1 - t) * i + t * e;
}
function xf(i, e, t, n) {
  return Ls(i, e, 1 - Math.exp(-t * n));
}
function yf(i, e = 1) {
  return e - Math.abs(ja(i, e * 2) - e);
}
function Mf(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
}
function bf(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
}
function Sf(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}
function wf(i, e) {
  return i + Math.random() * (e - i);
}
function Ef(i) {
  return i * (0.5 - Math.random());
}
function Tf(i) {
  i !== void 0 && (Bl = i);
  let e = Bl += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function Af(i) {
  return i * Ji;
}
function Cf(i) {
  return i * Fs;
}
function Rf(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function Pf(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Df(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Lf(i, e, t, n, s) {
  const r = Math.cos, o = Math.sin, a = r(t / 2), l = o(t / 2), c = r((e + n) / 2), h = o((e + n) / 2), d = r((e - n) / 2), u = o((e - n) / 2), m = r((n - e) / 2), _ = o((n - e) / 2);
  switch (s) {
    case "XYX":
      i.set(a * h, l * d, l * u, a * c);
      break;
    case "YZY":
      i.set(l * u, a * h, l * d, a * c);
      break;
    case "ZXZ":
      i.set(l * d, l * u, a * h, a * c);
      break;
    case "XZX":
      i.set(a * h, l * _, l * m, a * c);
      break;
    case "YXY":
      i.set(l * m, a * h, l * _, a * c);
      break;
    case "ZYZ":
      i.set(l * _, l * m, a * h, a * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function Vi(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Ut(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const Qi = {
  DEG2RAD: Ji,
  RAD2DEG: Fs,
  generateUUID: hs,
  clamp: Dt,
  euclideanModulo: ja,
  mapLinear: gf,
  inverseLerp: vf,
  lerp: Ls,
  damp: xf,
  pingpong: yf,
  smoothstep: Mf,
  smootherstep: bf,
  randInt: Sf,
  randFloat: wf,
  randFloatSpread: Ef,
  seededRandom: Tf,
  degToRad: Af,
  radToDeg: Cf,
  isPowerOfTwo: Rf,
  ceilPowerOfTwo: Pf,
  floorPowerOfTwo: Df,
  setQuaternionFromProperEuler: Lf,
  normalize: Ut,
  denormalize: Vi
};
class Ie {
  constructor(e = 0, t = 0) {
    Ie.prototype.isVector2 = !0, this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this;
  }
  clampScalar(e, t) {
    return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Dt(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, o = this.y - e.y;
    return this.x = r * n - o * s + e.x, this.y = r * s + o * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Oe {
  constructor(e, t, n, s, r, o, a, l, c) {
    Oe.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, s, r, o, a, l, c);
  }
  set(e, t, n, s, r, o, a, l, c) {
    const h = this.elements;
    return h[0] = e, h[1] = s, h[2] = a, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[4],
      t[8],
      t[1],
      t[5],
      t[9],
      t[2],
      t[6],
      t[10]
    ), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, s = t.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], d = n[7], u = n[2], m = n[5], _ = n[8], g = s[0], p = s[3], f = s[6], E = s[1], w = s[4], b = s[7], C = s[2], T = s[5], A = s[8];
    return r[0] = o * g + a * E + l * C, r[3] = o * p + a * w + l * T, r[6] = o * f + a * b + l * A, r[1] = c * g + h * E + d * C, r[4] = c * p + h * w + d * T, r[7] = c * f + h * b + d * A, r[2] = u * g + m * E + _ * C, r[5] = u * p + m * w + _ * T, r[8] = u * f + m * b + _ * A, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8];
    return t * o * h - t * a * c - n * r * h + n * a * l + s * r * c - s * o * l;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], d = h * o - a * c, u = a * l - h * r, m = c * r - o * l, _ = t * d + n * u + s * m;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / _;
    return e[0] = d * g, e[1] = (s * c - h * n) * g, e[2] = (a * n - s * o) * g, e[3] = u * g, e[4] = (h * t - s * l) * g, e[5] = (s * r - a * t) * g, e[6] = m * g, e[7] = (n * l - c * t) * g, e[8] = (o * t - n * r) * g, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, n, s, r, o, a) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * o + c * a) + o + e,
      -s * c,
      s * l,
      -s * (-c * o + l * a) + a + t,
      0,
      0,
      1
    ), this;
  }
  //
  scale(e, t) {
    return this.premultiply(Qr.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(Qr.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(Qr.makeTranslation(e, t)), this;
  }
  // for 2D Transforms
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      t,
      0,
      0,
      1
    ), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      n,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(e, t) {
    return this.set(
      e,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let s = 0; s < 9; s++)
      if (t[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Qr = /* @__PURE__ */ new Oe();
function Lh(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function Lr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function If() {
  const i = Lr("canvas");
  return i.style.display = "block", i;
}
const zl = {};
function Cs(i) {
  i in zl || (zl[i] = !0, console.warn(i));
}
function Uf(i, e, t) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
function Nf(i) {
  const e = i.elements;
  e[2] = 0.5 * e[2] + 0.5 * e[3], e[6] = 0.5 * e[6] + 0.5 * e[7], e[10] = 0.5 * e[10] + 0.5 * e[11], e[14] = 0.5 * e[14] + 0.5 * e[15];
}
function kf(i) {
  const e = i.elements;
  e[11] === -1 ? (e[10] = -e[10] - 1, e[14] = -e[14]) : (e[10] = -e[10], e[14] = -e[14] + 1);
}
const Ze = {
  enabled: !0,
  workingColorSpace: cs,
  /**
   * Implementations of supported color spaces.
   *
   * Required:
   *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
   *	- whitePoint: reference white [ x y ]
   *	- transfer: transfer function (pre-defined)
   *	- toXYZ: Matrix3 RGB to XYZ transform
   *	- fromXYZ: Matrix3 XYZ to RGB transform
   *	- luminanceCoefficients: RGB luminance coefficients
   *
   * Optional:
   *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
   *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
   *
   * Reference:
   * - https://www.russellcottrell.com/photo/matrixCalculator.htm
   */
  spaces: {},
  convert: function(i, e, t) {
    return this.enabled === !1 || e === t || !e || !t || (this.spaces[e].transfer === ot && (i.r = An(i.r), i.g = An(i.g), i.b = An(i.b)), this.spaces[e].primaries !== this.spaces[t].primaries && (i.applyMatrix3(this.spaces[e].toXYZ), i.applyMatrix3(this.spaces[t].fromXYZ)), this.spaces[t].transfer === ot && (i.r = es(i.r), i.g = es(i.g), i.b = es(i.b))), i;
  },
  fromWorkingColorSpace: function(i, e) {
    return this.convert(i, this.workingColorSpace, e);
  },
  toWorkingColorSpace: function(i, e) {
    return this.convert(i, e, this.workingColorSpace);
  },
  getPrimaries: function(i) {
    return this.spaces[i].primaries;
  },
  getTransfer: function(i) {
    return i === Sn ? Br : this.spaces[i].transfer;
  },
  getLuminanceCoefficients: function(i, e = this.workingColorSpace) {
    return i.fromArray(this.spaces[e].luminanceCoefficients);
  },
  define: function(i) {
    Object.assign(this.spaces, i);
  },
  // Internal APIs
  _getMatrix: function(i, e, t) {
    return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }
};
function An(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function es(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const Hl = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Vl = [0.2126, 0.7152, 0.0722], Gl = [0.3127, 0.329], $l = /* @__PURE__ */ new Oe().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), Wl = /* @__PURE__ */ new Oe().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
Ze.define({
  [cs]: {
    primaries: Hl,
    whitePoint: Gl,
    transfer: Br,
    toXYZ: $l,
    fromXYZ: Wl,
    luminanceCoefficients: Vl,
    workingColorSpaceConfig: { unpackColorSpace: Ht },
    outputColorSpaceConfig: { drawingBufferColorSpace: Ht }
  },
  [Ht]: {
    primaries: Hl,
    whitePoint: Gl,
    transfer: ot,
    toXYZ: $l,
    fromXYZ: Wl,
    luminanceCoefficients: Vl,
    outputColorSpaceConfig: { drawingBufferColorSpace: Ht }
  }
});
let Ei;
class Ff {
  static getDataURL(e) {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let t;
    if (e instanceof HTMLCanvasElement)
      t = e;
    else {
      Ei === void 0 && (Ei = Lr("canvas")), Ei.width = e.width, Ei.height = e.height;
      const n = Ei.getContext("2d");
      e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = Ei;
    }
    return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", 0.6)) : t.toDataURL("image/png");
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = Lr("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const s = n.getImageData(0, 0, e.width, e.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = An(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(An(t[n] / 255) * 255) : t[n] = An(t[n]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let Of = 0;
class Ih {
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Of++ }), this.uuid = hs(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(eo(s[o].image)) : r.push(eo(s[o]));
      } else
        r = eo(s);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function eo(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Ff.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Bf = 0;
class Tt extends yi {
  constructor(e = Tt.DEFAULT_IMAGE, t = Tt.DEFAULT_MAPPING, n = ui, s = ui, r = hn, o = fi, a = sn, l = Cn, c = Tt.DEFAULT_ANISOTROPY, h = Sn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Bf++ }), this.uuid = hs(), this.name = "", this.source = new Ih(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new Ie(0, 0), this.repeat = new Ie(1, 1), this.center = new Ie(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Oe(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== yh) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case rs:
          e.x = e.x - Math.floor(e.x);
          break;
        case ui:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case Zo:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case rs:
          e.y = e.y - Math.floor(e.y);
          break;
        case ui:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case Zo:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Tt.DEFAULT_IMAGE = null;
Tt.DEFAULT_MAPPING = yh;
Tt.DEFAULT_ANISOTROPY = 1;
class lt {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    lt.prototype.isVector4 = !0, this.x = e, this.y = t, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, n, s) {
    return this.x = e, this.y = t, this.z = n, this.w = s, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, s = this.z, r = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * t + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * t + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * t + o[7] * n + o[11] * s + o[15] * r, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, n, s, r;
    const l = e.elements, c = l[0], h = l[4], d = l[8], u = l[1], m = l[5], _ = l[9], g = l[2], p = l[6], f = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(d - g) < 0.01 && Math.abs(_ - p) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(d + g) < 0.1 && Math.abs(_ + p) < 0.1 && Math.abs(c + m + f - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const w = (c + 1) / 2, b = (m + 1) / 2, C = (f + 1) / 2, T = (h + u) / 4, A = (d + g) / 4, D = (_ + p) / 4;
      return w > b && w > C ? w < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(w), s = T / n, r = A / n) : b > C ? b < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(b), n = T / s, r = D / s) : C < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(C), n = A / r, s = D / r), this.set(n, s, r, t), this;
    }
    let E = Math.sqrt((p - _) * (p - _) + (d - g) * (d - g) + (u - h) * (u - h));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (p - _) / E, this.y = (d - g) / E, this.z = (u - h) / E, this.w = Math.acos((c + m + f - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this.w = Math.max(e.w, Math.min(t.w, this.w)), this;
  }
  clampScalar(e, t) {
    return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this.w = Math.max(e, Math.min(t, this.w)), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class zf extends yi {
  constructor(e = 1, t = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = 1, this.scissor = new lt(0, 0, e, t), this.scissorTest = !1, this.viewport = new lt(0, 0, e, t);
    const s = { width: e, height: t, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: hn,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const r = new Tt(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let n = 0, s = e.textures.length; n < s; n++)
      this.textures[n] = e.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const t = Object.assign({}, e.texture.image);
    return this.texture.source = new Ih(t), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class gi extends zf {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class Uh extends Tt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Xt, this.minFilter = Xt, this.wrapR = ui, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Hf extends Tt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Xt, this.minFilter = Xt, this.wrapR = ui, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class vi {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = s;
  }
  static slerpFlat(e, t, n, s, r, o, a) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], d = n[s + 3];
    const u = r[o + 0], m = r[o + 1], _ = r[o + 2], g = r[o + 3];
    if (a === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = d;
      return;
    }
    if (a === 1) {
      e[t + 0] = u, e[t + 1] = m, e[t + 2] = _, e[t + 3] = g;
      return;
    }
    if (d !== g || l !== u || c !== m || h !== _) {
      let p = 1 - a;
      const f = l * u + c * m + h * _ + d * g, E = f >= 0 ? 1 : -1, w = 1 - f * f;
      if (w > Number.EPSILON) {
        const C = Math.sqrt(w), T = Math.atan2(C, f * E);
        p = Math.sin(p * T) / C, a = Math.sin(a * T) / C;
      }
      const b = a * E;
      if (l = l * p + u * b, c = c * p + m * b, h = h * p + _ * b, d = d * p + g * b, p === 1 - a) {
        const C = 1 / Math.sqrt(l * l + c * c + h * h + d * d);
        l *= C, c *= C, h *= C, d *= C;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = d;
  }
  static multiplyQuaternionsFlat(e, t, n, s, r, o) {
    const a = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], d = r[o], u = r[o + 1], m = r[o + 2], _ = r[o + 3];
    return e[t] = a * _ + h * d + l * m - c * u, e[t + 1] = l * _ + h * u + c * d - a * m, e[t + 2] = c * _ + h * m + a * u - l * d, e[t + 3] = h * _ - a * d - l * u - c * m, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, n, s) {
    return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const n = e._x, s = e._y, r = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(s / 2), d = a(r / 2), u = l(n / 2), m = l(s / 2), _ = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = u * h * d + c * m * _, this._y = c * m * d - u * h * _, this._z = c * h * _ + u * m * d, this._w = c * h * d - u * m * _;
        break;
      case "YXZ":
        this._x = u * h * d + c * m * _, this._y = c * m * d - u * h * _, this._z = c * h * _ - u * m * d, this._w = c * h * d + u * m * _;
        break;
      case "ZXY":
        this._x = u * h * d - c * m * _, this._y = c * m * d + u * h * _, this._z = c * h * _ + u * m * d, this._w = c * h * d - u * m * _;
        break;
      case "ZYX":
        this._x = u * h * d - c * m * _, this._y = c * m * d + u * h * _, this._z = c * h * _ - u * m * d, this._w = c * h * d + u * m * _;
        break;
      case "YZX":
        this._x = u * h * d + c * m * _, this._y = c * m * d + u * h * _, this._z = c * h * _ - u * m * d, this._w = c * h * d - u * m * _;
        break;
      case "XZY":
        this._x = u * h * d - c * m * _, this._y = c * m * d - u * h * _, this._z = c * h * _ + u * m * d, this._w = c * h * d + u * m * _;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const n = t / 2, s = Math.sin(n);
    return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], s = t[4], r = t[8], o = t[1], a = t[5], l = t[9], c = t[2], h = t[6], d = t[10], u = n + a + d;
    if (u > 0) {
      const m = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / m, this._x = (h - l) * m, this._y = (r - c) * m, this._z = (o - s) * m;
    } else if (n > a && n > d) {
      const m = 2 * Math.sqrt(1 + n - a - d);
      this._w = (h - l) / m, this._x = 0.25 * m, this._y = (s + o) / m, this._z = (r + c) / m;
    } else if (a > d) {
      const m = 2 * Math.sqrt(1 + a - n - d);
      this._w = (r - c) / m, this._x = (s + o) / m, this._y = 0.25 * m, this._z = (l + h) / m;
    } else {
      const m = 2 * Math.sqrt(1 + d - n - a);
      this._w = (o - s) / m, this._x = (r + c) / m, this._y = (l + h) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Dt(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const s = Math.min(1, t / n);
    return this.slerp(e, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const n = e._x, s = e._y, r = e._z, o = e._w, a = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + o * a + s * c - r * l, this._y = s * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - s * a, this._w = o * h - n * a - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    const n = this._x, s = this._y, r = this._z, o = this._w;
    let a = o * e._w + n * e._x + s * e._y + r * e._z;
    if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1)
      return this._w = o, this._x = n, this._y = s, this._z = r, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const m = 1 - t;
      return this._w = m * o + t * this._w, this._x = m * n + t * this._x, this._y = m * s + t * this._y, this._z = m * r + t * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, a), d = Math.sin((1 - t) * h) / c, u = Math.sin(t * h) / c;
    return this._w = o * d + this._w * u, this._x = n * d + this._x * u, this._y = s * d + this._y * u, this._z = r * d + this._z * u, this._onChangeCallback(), this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(e),
      s * Math.cos(e),
      r * Math.sin(t),
      r * Math.cos(t)
    );
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class R {
  constructor(e = 0, t = 0, n = 0) {
    R.prototype.isVector3 = !0, this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Xl.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Xl.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, s = this.z, r = e.elements, o = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * o, this;
  }
  applyQuaternion(e) {
    const t = this.x, n = this.y, s = this.z, r = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * s - a * n), h = 2 * (a * t - r * s), d = 2 * (r * n - o * t);
    return this.x = t + l * c + o * d - a * h, this.y = n + l * h + a * c - r * d, this.z = s + l * d + r * h - o * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this;
  }
  clampScalar(e, t) {
    return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const n = e.x, s = e.y, r = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = s * l - r * a, this.y = r * o - n * l, this.z = n * a - s * o, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return to.copy(this).projectOnVector(e), this.sub(to);
  }
  reflect(e) {
    return this.sub(to.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Dt(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
    return t * t + n * n + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    const s = Math.sin(t) * e;
    return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const to = /* @__PURE__ */ new R(), Xl = /* @__PURE__ */ new vi();
class Rn {
  constructor(e = new R(1 / 0, 1 / 0, 1 / 0), t = new R(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(en.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(en.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const n = en.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const n = e.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0)
        for (let o = 0, a = r.count; o < a; o++)
          e.isMesh === !0 ? e.getVertexPosition(o, en) : en.fromBufferAttribute(r, o), en.applyMatrix4(e.matrixWorld), this.expandByPoint(en);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Ws.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ws.copy(n.boundingBox)), Ws.applyMatrix4(e.matrixWorld), this.union(Ws);
    }
    const s = e.children;
    for (let r = 0, o = s.length; r < o; r++)
      this.expandByObject(s[r], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, en), en.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(xs), Xs.subVectors(this.max, xs), Ti.subVectors(e.a, xs), Ai.subVectors(e.b, xs), Ci.subVectors(e.c, xs), Un.subVectors(Ai, Ti), Nn.subVectors(Ci, Ai), Jn.subVectors(Ti, Ci);
    let t = [
      0,
      -Un.z,
      Un.y,
      0,
      -Nn.z,
      Nn.y,
      0,
      -Jn.z,
      Jn.y,
      Un.z,
      0,
      -Un.x,
      Nn.z,
      0,
      -Nn.x,
      Jn.z,
      0,
      -Jn.x,
      -Un.y,
      Un.x,
      0,
      -Nn.y,
      Nn.x,
      0,
      -Jn.y,
      Jn.x,
      0
    ];
    return !no(t, Ti, Ai, Ci, Xs) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !no(t, Ti, Ai, Ci, Xs)) ? !1 : (Ys.crossVectors(Un, Nn), t = [Ys.x, Ys.y, Ys.z], no(t, Ti, Ai, Ci, Xs));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, en).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(en).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (mn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), mn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), mn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), mn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), mn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), mn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), mn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), mn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(mn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const mn = [
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R(),
  /* @__PURE__ */ new R()
], en = /* @__PURE__ */ new R(), Ws = /* @__PURE__ */ new Rn(), Ti = /* @__PURE__ */ new R(), Ai = /* @__PURE__ */ new R(), Ci = /* @__PURE__ */ new R(), Un = /* @__PURE__ */ new R(), Nn = /* @__PURE__ */ new R(), Jn = /* @__PURE__ */ new R(), xs = /* @__PURE__ */ new R(), Xs = /* @__PURE__ */ new R(), Ys = /* @__PURE__ */ new R(), Qn = /* @__PURE__ */ new R();
function no(i, e, t, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    Qn.fromArray(i, r);
    const a = s.x * Math.abs(Qn.x) + s.y * Math.abs(Qn.y) + s.z * Math.abs(Qn.z), l = e.dot(Qn), c = t.dot(Qn), h = n.dot(Qn);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
      return !1;
  }
  return !0;
}
const Vf = /* @__PURE__ */ new Rn(), ys = /* @__PURE__ */ new R(), io = /* @__PURE__ */ new R();
class Mi {
  constructor(e = new R(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : Vf.setFromPoints(e).getCenter(n);
    let s = 0;
    for (let r = 0, o = e.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    ys.subVectors(e, this.center);
    const t = ys.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(ys, s / n), this.radius += s;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (io.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(ys.copy(e.center).add(io)), this.expandByPoint(ys.copy(e.center).sub(io))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _n = /* @__PURE__ */ new R(), so = /* @__PURE__ */ new R(), qs = /* @__PURE__ */ new R(), kn = /* @__PURE__ */ new R(), ro = /* @__PURE__ */ new R(), js = /* @__PURE__ */ new R(), oo = /* @__PURE__ */ new R();
class zr {
  constructor(e = new R(), t = new R(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, _n)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = _n.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (_n.copy(this.origin).addScaledVector(this.direction, t), _n.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, s) {
    so.copy(e).add(t).multiplyScalar(0.5), qs.copy(t).sub(e).normalize(), kn.copy(this.origin).sub(so);
    const r = e.distanceTo(t) * 0.5, o = -this.direction.dot(qs), a = kn.dot(this.direction), l = -kn.dot(qs), c = kn.lengthSq(), h = Math.abs(1 - o * o);
    let d, u, m, _;
    if (h > 0)
      if (d = o * l - a, u = o * a - l, _ = r * h, d >= 0)
        if (u >= -_)
          if (u <= _) {
            const g = 1 / h;
            d *= g, u *= g, m = d * (d + o * u + 2 * a) + u * (o * d + u + 2 * l) + c;
          } else
            u = r, d = Math.max(0, -(o * u + a)), m = -d * d + u * (u + 2 * l) + c;
        else
          u = -r, d = Math.max(0, -(o * u + a)), m = -d * d + u * (u + 2 * l) + c;
      else
        u <= -_ ? (d = Math.max(0, -(-o * r + a)), u = d > 0 ? -r : Math.min(Math.max(-r, -l), r), m = -d * d + u * (u + 2 * l) + c) : u <= _ ? (d = 0, u = Math.min(Math.max(-r, -l), r), m = u * (u + 2 * l) + c) : (d = Math.max(0, -(o * r + a)), u = d > 0 ? r : Math.min(Math.max(-r, -l), r), m = -d * d + u * (u + 2 * l) + c);
    else
      u = o > 0 ? -r : r, d = Math.max(0, -(o * u + a)), m = -d * d + u * (u + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, d), s && s.copy(so).addScaledVector(qs, u), m;
  }
  intersectSphere(e, t) {
    _n.subVectors(e.center, this.origin);
    const n = _n.dot(this.direction), s = _n.dot(_n) - n * n, r = e.radius * e.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, s, r, o, a, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, d = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (n = (e.min.x - u.x) * c, s = (e.max.x - u.x) * c) : (n = (e.max.x - u.x) * c, s = (e.min.x - u.x) * c), h >= 0 ? (r = (e.min.y - u.y) * h, o = (e.max.y - u.y) * h) : (r = (e.max.y - u.y) * h, o = (e.min.y - u.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), d >= 0 ? (a = (e.min.z - u.z) * d, l = (e.max.z - u.z) * d) : (a = (e.max.z - u.z) * d, l = (e.min.z - u.z) * d), n > l || a > s) || ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, _n) !== null;
  }
  intersectTriangle(e, t, n, s, r) {
    ro.subVectors(t, e), js.subVectors(n, e), oo.crossVectors(ro, js);
    let o = this.direction.dot(oo), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    kn.subVectors(this.origin, e);
    const l = a * this.direction.dot(js.crossVectors(kn, js));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(ro.cross(kn));
    if (c < 0 || l + c > o)
      return null;
    const h = -a * kn.dot(oo);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class it {
  constructor(e, t, n, s, r, o, a, l, c, h, d, u, m, _, g, p) {
    it.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, s, r, o, a, l, c, h, d, u, m, _, g, p);
  }
  set(e, t, n, s, r, o, a, l, c, h, d, u, m, _, g, p) {
    const f = this.elements;
    return f[0] = e, f[4] = t, f[8] = n, f[12] = s, f[1] = r, f[5] = o, f[9] = a, f[13] = l, f[2] = c, f[6] = h, f[10] = d, f[14] = u, f[3] = m, f[7] = _, f[11] = g, f[15] = p, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new it().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(e, t, n) {
    return this.set(
      e.x,
      t.x,
      n.x,
      0,
      e.y,
      t.y,
      n.y,
      0,
      e.z,
      t.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(e) {
    const t = this.elements, n = e.elements, s = 1 / Ri.setFromMatrixColumn(e, 0).length(), r = 1 / Ri.setFromMatrixColumn(e, 1).length(), o = 1 / Ri.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, s = e.y, r = e.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), d = Math.sin(r);
    if (e.order === "XYZ") {
      const u = o * h, m = o * d, _ = a * h, g = a * d;
      t[0] = l * h, t[4] = -l * d, t[8] = c, t[1] = m + _ * c, t[5] = u - g * c, t[9] = -a * l, t[2] = g - u * c, t[6] = _ + m * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      const u = l * h, m = l * d, _ = c * h, g = c * d;
      t[0] = u + g * a, t[4] = _ * a - m, t[8] = o * c, t[1] = o * d, t[5] = o * h, t[9] = -a, t[2] = m * a - _, t[6] = g + u * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      const u = l * h, m = l * d, _ = c * h, g = c * d;
      t[0] = u - g * a, t[4] = -o * d, t[8] = _ + m * a, t[1] = m + _ * a, t[5] = o * h, t[9] = g - u * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      const u = o * h, m = o * d, _ = a * h, g = a * d;
      t[0] = l * h, t[4] = _ * c - m, t[8] = u * c + g, t[1] = l * d, t[5] = g * c + u, t[9] = m * c - _, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      const u = o * l, m = o * c, _ = a * l, g = a * c;
      t[0] = l * h, t[4] = g - u * d, t[8] = _ * d + m, t[1] = d, t[5] = o * h, t[9] = -a * h, t[2] = -c * h, t[6] = m * d + _, t[10] = u - g * d;
    } else if (e.order === "XZY") {
      const u = o * l, m = o * c, _ = a * l, g = a * c;
      t[0] = l * h, t[4] = -d, t[8] = c * h, t[1] = u * d + g, t[5] = o * h, t[9] = m * d - _, t[2] = _ * d - m, t[6] = a * h, t[10] = g * d + u;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Gf, e, $f);
  }
  lookAt(e, t, n) {
    const s = this.elements;
    return Gt.subVectors(e, t), Gt.lengthSq() === 0 && (Gt.z = 1), Gt.normalize(), Fn.crossVectors(n, Gt), Fn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Gt.x += 1e-4 : Gt.z += 1e-4, Gt.normalize(), Fn.crossVectors(n, Gt)), Fn.normalize(), Ks.crossVectors(Gt, Fn), s[0] = Fn.x, s[4] = Ks.x, s[8] = Gt.x, s[1] = Fn.y, s[5] = Ks.y, s[9] = Gt.y, s[2] = Fn.z, s[6] = Ks.z, s[10] = Gt.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, s = t.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], d = n[5], u = n[9], m = n[13], _ = n[2], g = n[6], p = n[10], f = n[14], E = n[3], w = n[7], b = n[11], C = n[15], T = s[0], A = s[4], D = s[8], S = s[12], y = s[1], P = s[5], G = s[9], F = s[13], H = s[2], W = s[6], O = s[10], ee = s[14], V = s[3], re = s[7], he = s[11], _e = s[15];
    return r[0] = o * T + a * y + l * H + c * V, r[4] = o * A + a * P + l * W + c * re, r[8] = o * D + a * G + l * O + c * he, r[12] = o * S + a * F + l * ee + c * _e, r[1] = h * T + d * y + u * H + m * V, r[5] = h * A + d * P + u * W + m * re, r[9] = h * D + d * G + u * O + m * he, r[13] = h * S + d * F + u * ee + m * _e, r[2] = _ * T + g * y + p * H + f * V, r[6] = _ * A + g * P + p * W + f * re, r[10] = _ * D + g * G + p * O + f * he, r[14] = _ * S + g * F + p * ee + f * _e, r[3] = E * T + w * y + b * H + C * V, r[7] = E * A + w * P + b * W + C * re, r[11] = E * D + w * G + b * O + C * he, r[15] = E * S + w * F + b * ee + C * _e, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], o = e[1], a = e[5], l = e[9], c = e[13], h = e[2], d = e[6], u = e[10], m = e[14], _ = e[3], g = e[7], p = e[11], f = e[15];
    return _ * (+r * l * d - s * c * d - r * a * u + n * c * u + s * a * m - n * l * m) + g * (+t * l * m - t * c * u + r * o * u - s * o * m + s * c * h - r * l * h) + p * (+t * c * d - t * a * m - r * o * d + n * o * m + r * a * h - n * c * h) + f * (-s * a * h - t * l * d + t * a * u + s * o * d - n * o * u + n * l * h);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    const s = this.elements;
    return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], d = e[9], u = e[10], m = e[11], _ = e[12], g = e[13], p = e[14], f = e[15], E = d * p * c - g * u * c + g * l * m - a * p * m - d * l * f + a * u * f, w = _ * u * c - h * p * c - _ * l * m + o * p * m + h * l * f - o * u * f, b = h * g * c - _ * d * c + _ * a * m - o * g * m - h * a * f + o * d * f, C = _ * d * l - h * g * l - _ * a * u + o * g * u + h * a * p - o * d * p, T = t * E + n * w + s * b + r * C;
    if (T === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / T;
    return e[0] = E * A, e[1] = (g * u * r - d * p * r - g * s * m + n * p * m + d * s * f - n * u * f) * A, e[2] = (a * p * r - g * l * r + g * s * c - n * p * c - a * s * f + n * l * f) * A, e[3] = (d * l * r - a * u * r - d * s * c + n * u * c + a * s * m - n * l * m) * A, e[4] = w * A, e[5] = (h * p * r - _ * u * r + _ * s * m - t * p * m - h * s * f + t * u * f) * A, e[6] = (_ * l * r - o * p * r - _ * s * c + t * p * c + o * s * f - t * l * f) * A, e[7] = (o * u * r - h * l * r + h * s * c - t * u * c - o * s * m + t * l * m) * A, e[8] = b * A, e[9] = (_ * d * r - h * g * r - _ * n * m + t * g * m + h * n * f - t * d * f) * A, e[10] = (o * g * r - _ * a * r + _ * n * c - t * g * c - o * n * f + t * a * f) * A, e[11] = (h * a * r - o * d * r - h * n * c + t * d * c + o * n * m - t * a * m) * A, e[12] = C * A, e[13] = (h * g * s - _ * d * s + _ * n * u - t * g * u - h * n * p + t * d * p) * A, e[14] = (_ * a * s - o * g * s - _ * n * l + t * g * l + o * n * p - t * a * p) * A, e[15] = (o * d * s - h * a * s + h * n * l - t * d * l - o * n * u + t * a * u) * A, this;
  }
  scale(e) {
    const t = this.elements, n = e.x, s = e.y, r = e.z;
    return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, s));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      t,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(e, t) {
    const n = Math.cos(t), s = Math.sin(t), r = 1 - n, o = e.x, a = e.y, l = e.z, c = r * o, h = r * a;
    return this.set(
      c * o + n,
      c * a - s * l,
      c * l + s * a,
      0,
      c * a + s * l,
      h * a + n,
      h * l - s * o,
      0,
      c * l - s * a,
      h * l + s * o,
      r * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(e, t, n) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(e, t, n, s, r, o) {
    return this.set(
      1,
      n,
      r,
      0,
      e,
      1,
      o,
      0,
      t,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(e, t, n) {
    const s = this.elements, r = t._x, o = t._y, a = t._z, l = t._w, c = r + r, h = o + o, d = a + a, u = r * c, m = r * h, _ = r * d, g = o * h, p = o * d, f = a * d, E = l * c, w = l * h, b = l * d, C = n.x, T = n.y, A = n.z;
    return s[0] = (1 - (g + f)) * C, s[1] = (m + b) * C, s[2] = (_ - w) * C, s[3] = 0, s[4] = (m - b) * T, s[5] = (1 - (u + f)) * T, s[6] = (p + E) * T, s[7] = 0, s[8] = (_ + w) * A, s[9] = (p - E) * A, s[10] = (1 - (u + g)) * A, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
  }
  decompose(e, t, n) {
    const s = this.elements;
    let r = Ri.set(s[0], s[1], s[2]).length();
    const o = Ri.set(s[4], s[5], s[6]).length(), a = Ri.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), e.x = s[12], e.y = s[13], e.z = s[14], tn.copy(this);
    const c = 1 / r, h = 1 / o, d = 1 / a;
    return tn.elements[0] *= c, tn.elements[1] *= c, tn.elements[2] *= c, tn.elements[4] *= h, tn.elements[5] *= h, tn.elements[6] *= h, tn.elements[8] *= d, tn.elements[9] *= d, tn.elements[10] *= d, t.setFromRotationMatrix(tn), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(e, t, n, s, r, o, a = wn) {
    const l = this.elements, c = 2 * r / (t - e), h = 2 * r / (n - s), d = (t + e) / (t - e), u = (n + s) / (n - s);
    let m, _;
    if (a === wn)
      m = -(o + r) / (o - r), _ = -2 * o * r / (o - r);
    else if (a === Dr)
      m = -o / (o - r), _ = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = d, l[12] = 0, l[1] = 0, l[5] = h, l[9] = u, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = m, l[14] = _, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, n, s, r, o, a = wn) {
    const l = this.elements, c = 1 / (t - e), h = 1 / (n - s), d = 1 / (o - r), u = (t + e) * c, m = (n + s) * h;
    let _, g;
    if (a === wn)
      _ = (o + r) * d, g = -2 * d;
    else if (a === Dr)
      _ = r * d, g = -1 * d;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -u, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -m, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -_, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let s = 0; s < 16; s++)
      if (t[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
}
const Ri = /* @__PURE__ */ new R(), tn = /* @__PURE__ */ new it(), Gf = /* @__PURE__ */ new R(0, 0, 0), $f = /* @__PURE__ */ new R(1, 1, 1), Fn = /* @__PURE__ */ new R(), Ks = /* @__PURE__ */ new R(), Gt = /* @__PURE__ */ new R(), Yl = /* @__PURE__ */ new it(), ql = /* @__PURE__ */ new vi();
class un {
  constructor(e = 0, t = 0, n = 0, s = un.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, n, s = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const s = e.elements, r = s[0], o = s[4], a = s[8], l = s[1], c = s[5], h = s[9], d = s[2], u = s[6], m = s[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Dt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, m), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(u, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Dt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, m), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-d, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Dt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-d, m), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Dt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(u, m), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Dt(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-d, r)) : (this._x = 0, this._y = Math.atan2(a, m));
        break;
      case "XZY":
        this._z = Math.asin(-Dt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, m), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return Yl.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Yl, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return ql.setFromEuler(this), this.setFromQuaternion(ql, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
un.DEFAULT_ORDER = "XYZ";
class Ka {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let Wf = 0;
const jl = /* @__PURE__ */ new R(), Pi = /* @__PURE__ */ new vi(), gn = /* @__PURE__ */ new it(), Zs = /* @__PURE__ */ new R(), Ms = /* @__PURE__ */ new R(), Xf = /* @__PURE__ */ new R(), Yf = /* @__PURE__ */ new vi(), Kl = /* @__PURE__ */ new R(1, 0, 0), Zl = /* @__PURE__ */ new R(0, 1, 0), Jl = /* @__PURE__ */ new R(0, 0, 1), Ql = { type: "added" }, qf = { type: "removed" }, Di = { type: "childadded", child: null }, ao = { type: "childremoved", child: null };
class Et extends yi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Wf++ }), this.uuid = hs(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Et.DEFAULT_UP.clone();
    const e = new R(), t = new un(), n = new vi(), s = new R(1, 1, 1);
    function r() {
      n.setFromEuler(t, !1);
    }
    function o() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(r), n._onChange(o), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      modelViewMatrix: {
        value: new it()
      },
      normalMatrix: {
        value: new Oe()
      }
    }), this.matrix = new it(), this.matrixWorld = new it(), this.matrixAutoUpdate = Et.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ka(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Pi.setFromAxisAngle(e, t), this.quaternion.multiply(Pi), this;
  }
  rotateOnWorldAxis(e, t) {
    return Pi.setFromAxisAngle(e, t), this.quaternion.premultiply(Pi), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Kl, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Zl, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Jl, e);
  }
  translateOnAxis(e, t) {
    return jl.copy(e).applyQuaternion(this.quaternion), this.position.add(jl.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Kl, e);
  }
  translateY(e) {
    return this.translateOnAxis(Zl, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Jl, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(gn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? Zs.copy(e) : Zs.set(e, t, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Ms.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? gn.lookAt(Ms, Zs, this.up) : gn.lookAt(Zs, Ms, this.up), this.quaternion.setFromRotationMatrix(gn), s && (gn.extractRotation(s.matrixWorld), Pi.setFromRotationMatrix(gn), this.quaternion.premultiply(Pi.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Ql), Di.child = e, this.dispatchEvent(Di), Di.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(qf), ao.child = e, this.dispatchEvent(ao), ao.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), gn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), gn.multiply(e.parent.matrixWorld)), e.applyMatrix4(gn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Ql), Di.child = e, this.dispatchEvent(Di), Di.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(e, t);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ms, e, Xf), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ms, Yf, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let n = 0, s = t.length; n < s; n++)
      t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, s = t.length; n < s; n++)
      t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let n = 0, s = t.length; n < s; n++)
      t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    const n = this.parent;
    if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++)
        s[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const d = l[c];
            r(e.shapes, d);
          }
        else
          r(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(r(e.materials, this.material[l]));
        s.material = a;
      } else
        s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        s.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      const a = o(e.geometries), l = o(e.materials), c = o(e.textures), h = o(e.images), d = o(e.shapes), u = o(e.skeletons), m = o(e.animations), _ = o(e.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), d.length > 0 && (n.shapes = d), u.length > 0 && (n.skeletons = u), m.length > 0 && (n.animations = m), _.length > 0 && (n.nodes = _);
    }
    return n.object = s, n;
    function o(a) {
      const l = [];
      for (const c in a) {
        const h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let n = 0; n < e.children.length; n++) {
        const s = e.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
Et.DEFAULT_UP = /* @__PURE__ */ new R(0, 1, 0);
Et.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const nn = /* @__PURE__ */ new R(), vn = /* @__PURE__ */ new R(), lo = /* @__PURE__ */ new R(), xn = /* @__PURE__ */ new R(), Li = /* @__PURE__ */ new R(), Ii = /* @__PURE__ */ new R(), ec = /* @__PURE__ */ new R(), co = /* @__PURE__ */ new R(), ho = /* @__PURE__ */ new R(), uo = /* @__PURE__ */ new R(), fo = /* @__PURE__ */ new lt(), po = /* @__PURE__ */ new lt(), mo = /* @__PURE__ */ new lt();
class Zt {
  constructor(e = new R(), t = new R(), n = new R()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, s) {
    s.subVectors(n, t), nn.subVectors(e, t), s.cross(nn);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(e, t, n, s, r) {
    nn.subVectors(s, t), vn.subVectors(n, t), lo.subVectors(e, t);
    const o = nn.dot(nn), a = nn.dot(vn), l = nn.dot(lo), c = vn.dot(vn), h = vn.dot(lo), d = o * c - a * a;
    if (d === 0)
      return r.set(0, 0, 0), null;
    const u = 1 / d, m = (c * l - a * h) * u, _ = (o * h - a * l) * u;
    return r.set(1 - m - _, _, m);
  }
  static containsPoint(e, t, n, s) {
    return this.getBarycoord(e, t, n, s, xn) === null ? !1 : xn.x >= 0 && xn.y >= 0 && xn.x + xn.y <= 1;
  }
  static getInterpolation(e, t, n, s, r, o, a, l) {
    return this.getBarycoord(e, t, n, s, xn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, xn.x), l.addScaledVector(o, xn.y), l.addScaledVector(a, xn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, s, r, o) {
    return fo.setScalar(0), po.setScalar(0), mo.setScalar(0), fo.fromBufferAttribute(e, t), po.fromBufferAttribute(e, n), mo.fromBufferAttribute(e, s), o.setScalar(0), o.addScaledVector(fo, r.x), o.addScaledVector(po, r.y), o.addScaledVector(mo, r.z), o;
  }
  static isFrontFacing(e, t, n, s) {
    return nn.subVectors(n, t), vn.subVectors(e, t), nn.cross(vn).dot(s) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, s) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
  }
  setFromAttributeAndIndices(e, t, n, s) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return nn.subVectors(this.c, this.b), vn.subVectors(this.a, this.b), nn.cross(vn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Zt.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Zt.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, s, r) {
    return Zt.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
  }
  containsPoint(e) {
    return Zt.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Zt.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    Li.subVectors(s, n), Ii.subVectors(r, n), co.subVectors(e, n);
    const l = Li.dot(co), c = Ii.dot(co);
    if (l <= 0 && c <= 0)
      return t.copy(n);
    ho.subVectors(e, s);
    const h = Li.dot(ho), d = Ii.dot(ho);
    if (h >= 0 && d <= h)
      return t.copy(s);
    const u = l * d - h * c;
    if (u <= 0 && l >= 0 && h <= 0)
      return o = l / (l - h), t.copy(n).addScaledVector(Li, o);
    uo.subVectors(e, r);
    const m = Li.dot(uo), _ = Ii.dot(uo);
    if (_ >= 0 && m <= _)
      return t.copy(r);
    const g = m * c - l * _;
    if (g <= 0 && c >= 0 && _ <= 0)
      return a = c / (c - _), t.copy(n).addScaledVector(Ii, a);
    const p = h * _ - m * d;
    if (p <= 0 && d - h >= 0 && m - _ >= 0)
      return ec.subVectors(r, s), a = (d - h) / (d - h + (m - _)), t.copy(s).addScaledVector(ec, a);
    const f = 1 / (p + g + u);
    return o = g * f, a = u * f, t.copy(n).addScaledVector(Li, o).addScaledVector(Ii, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const Nh = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, On = { h: 0, s: 0, l: 0 }, Js = { h: 0, s: 0, l: 0 };
function _o(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class We {
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Ht) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Ze.toWorkingColorSpace(this, t), this;
  }
  setRGB(e, t, n, s = Ze.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Ze.toWorkingColorSpace(this, s), this;
  }
  setHSL(e, t, n, s = Ze.workingColorSpace) {
    if (e = ja(e, 1), t = Dt(t, 0, 1), n = Dt(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - r;
      this.r = _o(o, r, e + 1 / 3), this.g = _o(o, r, e), this.b = _o(o, r, e - 1 / 3);
    }
    return Ze.toWorkingColorSpace(this, s), this;
  }
  setStyle(e, t = Ht) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r;
      const o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              t
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              t
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const r = s[1], o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          t
        );
      if (o === 6)
        return this.setHex(parseInt(r, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Ht) {
    const n = Nh[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = An(e.r), this.g = An(e.g), this.b = An(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = es(e.r), this.g = es(e.g), this.b = es(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ht) {
    return Ze.fromWorkingColorSpace(Rt.copy(this), e), Math.round(Dt(Rt.r * 255, 0, 255)) * 65536 + Math.round(Dt(Rt.g * 255, 0, 255)) * 256 + Math.round(Dt(Rt.b * 255, 0, 255));
  }
  getHexString(e = Ht) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Ze.workingColorSpace) {
    Ze.fromWorkingColorSpace(Rt.copy(this), t);
    const n = Rt.r, s = Rt.g, r = Rt.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
    let l, c;
    const h = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const d = o - a;
      switch (c = h <= 0.5 ? d / (o + a) : d / (2 - o - a), o) {
        case n:
          l = (s - r) / d + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / d + 2;
          break;
        case r:
          l = (n - s) / d + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = Ze.workingColorSpace) {
    return Ze.fromWorkingColorSpace(Rt.copy(this), t), e.r = Rt.r, e.g = Rt.g, e.b = Rt.b, e;
  }
  getStyle(e = Ht) {
    Ze.fromWorkingColorSpace(Rt.copy(this), e);
    const t = Rt.r, n = Rt.g, s = Rt.b;
    return e !== Ht ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(On), this.setHSL(On.h + e, On.s + t, On.l + n);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(On), e.getHSL(Js);
    const n = Ls(On.h, Js.h, t), s = Ls(On.s, Js.s, t), r = Ls(On.l, Js.l, t);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, n = this.g, s = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Rt = /* @__PURE__ */ new We();
We.NAMES = Nh;
let jf = 0;
class ds extends yi {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(e) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: jf++ }), this.uuid = hs(), this.name = "", this.blending = Ki, this.side = Xn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = zo, this.blendDst = Ho, this.blendEquation = ci, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new We(0, 0, 0), this.blendAlpha = 0, this.depthFunc = ns, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = kl, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = wi, this.stencilZFail = wi, this.stencilZPass = wi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const n = e[t];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const s = this[t];
        if (s === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
      }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Ki && (n.blending = this.blending), this.side !== Xn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== zo && (n.blendSrc = this.blendSrc), this.blendDst !== Ho && (n.blendDst = this.blendDst), this.blendEquation !== ci && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== ns && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== kl && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== wi && (n.stencilFail = this.stencilFail), this.stencilZFail !== wi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== wi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      const o = [];
      for (const a in r) {
        const l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      const r = s(e.textures), o = s(e.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let n = null;
    if (t !== null) {
      const s = t.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
        n[r] = t[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Hs extends ds {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.color = new We(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new un(), this.combine = vh, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const xt = /* @__PURE__ */ new R(), Qs = /* @__PURE__ */ new Ie();
class rn {
  constructor(e, t, n = !1) {
    if (Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Fl, this.updateRanges = [], this.gpuType = dn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[e + s] = t.array[n + s];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        Qs.fromBufferAttribute(this, t), Qs.applyMatrix3(e), this.setXY(t, Qs.x, Qs.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        xt.fromBufferAttribute(this, t), xt.applyMatrix3(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.applyMatrix4(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.applyNormalMatrix(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.transformDirection(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Vi(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = Ut(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Vi(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = Ut(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Vi(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = Ut(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Vi(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = Ut(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Vi(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = Ut(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = Ut(t, this.array), n = Ut(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, s) {
    return e *= this.itemSize, this.normalized && (t = Ut(t, this.array), n = Ut(n, this.array), s = Ut(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e *= this.itemSize, this.normalized && (t = Ut(t, this.array), n = Ut(n, this.array), s = Ut(s, this.array), r = Ut(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== Fl && (e.usage = this.usage), e;
  }
}
class kh extends rn {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class Fh extends rn {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class Lt extends rn {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
let Kf = 0;
const qt = /* @__PURE__ */ new it(), go = /* @__PURE__ */ new Et(), Ui = /* @__PURE__ */ new R(), $t = /* @__PURE__ */ new Rn(), bs = /* @__PURE__ */ new Rn(), wt = /* @__PURE__ */ new R();
class on extends yi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Kf++ }), this.uuid = hs(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Lh(e) ? Fh : kh)(e, 1) : this.index = e, this;
  }
  setIndirect(e) {
    return this.indirect = e, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, n = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Oe().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(e), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(e) {
    return qt.makeRotationFromQuaternion(e), this.applyMatrix4(qt), this;
  }
  rotateX(e) {
    return qt.makeRotationX(e), this.applyMatrix4(qt), this;
  }
  rotateY(e) {
    return qt.makeRotationY(e), this.applyMatrix4(qt), this;
  }
  rotateZ(e) {
    return qt.makeRotationZ(e), this.applyMatrix4(qt), this;
  }
  translate(e, t, n) {
    return qt.makeTranslation(e, t, n), this.applyMatrix4(qt), this;
  }
  scale(e, t, n) {
    return qt.makeScale(e, t, n), this.applyMatrix4(qt), this;
  }
  lookAt(e) {
    return go.lookAt(e), go.updateMatrix(), this.applyMatrix4(go.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ui).negate(), this.translate(Ui.x, Ui.y, Ui.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let s = 0, r = e.length; s < r; s++) {
        const o = e[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new Lt(n, 3));
    } else {
      for (let n = 0, s = t.count; n < s; n++) {
        const r = e[n];
        t.setXYZ(n, r.x, r.y, r.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Rn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new R(-1 / 0, -1 / 0, -1 / 0),
        new R(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, s = t.length; n < s; n++) {
          const r = t[n];
          $t.setFromBufferAttribute(r), this.morphTargetsRelative ? (wt.addVectors(this.boundingBox.min, $t.min), this.boundingBox.expandByPoint(wt), wt.addVectors(this.boundingBox.max, $t.max), this.boundingBox.expandByPoint(wt)) : (this.boundingBox.expandByPoint($t.min), this.boundingBox.expandByPoint($t.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Mi());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new R(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if ($t.setFromBufferAttribute(e), t)
        for (let r = 0, o = t.length; r < o; r++) {
          const a = t[r];
          bs.setFromBufferAttribute(a), this.morphTargetsRelative ? (wt.addVectors($t.min, bs.min), $t.expandByPoint(wt), wt.addVectors($t.max, bs.max), $t.expandByPoint(wt)) : ($t.expandByPoint(bs.min), $t.expandByPoint(bs.max));
        }
      $t.getCenter(n);
      let s = 0;
      for (let r = 0, o = e.count; r < o; r++)
        wt.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(wt));
      if (t)
        for (let r = 0, o = t.length; r < o; r++) {
          const a = t[r], l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            wt.fromBufferAttribute(a, c), l && (Ui.fromBufferAttribute(e, c), wt.add(Ui)), s = Math.max(s, n.distanceToSquared(wt));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, s = t.normal, r = t.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new rn(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let D = 0; D < n.count; D++)
      a[D] = new R(), l[D] = new R();
    const c = new R(), h = new R(), d = new R(), u = new Ie(), m = new Ie(), _ = new Ie(), g = new R(), p = new R();
    function f(D, S, y) {
      c.fromBufferAttribute(n, D), h.fromBufferAttribute(n, S), d.fromBufferAttribute(n, y), u.fromBufferAttribute(r, D), m.fromBufferAttribute(r, S), _.fromBufferAttribute(r, y), h.sub(c), d.sub(c), m.sub(u), _.sub(u);
      const P = 1 / (m.x * _.y - _.x * m.y);
      isFinite(P) && (g.copy(h).multiplyScalar(_.y).addScaledVector(d, -m.y).multiplyScalar(P), p.copy(d).multiplyScalar(m.x).addScaledVector(h, -_.x).multiplyScalar(P), a[D].add(g), a[S].add(g), a[y].add(g), l[D].add(p), l[S].add(p), l[y].add(p));
    }
    let E = this.groups;
    E.length === 0 && (E = [{
      start: 0,
      count: e.count
    }]);
    for (let D = 0, S = E.length; D < S; ++D) {
      const y = E[D], P = y.start, G = y.count;
      for (let F = P, H = P + G; F < H; F += 3)
        f(
          e.getX(F + 0),
          e.getX(F + 1),
          e.getX(F + 2)
        );
    }
    const w = new R(), b = new R(), C = new R(), T = new R();
    function A(D) {
      C.fromBufferAttribute(s, D), T.copy(C);
      const S = a[D];
      w.copy(S), w.sub(C.multiplyScalar(C.dot(S))).normalize(), b.crossVectors(T, S);
      const P = b.dot(l[D]) < 0 ? -1 : 1;
      o.setXYZW(D, w.x, w.y, w.z, P);
    }
    for (let D = 0, S = E.length; D < S; ++D) {
      const y = E[D], P = y.start, G = y.count;
      for (let F = P, H = P + G; F < H; F += 3)
        A(e.getX(F + 0)), A(e.getX(F + 1)), A(e.getX(F + 2));
    }
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new rn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let u = 0, m = n.count; u < m; u++)
          n.setXYZ(u, 0, 0, 0);
      const s = new R(), r = new R(), o = new R(), a = new R(), l = new R(), c = new R(), h = new R(), d = new R();
      if (e)
        for (let u = 0, m = e.count; u < m; u += 3) {
          const _ = e.getX(u + 0), g = e.getX(u + 1), p = e.getX(u + 2);
          s.fromBufferAttribute(t, _), r.fromBufferAttribute(t, g), o.fromBufferAttribute(t, p), h.subVectors(o, r), d.subVectors(s, r), h.cross(d), a.fromBufferAttribute(n, _), l.fromBufferAttribute(n, g), c.fromBufferAttribute(n, p), a.add(h), l.add(h), c.add(h), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(g, l.x, l.y, l.z), n.setXYZ(p, c.x, c.y, c.z);
        }
      else
        for (let u = 0, m = t.count; u < m; u += 3)
          s.fromBufferAttribute(t, u + 0), r.fromBufferAttribute(t, u + 1), o.fromBufferAttribute(t, u + 2), h.subVectors(o, r), d.subVectors(s, r), h.cross(d), n.setXYZ(u + 0, h.x, h.y, h.z), n.setXYZ(u + 1, h.x, h.y, h.z), n.setXYZ(u + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      wt.fromBufferAttribute(e, t), wt.normalize(), e.setXYZ(t, wt.x, wt.y, wt.z);
  }
  toNonIndexed() {
    function e(a, l) {
      const c = a.array, h = a.itemSize, d = a.normalized, u = new c.constructor(l.length * h);
      let m = 0, _ = 0;
      for (let g = 0, p = l.length; g < p; g++) {
        a.isInterleavedBufferAttribute ? m = l[g] * a.data.stride + a.offset : m = l[g] * h;
        for (let f = 0; f < h; f++)
          u[_++] = c[m++];
      }
      return new rn(u, h, d);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new on(), n = this.index.array, s = this.attributes;
    for (const a in s) {
      const l = s[a], c = e(l, n);
      t.setAttribute(a, c);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const l = [], c = r[a];
      for (let h = 0, d = c.length; h < d; h++) {
        const u = c[h], m = e(u, n);
        l.push(m);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let d = 0, u = c.length; d < u; d++) {
        const m = c[d];
        h.push(m.toJSON(e.data));
      }
      h.length > 0 && (s[l] = h, r = !0);
    }
    r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone(t));
    const s = e.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(t));
    }
    const r = e.morphAttributes;
    for (const c in r) {
      const h = [], d = r[c];
      for (let u = 0, m = d.length; u < m; u++)
        h.push(d[u].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const o = e.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      const d = o[c];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const tc = /* @__PURE__ */ new it(), ei = /* @__PURE__ */ new zr(), er = /* @__PURE__ */ new Mi(), nc = /* @__PURE__ */ new R(), tr = /* @__PURE__ */ new R(), nr = /* @__PURE__ */ new R(), ir = /* @__PURE__ */ new R(), vo = /* @__PURE__ */ new R(), sr = /* @__PURE__ */ new R(), ic = /* @__PURE__ */ new R(), rr = /* @__PURE__ */ new R();
class Ke extends Et {
  constructor(e = new on(), t = new Hs()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    const a = this.morphTargetInfluences;
    if (r && a) {
      sr.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l], d = r[l];
        h !== 0 && (vo.fromBufferAttribute(d, e), o ? sr.addScaledVector(vo, h) : sr.addScaledVector(vo.sub(t), h));
      }
      t.add(sr);
    }
    return t;
  }
  raycast(e, t) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), er.copy(n.boundingSphere), er.applyMatrix4(r), ei.copy(e.ray).recast(e.near), !(er.containsPoint(ei.origin) === !1 && (ei.intersectSphere(er, nc) === null || ei.origin.distanceToSquared(nc) > (e.far - e.near) ** 2)) && (tc.copy(r).invert(), ei.copy(e.ray).applyMatrix4(tc), !(n.boundingBox !== null && ei.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, ei)));
  }
  _computeIntersections(e, t, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, d = r.attributes.normal, u = r.groups, m = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, g = u.length; _ < g; _++) {
          const p = u[_], f = o[p.materialIndex], E = Math.max(p.start, m.start), w = Math.min(a.count, Math.min(p.start + p.count, m.start + m.count));
          for (let b = E, C = w; b < C; b += 3) {
            const T = a.getX(b), A = a.getX(b + 1), D = a.getX(b + 2);
            s = or(this, f, e, n, c, h, d, T, A, D), s && (s.faceIndex = Math.floor(b / 3), s.face.materialIndex = p.materialIndex, t.push(s));
          }
        }
      else {
        const _ = Math.max(0, m.start), g = Math.min(a.count, m.start + m.count);
        for (let p = _, f = g; p < f; p += 3) {
          const E = a.getX(p), w = a.getX(p + 1), b = a.getX(p + 2);
          s = or(this, o, e, n, c, h, d, E, w, b), s && (s.faceIndex = Math.floor(p / 3), t.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, g = u.length; _ < g; _++) {
          const p = u[_], f = o[p.materialIndex], E = Math.max(p.start, m.start), w = Math.min(l.count, Math.min(p.start + p.count, m.start + m.count));
          for (let b = E, C = w; b < C; b += 3) {
            const T = b, A = b + 1, D = b + 2;
            s = or(this, f, e, n, c, h, d, T, A, D), s && (s.faceIndex = Math.floor(b / 3), s.face.materialIndex = p.materialIndex, t.push(s));
          }
        }
      else {
        const _ = Math.max(0, m.start), g = Math.min(l.count, m.start + m.count);
        for (let p = _, f = g; p < f; p += 3) {
          const E = p, w = p + 1, b = p + 2;
          s = or(this, o, e, n, c, h, d, E, w, b), s && (s.faceIndex = Math.floor(p / 3), t.push(s));
        }
      }
  }
}
function Zf(i, e, t, n, s, r, o, a) {
  let l;
  if (e.side === Ft ? l = n.intersectTriangle(o, r, s, !0, a) : l = n.intersectTriangle(s, r, o, e.side === Xn, a), l === null) return null;
  rr.copy(a), rr.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(rr);
  return c < t.near || c > t.far ? null : {
    distance: c,
    point: rr.clone(),
    object: i
  };
}
function or(i, e, t, n, s, r, o, a, l, c) {
  i.getVertexPosition(a, tr), i.getVertexPosition(l, nr), i.getVertexPosition(c, ir);
  const h = Zf(i, e, t, n, tr, nr, ir, ic);
  if (h) {
    const d = new R();
    Zt.getBarycoord(ic, tr, nr, ir, d), s && (h.uv = Zt.getInterpolatedAttribute(s, a, l, c, d, new Ie())), r && (h.uv1 = Zt.getInterpolatedAttribute(r, a, l, c, d, new Ie())), o && (h.normal = Zt.getInterpolatedAttribute(o, a, l, c, d, new R()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const u = {
      a,
      b: l,
      c,
      normal: new R(),
      materialIndex: 0
    };
    Zt.getNormal(tr, nr, ir, u.normal), h.face = u, h.barycoord = d;
  }
  return h;
}
class yt extends on {
  constructor(e = 1, t = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    const l = [], c = [], h = [], d = [];
    let u = 0, m = 0;
    _("z", "y", "x", -1, -1, n, t, e, o, r, 0), _("z", "y", "x", 1, -1, n, t, -e, o, r, 1), _("x", "z", "y", 1, 1, e, n, t, s, o, 2), _("x", "z", "y", 1, -1, e, n, -t, s, o, 3), _("x", "y", "z", 1, -1, e, t, n, s, r, 4), _("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new Lt(c, 3)), this.setAttribute("normal", new Lt(h, 3)), this.setAttribute("uv", new Lt(d, 2));
    function _(g, p, f, E, w, b, C, T, A, D, S) {
      const y = b / A, P = C / D, G = b / 2, F = C / 2, H = T / 2, W = A + 1, O = D + 1;
      let ee = 0, V = 0;
      const re = new R();
      for (let he = 0; he < O; he++) {
        const _e = he * P - F;
        for (let Be = 0; Be < W; Be++) {
          const et = Be * y - G;
          re[g] = et * E, re[p] = _e * w, re[f] = H, c.push(re.x, re.y, re.z), re[g] = 0, re[p] = 0, re[f] = T > 0 ? 1 : -1, h.push(re.x, re.y, re.z), d.push(Be / A), d.push(1 - he / D), ee += 1;
        }
      }
      for (let he = 0; he < D; he++)
        for (let _e = 0; _e < A; _e++) {
          const Be = u + _e + W * he, et = u + _e + W * (he + 1), K = u + (_e + 1) + W * (he + 1), ie = u + (_e + 1) + W * he;
          l.push(Be, et, ie), l.push(et, K, ie), V += 6;
        }
      a.addGroup(m, V, S), m += V, u += ee;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new yt(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function ls(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const s = i[t][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = s.clone() : Array.isArray(s) ? e[t][n] = s.slice() : e[t][n] = s;
    }
  }
  return e;
}
function Nt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = ls(i[t]);
    for (const s in n)
      e[s] = n[s];
  }
  return e;
}
function Jf(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function Oh(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : Ze.workingColorSpace;
}
const Qf = { clone: ls, merge: Nt };
var ep = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, tp = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Yn extends ds {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = ep, this.fragmentShader = tp, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = ls(e.uniforms), this.uniformsGroups = Jf(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture ? t.uniforms[s] = {
        type: "t",
        value: o.toJSON(e).uuid
      } : o && o.isColor ? t.uniforms[s] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? t.uniforms[s] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? t.uniforms[s] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? t.uniforms[s] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? t.uniforms[s] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? t.uniforms[s] = {
        type: "m4",
        value: o.toArray()
      } : t.uniforms[s] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}
class Bh extends Et {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new it(), this.projectionMatrix = new it(), this.projectionMatrixInverse = new it(), this.coordinateSystem = wn;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Bn = /* @__PURE__ */ new R(), sc = /* @__PURE__ */ new Ie(), rc = /* @__PURE__ */ new Ie();
class Wt extends Bh {
  constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = Fs * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const e = Math.tan(Ji * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Fs * 2 * Math.atan(
      Math.tan(Ji * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   */
  getViewBounds(e, t, n) {
    Bn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Bn.x, Bn.y).multiplyScalar(-e / Bn.z), Bn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Bn.x, Bn.y).multiplyScalar(-e / Bn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, sc, rc), t.subVectors(rc, sc);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(e, t, n, s, r, o) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Ji * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * s / l, t -= o.offsetY * n / c, s *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (r += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const Ni = -90, ki = 1;
class np extends Et {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Wt(Ni, ki, e, t);
    s.layers = this.layers, this.add(s);
    const r = new Wt(Ni, ki, e, t);
    r.layers = this.layers, this.add(r);
    const o = new Wt(Ni, ki, e, t);
    o.layers = this.layers, this.add(o);
    const a = new Wt(Ni, ki, e, t);
    a.layers = this.layers, this.add(a);
    const l = new Wt(Ni, ki, e, t);
    l.layers = this.layers, this.add(l);
    const c = new Wt(Ni, ki, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, s, r, o, a, l] = t;
    for (const c of t) this.remove(c);
    if (e === wn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === Dr)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t)
      this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, l, c, h] = this.children, d = e.getRenderTarget(), u = e.getActiveCubeFace(), m = e.getActiveMipmapLevel(), _ = e.xr.enabled;
    e.xr.enabled = !1;
    const g = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0, s), e.render(t, r), e.setRenderTarget(n, 1, s), e.render(t, o), e.setRenderTarget(n, 2, s), e.render(t, a), e.setRenderTarget(n, 3, s), e.render(t, l), e.setRenderTarget(n, 4, s), e.render(t, c), n.texture.generateMipmaps = g, e.setRenderTarget(n, 5, s), e.render(t, h), e.setRenderTarget(d, u, m), e.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class zh extends Tt {
  constructor(e, t, n, s, r, o, a, l, c, h) {
    e = e !== void 0 ? e : [], t = t !== void 0 ? t : is, super(e, t, n, s, r, o, a, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class ip extends gi {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new zh(s, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : !1, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : hn;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, s = new yt(5, 5, 5), r = new Yn({
      name: "CubemapFromEquirect",
      uniforms: ls(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Ft,
      blending: $n
    });
    r.uniforms.tEquirect.value = t;
    const o = new Ke(s, r), a = t.minFilter;
    return t.minFilter === fi && (t.minFilter = hn), new np(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(e, t, n, s) {
    const r = e.getRenderTarget();
    for (let o = 0; o < 6; o++)
      e.setRenderTarget(this, o), e.clear(t, n, s);
    e.setRenderTarget(r);
  }
}
const xo = /* @__PURE__ */ new R(), sp = /* @__PURE__ */ new R(), rp = /* @__PURE__ */ new Oe();
class zn {
  constructor(e = new R(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, s) {
    return this.normal.set(e, t, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    const s = xo.subVectors(n, t).cross(sp.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t) {
    const n = e.delta(xo), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const r = -(e.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(n, r);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const n = t || rp.getNormalMatrix(e), s = this.coplanarPoint(xo).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ti = /* @__PURE__ */ new Mi(), ar = /* @__PURE__ */ new R();
class Za {
  constructor(e = new zn(), t = new zn(), n = new zn(), s = new zn(), r = new zn(), o = new zn()) {
    this.planes = [e, t, n, s, r, o];
  }
  set(e, t, n, s, r, o) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = wn) {
    const n = this.planes, s = e.elements, r = s[0], o = s[1], a = s[2], l = s[3], c = s[4], h = s[5], d = s[6], u = s[7], m = s[8], _ = s[9], g = s[10], p = s[11], f = s[12], E = s[13], w = s[14], b = s[15];
    if (n[0].setComponents(l - r, u - c, p - m, b - f).normalize(), n[1].setComponents(l + r, u + c, p + m, b + f).normalize(), n[2].setComponents(l + o, u + h, p + _, b + E).normalize(), n[3].setComponents(l - o, u - h, p - _, b - E).normalize(), n[4].setComponents(l - a, u - d, p - g, b - w).normalize(), t === wn)
      n[5].setComponents(l + a, u + d, p + g, b + w).normalize();
    else if (t === Dr)
      n[5].setComponents(a, d, g, w).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(ti);
  }
  intersectsSprite(e) {
    return ti.center.set(0, 0, 0), ti.radius = 0.7071067811865476, ti.applyMatrix4(e.matrixWorld), this.intersectsSphere(ti);
  }
  intersectsSphere(e) {
    const t = this.planes, n = e.center, s = -e.radius;
    for (let r = 0; r < 6; r++)
      if (t[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = t[n];
      if (ar.x = s.normal.x > 0 ? e.max.x : e.min.x, ar.y = s.normal.y > 0 ? e.max.y : e.min.y, ar.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(ar) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      if (t[n].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function Hh() {
  let i = null, e = !1, t = null, n = null;
  function s(r, o) {
    t(r, o), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      e !== !0 && t !== null && (n = i.requestAnimationFrame(s), e = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), e = !1;
    },
    setAnimationLoop: function(r) {
      t = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function op(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, l) {
    const c = a.array, h = a.usage, d = c.byteLength, u = i.createBuffer();
    i.bindBuffer(l, u), i.bufferData(l, c, h), a.onUploadCallback();
    let m;
    if (c instanceof Float32Array)
      m = i.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? m = i.HALF_FLOAT : m = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      m = i.SHORT;
    else if (c instanceof Uint32Array)
      m = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      m = i.INT;
    else if (c instanceof Int8Array)
      m = i.BYTE;
    else if (c instanceof Uint8Array)
      m = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      m = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: u,
      type: m,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: d
    };
  }
  function n(a, l, c) {
    const h = l.array, d = l.updateRanges;
    if (i.bindBuffer(c, a), d.length === 0)
      i.bufferSubData(c, 0, h);
    else {
      d.sort((m, _) => m.start - _.start);
      let u = 0;
      for (let m = 1; m < d.length; m++) {
        const _ = d[u], g = d[m];
        g.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          g.start + g.count - _.start
        ) : (++u, d[u] = g);
      }
      d.length = u + 1;
      for (let m = 0, _ = d.length; m < _; m++) {
        const g = d[m];
        i.bufferSubData(
          c,
          g.start * h.BYTES_PER_ELEMENT,
          h,
          g.start,
          g.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = e.get(a);
    l && (i.deleteBuffer(l.buffer), e.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = e.get(a);
      (!h || h.version < a.version) && e.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const c = e.get(a);
    if (c === void 0)
      e.set(a, t(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return {
    get: s,
    remove: r,
    update: o
  };
}
class xi extends on {
  constructor(e = 1, t = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: n,
      heightSegments: s
    };
    const r = e / 2, o = t / 2, a = Math.floor(n), l = Math.floor(s), c = a + 1, h = l + 1, d = e / a, u = t / l, m = [], _ = [], g = [], p = [];
    for (let f = 0; f < h; f++) {
      const E = f * u - o;
      for (let w = 0; w < c; w++) {
        const b = w * d - r;
        _.push(b, -E, 0), g.push(0, 0, 1), p.push(w / a), p.push(1 - f / l);
      }
    }
    for (let f = 0; f < l; f++)
      for (let E = 0; E < a; E++) {
        const w = E + c * f, b = E + c * (f + 1), C = E + 1 + c * (f + 1), T = E + 1 + c * f;
        m.push(w, b, T), m.push(b, C, T);
      }
    this.setIndex(m), this.setAttribute("position", new Lt(_, 3)), this.setAttribute("normal", new Lt(g, 3)), this.setAttribute("uv", new Lt(p, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new xi(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
var ap = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, lp = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, cp = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, hp = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, dp = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, up = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, fp = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, pp = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, mp = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, _p = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, gp = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, vp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, xp = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, yp = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Mp = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, bp = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Sp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, wp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Ep = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Tp = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Ap = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Cp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Rp = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Pp = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Dp = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Lp = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Ip = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Up = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Np = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, kp = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Fp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Op = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Bp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, zp = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Hp = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Vp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Gp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, $p = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Wp = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Xp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Yp = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, qp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, jp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Kp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Zp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Jp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, Qp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, em = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, tm = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, nm = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, im = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, sm = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, rm = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, om = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, am = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, lm = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, cm = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, hm = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, dm = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, um = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, fm = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, pm = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, mm = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, _m = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, gm = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, vm = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, xm = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, ym = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Mm = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, bm = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Sm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, wm = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Em = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Tm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Am = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Cm = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Rm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Pm = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Dm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Lm = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Im = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Um = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Nm = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, km = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Fm = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Om = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Bm = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, zm = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Hm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Vm = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Gm = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, $m = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Wm = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Xm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Ym = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, qm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, jm = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Km = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Zm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Jm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Qm = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, e_ = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, t_ = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, n_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, i_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, s_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, r_ = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const o_ = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, a_ = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, l_ = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, c_ = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, h_ = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, d_ = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, u_ = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, f_ = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, p_ = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, m_ = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, __ = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, g_ = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, v_ = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, x_ = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, y_ = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, M_ = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, b_ = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, S_ = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, w_ = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, E_ = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, T_ = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, A_ = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, C_ = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, R_ = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, P_ = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, D_ = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, L_ = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, I_ = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, U_ = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, N_ = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, k_ = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, F_ = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, O_ = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, B_ = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, He = {
  alphahash_fragment: ap,
  alphahash_pars_fragment: lp,
  alphamap_fragment: cp,
  alphamap_pars_fragment: hp,
  alphatest_fragment: dp,
  alphatest_pars_fragment: up,
  aomap_fragment: fp,
  aomap_pars_fragment: pp,
  batching_pars_vertex: mp,
  batching_vertex: _p,
  begin_vertex: gp,
  beginnormal_vertex: vp,
  bsdfs: xp,
  iridescence_fragment: yp,
  bumpmap_pars_fragment: Mp,
  clipping_planes_fragment: bp,
  clipping_planes_pars_fragment: Sp,
  clipping_planes_pars_vertex: wp,
  clipping_planes_vertex: Ep,
  color_fragment: Tp,
  color_pars_fragment: Ap,
  color_pars_vertex: Cp,
  color_vertex: Rp,
  common: Pp,
  cube_uv_reflection_fragment: Dp,
  defaultnormal_vertex: Lp,
  displacementmap_pars_vertex: Ip,
  displacementmap_vertex: Up,
  emissivemap_fragment: Np,
  emissivemap_pars_fragment: kp,
  colorspace_fragment: Fp,
  colorspace_pars_fragment: Op,
  envmap_fragment: Bp,
  envmap_common_pars_fragment: zp,
  envmap_pars_fragment: Hp,
  envmap_pars_vertex: Vp,
  envmap_physical_pars_fragment: Qp,
  envmap_vertex: Gp,
  fog_vertex: $p,
  fog_pars_vertex: Wp,
  fog_fragment: Xp,
  fog_pars_fragment: Yp,
  gradientmap_pars_fragment: qp,
  lightmap_pars_fragment: jp,
  lights_lambert_fragment: Kp,
  lights_lambert_pars_fragment: Zp,
  lights_pars_begin: Jp,
  lights_toon_fragment: em,
  lights_toon_pars_fragment: tm,
  lights_phong_fragment: nm,
  lights_phong_pars_fragment: im,
  lights_physical_fragment: sm,
  lights_physical_pars_fragment: rm,
  lights_fragment_begin: om,
  lights_fragment_maps: am,
  lights_fragment_end: lm,
  logdepthbuf_fragment: cm,
  logdepthbuf_pars_fragment: hm,
  logdepthbuf_pars_vertex: dm,
  logdepthbuf_vertex: um,
  map_fragment: fm,
  map_pars_fragment: pm,
  map_particle_fragment: mm,
  map_particle_pars_fragment: _m,
  metalnessmap_fragment: gm,
  metalnessmap_pars_fragment: vm,
  morphinstance_vertex: xm,
  morphcolor_vertex: ym,
  morphnormal_vertex: Mm,
  morphtarget_pars_vertex: bm,
  morphtarget_vertex: Sm,
  normal_fragment_begin: wm,
  normal_fragment_maps: Em,
  normal_pars_fragment: Tm,
  normal_pars_vertex: Am,
  normal_vertex: Cm,
  normalmap_pars_fragment: Rm,
  clearcoat_normal_fragment_begin: Pm,
  clearcoat_normal_fragment_maps: Dm,
  clearcoat_pars_fragment: Lm,
  iridescence_pars_fragment: Im,
  opaque_fragment: Um,
  packing: Nm,
  premultiplied_alpha_fragment: km,
  project_vertex: Fm,
  dithering_fragment: Om,
  dithering_pars_fragment: Bm,
  roughnessmap_fragment: zm,
  roughnessmap_pars_fragment: Hm,
  shadowmap_pars_fragment: Vm,
  shadowmap_pars_vertex: Gm,
  shadowmap_vertex: $m,
  shadowmask_pars_fragment: Wm,
  skinbase_vertex: Xm,
  skinning_pars_vertex: Ym,
  skinning_vertex: qm,
  skinnormal_vertex: jm,
  specularmap_fragment: Km,
  specularmap_pars_fragment: Zm,
  tonemapping_fragment: Jm,
  tonemapping_pars_fragment: Qm,
  transmission_fragment: e_,
  transmission_pars_fragment: t_,
  uv_pars_fragment: n_,
  uv_pars_vertex: i_,
  uv_vertex: s_,
  worldpos_vertex: r_,
  background_vert: o_,
  background_frag: a_,
  backgroundCube_vert: l_,
  backgroundCube_frag: c_,
  cube_vert: h_,
  cube_frag: d_,
  depth_vert: u_,
  depth_frag: f_,
  distanceRGBA_vert: p_,
  distanceRGBA_frag: m_,
  equirect_vert: __,
  equirect_frag: g_,
  linedashed_vert: v_,
  linedashed_frag: x_,
  meshbasic_vert: y_,
  meshbasic_frag: M_,
  meshlambert_vert: b_,
  meshlambert_frag: S_,
  meshmatcap_vert: w_,
  meshmatcap_frag: E_,
  meshnormal_vert: T_,
  meshnormal_frag: A_,
  meshphong_vert: C_,
  meshphong_frag: R_,
  meshphysical_vert: P_,
  meshphysical_frag: D_,
  meshtoon_vert: L_,
  meshtoon_frag: I_,
  points_vert: U_,
  points_frag: N_,
  shadow_vert: k_,
  shadow_frag: F_,
  sprite_vert: O_,
  sprite_frag: B_
}, ae = {
  common: {
    diffuse: { value: /* @__PURE__ */ new We(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Oe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Oe() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Oe() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Oe() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Oe() },
    normalScale: { value: /* @__PURE__ */ new Ie(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Oe() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Oe() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new We(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new We(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Oe() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Oe() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new We(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new Ie(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Oe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Oe() },
    alphaTest: { value: 0 }
  }
}, cn = {
  basic: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.specularmap,
      ae.envmap,
      ae.aomap,
      ae.lightmap,
      ae.fog
    ]),
    vertexShader: He.meshbasic_vert,
    fragmentShader: He.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.specularmap,
      ae.envmap,
      ae.aomap,
      ae.lightmap,
      ae.emissivemap,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      ae.fog,
      ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new We(0) }
      }
    ]),
    vertexShader: He.meshlambert_vert,
    fragmentShader: He.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.specularmap,
      ae.envmap,
      ae.aomap,
      ae.lightmap,
      ae.emissivemap,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      ae.fog,
      ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new We(0) },
        specular: { value: /* @__PURE__ */ new We(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: He.meshphong_vert,
    fragmentShader: He.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.envmap,
      ae.aomap,
      ae.lightmap,
      ae.emissivemap,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      ae.roughnessmap,
      ae.metalnessmap,
      ae.fog,
      ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new We(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: He.meshphysical_vert,
    fragmentShader: He.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.aomap,
      ae.lightmap,
      ae.emissivemap,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      ae.gradientmap,
      ae.fog,
      ae.lights,
      {
        emissive: { value: /* @__PURE__ */ new We(0) }
      }
    ]),
    vertexShader: He.meshtoon_vert,
    fragmentShader: He.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      ae.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: He.meshmatcap_vert,
    fragmentShader: He.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Nt([
      ae.points,
      ae.fog
    ]),
    vertexShader: He.points_vert,
    fragmentShader: He.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: He.linedashed_vert,
    fragmentShader: He.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.displacementmap
    ]),
    vertexShader: He.depth_vert,
    fragmentShader: He.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.bumpmap,
      ae.normalmap,
      ae.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: He.meshnormal_vert,
    fragmentShader: He.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Nt([
      ae.sprite,
      ae.fog
    ]),
    vertexShader: He.sprite_vert,
    fragmentShader: He.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Oe() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: He.background_vert,
    fragmentShader: He.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Oe() }
    },
    vertexShader: He.backgroundCube_vert,
    fragmentShader: He.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: He.cube_vert,
    fragmentShader: He.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: He.equirect_vert,
    fragmentShader: He.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Nt([
      ae.common,
      ae.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new R() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: He.distanceRGBA_vert,
    fragmentShader: He.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Nt([
      ae.lights,
      ae.fog,
      {
        color: { value: /* @__PURE__ */ new We(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: He.shadow_vert,
    fragmentShader: He.shadow_frag
  }
};
cn.physical = {
  uniforms: /* @__PURE__ */ Nt([
    cn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Oe() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Oe() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new Ie(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Oe() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Oe() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Oe() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new We(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Oe() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Oe() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Oe() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new Ie() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Oe() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new We(0) },
      specularColor: { value: /* @__PURE__ */ new We(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Oe() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Oe() },
      anisotropyVector: { value: /* @__PURE__ */ new Ie() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Oe() }
    }
  ]),
  vertexShader: He.meshphysical_vert,
  fragmentShader: He.meshphysical_frag
};
const lr = { r: 0, b: 0, g: 0 }, ni = /* @__PURE__ */ new un(), z_ = /* @__PURE__ */ new it();
function H_(i, e, t, n, s, r, o) {
  const a = new We(0);
  let l = r === !0 ? 0 : 1, c, h, d = null, u = 0, m = null;
  function _(E) {
    let w = E.isScene === !0 ? E.background : null;
    return w && w.isTexture && (w = (E.backgroundBlurriness > 0 ? t : e).get(w)), w;
  }
  function g(E) {
    let w = !1;
    const b = _(E);
    b === null ? f(a, l) : b && b.isColor && (f(b, 1), w = !0);
    const C = i.xr.getEnvironmentBlendMode();
    C === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : C === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || w) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(E, w) {
    const b = _(w);
    b && (b.isCubeTexture || b.mapping === Or) ? (h === void 0 && (h = new Ke(
      new yt(1, 1, 1),
      new Yn({
        name: "BackgroundCubeMaterial",
        uniforms: ls(cn.backgroundCube.uniforms),
        vertexShader: cn.backgroundCube.vertexShader,
        fragmentShader: cn.backgroundCube.fragmentShader,
        side: Ft,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(C, T, A) {
      this.matrixWorld.copyPosition(A.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), ni.copy(w.backgroundRotation), ni.x *= -1, ni.y *= -1, ni.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === !1 && (ni.y *= -1, ni.z *= -1), h.material.uniforms.envMap.value = b, h.material.uniforms.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(ni)), h.material.toneMapped = Ze.getTransfer(b.colorSpace) !== ot, (d !== b || u !== b.version || m !== i.toneMapping) && (h.material.needsUpdate = !0, d = b, u = b.version, m = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : b && b.isTexture && (c === void 0 && (c = new Ke(
      new xi(2, 2),
      new Yn({
        name: "BackgroundMaterial",
        uniforms: ls(cn.background.uniforms),
        vertexShader: cn.background.vertexShader,
        fragmentShader: cn.background.fragmentShader,
        side: Xn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = b, c.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, c.material.toneMapped = Ze.getTransfer(b.colorSpace) !== ot, b.matrixAutoUpdate === !0 && b.updateMatrix(), c.material.uniforms.uvTransform.value.copy(b.matrix), (d !== b || u !== b.version || m !== i.toneMapping) && (c.material.needsUpdate = !0, d = b, u = b.version, m = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(E, w) {
    E.getRGB(lr, Oh(i)), n.buffers.color.setClear(lr.r, lr.g, lr.b, w, o);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, w = 1) {
      a.set(E), l = w, f(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(E) {
      l = E, f(a, l);
    },
    render: g,
    addToRenderList: p
  };
}
function V_(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = u(null);
  let r = s, o = !1;
  function a(y, P, G, F, H) {
    let W = !1;
    const O = d(F, G, P);
    r !== O && (r = O, c(r.object)), W = m(y, F, G, H), W && _(y, F, G, H), H !== null && e.update(H, i.ELEMENT_ARRAY_BUFFER), (W || o) && (o = !1, b(y, P, G, F), H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(H).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(y) {
    return i.bindVertexArray(y);
  }
  function h(y) {
    return i.deleteVertexArray(y);
  }
  function d(y, P, G) {
    const F = G.wireframe === !0;
    let H = n[y.id];
    H === void 0 && (H = {}, n[y.id] = H);
    let W = H[P.id];
    W === void 0 && (W = {}, H[P.id] = W);
    let O = W[F];
    return O === void 0 && (O = u(l()), W[F] = O), O;
  }
  function u(y) {
    const P = [], G = [], F = [];
    for (let H = 0; H < t; H++)
      P[H] = 0, G[H] = 0, F[H] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: G,
      attributeDivisors: F,
      object: y,
      attributes: {},
      index: null
    };
  }
  function m(y, P, G, F) {
    const H = r.attributes, W = P.attributes;
    let O = 0;
    const ee = G.getAttributes();
    for (const V in ee)
      if (ee[V].location >= 0) {
        const he = H[V];
        let _e = W[V];
        if (_e === void 0 && (V === "instanceMatrix" && y.instanceMatrix && (_e = y.instanceMatrix), V === "instanceColor" && y.instanceColor && (_e = y.instanceColor)), he === void 0 || he.attribute !== _e || _e && he.data !== _e.data) return !0;
        O++;
      }
    return r.attributesNum !== O || r.index !== F;
  }
  function _(y, P, G, F) {
    const H = {}, W = P.attributes;
    let O = 0;
    const ee = G.getAttributes();
    for (const V in ee)
      if (ee[V].location >= 0) {
        let he = W[V];
        he === void 0 && (V === "instanceMatrix" && y.instanceMatrix && (he = y.instanceMatrix), V === "instanceColor" && y.instanceColor && (he = y.instanceColor));
        const _e = {};
        _e.attribute = he, he && he.data && (_e.data = he.data), H[V] = _e, O++;
      }
    r.attributes = H, r.attributesNum = O, r.index = F;
  }
  function g() {
    const y = r.newAttributes;
    for (let P = 0, G = y.length; P < G; P++)
      y[P] = 0;
  }
  function p(y) {
    f(y, 0);
  }
  function f(y, P) {
    const G = r.newAttributes, F = r.enabledAttributes, H = r.attributeDivisors;
    G[y] = 1, F[y] === 0 && (i.enableVertexAttribArray(y), F[y] = 1), H[y] !== P && (i.vertexAttribDivisor(y, P), H[y] = P);
  }
  function E() {
    const y = r.newAttributes, P = r.enabledAttributes;
    for (let G = 0, F = P.length; G < F; G++)
      P[G] !== y[G] && (i.disableVertexAttribArray(G), P[G] = 0);
  }
  function w(y, P, G, F, H, W, O) {
    O === !0 ? i.vertexAttribIPointer(y, P, G, H, W) : i.vertexAttribPointer(y, P, G, F, H, W);
  }
  function b(y, P, G, F) {
    g();
    const H = F.attributes, W = G.getAttributes(), O = P.defaultAttributeValues;
    for (const ee in W) {
      const V = W[ee];
      if (V.location >= 0) {
        let re = H[ee];
        if (re === void 0 && (ee === "instanceMatrix" && y.instanceMatrix && (re = y.instanceMatrix), ee === "instanceColor" && y.instanceColor && (re = y.instanceColor)), re !== void 0) {
          const he = re.normalized, _e = re.itemSize, Be = e.get(re);
          if (Be === void 0) continue;
          const et = Be.buffer, K = Be.type, ie = Be.bytesPerElement, Me = K === i.INT || K === i.UNSIGNED_INT || re.gpuType === Va;
          if (re.isInterleavedBufferAttribute) {
            const le = re.data, Re = le.stride, Pe = re.offset;
            if (le.isInstancedInterleavedBuffer) {
              for (let Ne = 0; Ne < V.locationSize; Ne++)
                f(V.location + Ne, le.meshPerAttribute);
              y.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = le.meshPerAttribute * le.count);
            } else
              for (let Ne = 0; Ne < V.locationSize; Ne++)
                p(V.location + Ne);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let Ne = 0; Ne < V.locationSize; Ne++)
              w(
                V.location + Ne,
                _e / V.locationSize,
                K,
                he,
                Re * ie,
                (Pe + _e / V.locationSize * Ne) * ie,
                Me
              );
          } else {
            if (re.isInstancedBufferAttribute) {
              for (let le = 0; le < V.locationSize; le++)
                f(V.location + le, re.meshPerAttribute);
              y.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = re.meshPerAttribute * re.count);
            } else
              for (let le = 0; le < V.locationSize; le++)
                p(V.location + le);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let le = 0; le < V.locationSize; le++)
              w(
                V.location + le,
                _e / V.locationSize,
                K,
                he,
                _e * ie,
                _e / V.locationSize * le * ie,
                Me
              );
          }
        } else if (O !== void 0) {
          const he = O[ee];
          if (he !== void 0)
            switch (he.length) {
              case 2:
                i.vertexAttrib2fv(V.location, he);
                break;
              case 3:
                i.vertexAttrib3fv(V.location, he);
                break;
              case 4:
                i.vertexAttrib4fv(V.location, he);
                break;
              default:
                i.vertexAttrib1fv(V.location, he);
            }
        }
      }
    }
    E();
  }
  function C() {
    D();
    for (const y in n) {
      const P = n[y];
      for (const G in P) {
        const F = P[G];
        for (const H in F)
          h(F[H].object), delete F[H];
        delete P[G];
      }
      delete n[y];
    }
  }
  function T(y) {
    if (n[y.id] === void 0) return;
    const P = n[y.id];
    for (const G in P) {
      const F = P[G];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete P[G];
    }
    delete n[y.id];
  }
  function A(y) {
    for (const P in n) {
      const G = n[P];
      if (G[y.id] === void 0) continue;
      const F = G[y.id];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete G[y.id];
    }
  }
  function D() {
    S(), o = !0, r !== s && (r = s, c(r.object));
  }
  function S() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: D,
    resetDefaultState: S,
    dispose: C,
    releaseStatesOfGeometry: T,
    releaseStatesOfProgram: A,
    initAttributes: g,
    enableAttribute: p,
    disableUnusedAttributes: E
  };
}
function G_(i, e, t) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i.drawArrays(n, c, h), t.update(h, n, 1);
  }
  function o(c, h, d) {
    d !== 0 && (i.drawArraysInstanced(n, c, h, d), t.update(h, n, d));
  }
  function a(c, h, d) {
    if (d === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, d);
    let m = 0;
    for (let _ = 0; _ < d; _++)
      m += h[_];
    t.update(m, n, 1);
  }
  function l(c, h, d, u) {
    if (d === 0) return;
    const m = e.get("WEBGL_multi_draw");
    if (m === null)
      for (let _ = 0; _ < c.length; _++)
        o(c[_], h[_], u[_]);
    else {
      m.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, u, 0, d);
      let _ = 0;
      for (let g = 0; g < d; g++)
        _ += h[g] * u[g];
      t.update(_, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function $_(i, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const A = e.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function o(A) {
    return !(A !== sn && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(A) {
    const D = A === zs && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(A !== Cn && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    A !== dn && !D);
  }
  function l(A) {
    if (A === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      A = "mediump";
    }
    return A === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const d = t.logarithmicDepthBuffer === !0, u = t.reverseDepthBuffer === !0 && e.has("EXT_clip_control"), m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), f = i.getParameter(i.MAX_VERTEX_ATTRIBS), E = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), w = i.getParameter(i.MAX_VARYING_VECTORS), b = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), C = _ > 0, T = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: d,
    reverseDepthBuffer: u,
    maxTextures: m,
    maxVertexTextures: _,
    maxTextureSize: g,
    maxCubemapSize: p,
    maxAttributes: f,
    maxVertexUniforms: E,
    maxVaryings: w,
    maxFragmentUniforms: b,
    vertexTextures: C,
    maxSamples: T
  };
}
function W_(i) {
  const e = this;
  let t = null, n = 0, s = !1, r = !1;
  const o = new zn(), a = new Oe(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, u) {
    const m = d.length !== 0 || u || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = u, n = d.length, m;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(d, u) {
    t = h(d, u, 0);
  }, this.setState = function(d, u, m) {
    const _ = d.clippingPlanes, g = d.clipIntersection, p = d.clipShadows, f = i.get(d);
    if (!s || _ === null || _.length === 0 || r && !p)
      r ? h(null) : c();
    else {
      const E = r ? 0 : n, w = E * 4;
      let b = f.clippingState || null;
      l.value = b, b = h(_, u, w, m);
      for (let C = 0; C !== w; ++C)
        b[C] = t[C];
      f.clippingState = b, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(d, u, m, _) {
    const g = d !== null ? d.length : 0;
    let p = null;
    if (g !== 0) {
      if (p = l.value, _ !== !0 || p === null) {
        const f = m + g * 4, E = u.matrixWorldInverse;
        a.getNormalMatrix(E), (p === null || p.length < f) && (p = new Float32Array(f));
        for (let w = 0, b = m; w !== g; ++w, b += 4)
          o.copy(d[w]).applyMatrix4(E, a), o.normal.toArray(p, b), p[b + 3] = o.constant;
      }
      l.value = p, l.needsUpdate = !0;
    }
    return e.numPlanes = g, e.numIntersection = 0, p;
  }
}
function X_(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, a) {
    return a === jo ? o.mapping = is : a === Ko && (o.mapping = ss), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === jo || a === Ko)
        if (e.has(o)) {
          const l = e.get(o).texture;
          return t(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new ip(l.height);
            return c.fromEquirectangularTexture(i, o), e.set(o, c), o.addEventListener("dispose", s), t(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const l = e.get(a);
    l !== void 0 && (e.delete(a), l.dispose());
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class Vh extends Bh {
  constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, s, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - e, o = n + e, a = s + t, l = s - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const Wi = 4, oc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], hi = 20, yo = /* @__PURE__ */ new Vh(), ac = /* @__PURE__ */ new We();
let Mo = null, bo = 0, So = 0, wo = !1;
const oi = (1 + Math.sqrt(5)) / 2, Fi = 1 / oi, lc = [
  /* @__PURE__ */ new R(-oi, Fi, 0),
  /* @__PURE__ */ new R(oi, Fi, 0),
  /* @__PURE__ */ new R(-Fi, 0, oi),
  /* @__PURE__ */ new R(Fi, 0, oi),
  /* @__PURE__ */ new R(0, oi, -Fi),
  /* @__PURE__ */ new R(0, oi, Fi),
  /* @__PURE__ */ new R(-1, 1, -1),
  /* @__PURE__ */ new R(1, 1, -1),
  /* @__PURE__ */ new R(-1, 1, 1),
  /* @__PURE__ */ new R(1, 1, 1)
];
class wa {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(e, t = 0, n = 0.1, s = 100) {
    Mo = this._renderer.getRenderTarget(), bo = this._renderer.getActiveCubeFace(), So = this._renderer.getActiveMipmapLevel(), wo = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(e, n, s, r), t > 0 && this._blur(r, 0, 0, t), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   */
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   */
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = dc(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = hc(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++)
      this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Mo, bo, So), this._renderer.xr.enabled = wo, e.scissorTest = !1, cr(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === is || e.mapping === ss ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Mo = this._renderer.getRenderTarget(), bo = this._renderer.getActiveCubeFace(), So = this._renderer.getActiveMipmapLevel(), wo = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
      magFilter: hn,
      minFilter: hn,
      generateMipmaps: !1,
      type: zs,
      format: sn,
      colorSpace: cs,
      depthBuffer: !1
    }, s = cc(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = cc(e, t, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Y_(r)), this._blurMaterial = q_(r, e, t);
    }
    return s;
  }
  _compileMaterial(e) {
    const t = new Ke(this._lodPlanes[0], e);
    this._renderer.compile(t, yo);
  }
  _sceneToCubeUV(e, t, n, s) {
    const a = new Wt(90, 1, t, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, d = h.autoClear, u = h.toneMapping;
    h.getClearColor(ac), h.toneMapping = Wn, h.autoClear = !1;
    const m = new Hs({
      name: "PMREM.Background",
      side: Ft,
      depthWrite: !1,
      depthTest: !1
    }), _ = new Ke(new yt(), m);
    let g = !1;
    const p = e.background;
    p ? p.isColor && (m.color.copy(p), e.background = null, g = !0) : (m.color.copy(ac), g = !0);
    for (let f = 0; f < 6; f++) {
      const E = f % 3;
      E === 0 ? (a.up.set(0, l[f], 0), a.lookAt(c[f], 0, 0)) : E === 1 ? (a.up.set(0, 0, l[f]), a.lookAt(0, c[f], 0)) : (a.up.set(0, l[f], 0), a.lookAt(0, 0, c[f]));
      const w = this._cubeSize;
      cr(s, E * w, f > 2 ? w : 0, w, w), h.setRenderTarget(s), g && h.render(_, a), h.render(e, a);
    }
    _.geometry.dispose(), _.material.dispose(), h.toneMapping = u, h.autoClear = d, e.background = p;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, s = e.mapping === is || e.mapping === ss;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = dc()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = hc());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new Ke(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = e;
    const l = this._cubeSize;
    cr(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(o, yo);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = lc[(s - r - 1) % lc.length];
      this._blur(e, r - 1, r, o, a);
    }
    t.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(e, t, n, s, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      o,
      t,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      e,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(e, t, n, s, r, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, d = new Ke(this._lodPlanes[s], c), u = c.uniforms, m = this._sizeLods[n] - 1, _ = isFinite(r) ? Math.PI / (2 * m) : 2 * Math.PI / (2 * hi - 1), g = r / _, p = isFinite(r) ? 1 + Math.floor(h * g) : hi;
    p > hi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);
    const f = [];
    let E = 0;
    for (let A = 0; A < hi; ++A) {
      const D = A / g, S = Math.exp(-D * D / 2);
      f.push(S), A === 0 ? E += S : A < p && (E += 2 * S);
    }
    for (let A = 0; A < f.length; A++)
      f[A] = f[A] / E;
    u.envMap.value = e.texture, u.samples.value = p, u.weights.value = f, u.latitudinal.value = o === "latitudinal", a && (u.poleAxis.value = a);
    const { _lodMax: w } = this;
    u.dTheta.value = _, u.mipInt.value = w - n;
    const b = this._sizeLods[s], C = 3 * b * (s > w - Wi ? s - w + Wi : 0), T = 4 * (this._cubeSize - b);
    cr(t, C, T, 3 * b, 2 * b), l.setRenderTarget(t), l.render(d, yo);
  }
}
function Y_(i) {
  const e = [], t = [], n = [];
  let s = i;
  const r = i - Wi + 1 + oc.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    t.push(a);
    let l = 1 / a;
    o > i - Wi ? l = oc[o - i + Wi - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, d = 1 + c, u = [h, h, d, h, d, d, h, h, d, d, h, d], m = 6, _ = 6, g = 3, p = 2, f = 1, E = new Float32Array(g * _ * m), w = new Float32Array(p * _ * m), b = new Float32Array(f * _ * m);
    for (let T = 0; T < m; T++) {
      const A = T % 3 * 2 / 3 - 1, D = T > 2 ? 0 : -1, S = [
        A,
        D,
        0,
        A + 2 / 3,
        D,
        0,
        A + 2 / 3,
        D + 1,
        0,
        A,
        D,
        0,
        A + 2 / 3,
        D + 1,
        0,
        A,
        D + 1,
        0
      ];
      E.set(S, g * _ * T), w.set(u, p * _ * T);
      const y = [T, T, T, T, T, T];
      b.set(y, f * _ * T);
    }
    const C = new on();
    C.setAttribute("position", new rn(E, g)), C.setAttribute("uv", new rn(w, p)), C.setAttribute("faceIndex", new rn(b, f)), e.push(C), s > Wi && s--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function cc(i, e, t) {
  const n = new gi(i, e, t);
  return n.texture.mapping = Or, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function cr(i, e, t, n, s) {
  i.viewport.set(e, t, n, s), i.scissor.set(e, t, n, s);
}
function q_(i, e, t) {
  const n = new Float32Array(hi), s = new R(0, 1, 0);
  return new Yn({
    name: "SphericalGaussianBlur",
    defines: {
      n: hi,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: Ja(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: $n,
    depthTest: !1,
    depthWrite: !1
  });
}
function hc() {
  return new Yn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Ja(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: $n,
    depthTest: !1,
    depthWrite: !1
  });
}
function dc() {
  return new Yn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Ja(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: $n,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ja() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function j_(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === jo || l === Ko, h = l === is || l === ss;
      if (c || h) {
        let d = e.get(a);
        const u = d !== void 0 ? d.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== u)
          return t === null && (t = new wa(i)), d = c ? t.fromEquirectangular(a, d) : t.fromCubemap(a, d), d.texture.pmremVersion = a.pmremVersion, e.set(a, d), d.texture;
        if (d !== void 0)
          return d.texture;
        {
          const m = a.image;
          return c && m && m.height > 0 || h && m && s(m) ? (t === null && (t = new wa(i)), d = c ? t.fromEquirectangular(a) : t.fromCubemap(a), d.texture.pmremVersion = a.pmremVersion, e.set(a, d), a.addEventListener("dispose", r), d.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++)
      a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    const l = a.target;
    l.removeEventListener("dispose", r);
    const c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function o() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function K_(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return e[n] = s, s;
  }
  return {
    has: function(n) {
      return t(n) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = t(n);
      return s === null && Cs("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Z_(i, e, t, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(d) {
    const u = d.target;
    u.index !== null && e.remove(u.index);
    for (const _ in u.attributes)
      e.remove(u.attributes[_]);
    for (const _ in u.morphAttributes) {
      const g = u.morphAttributes[_];
      for (let p = 0, f = g.length; p < f; p++)
        e.remove(g[p]);
    }
    u.removeEventListener("dispose", o), delete s[u.id];
    const m = r.get(u);
    m && (e.remove(m), r.delete(u)), n.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount, t.memory.geometries--;
  }
  function a(d, u) {
    return s[u.id] === !0 || (u.addEventListener("dispose", o), s[u.id] = !0, t.memory.geometries++), u;
  }
  function l(d) {
    const u = d.attributes;
    for (const _ in u)
      e.update(u[_], i.ARRAY_BUFFER);
    const m = d.morphAttributes;
    for (const _ in m) {
      const g = m[_];
      for (let p = 0, f = g.length; p < f; p++)
        e.update(g[p], i.ARRAY_BUFFER);
    }
  }
  function c(d) {
    const u = [], m = d.index, _ = d.attributes.position;
    let g = 0;
    if (m !== null) {
      const E = m.array;
      g = m.version;
      for (let w = 0, b = E.length; w < b; w += 3) {
        const C = E[w + 0], T = E[w + 1], A = E[w + 2];
        u.push(C, T, T, A, A, C);
      }
    } else if (_ !== void 0) {
      const E = _.array;
      g = _.version;
      for (let w = 0, b = E.length / 3 - 1; w < b; w += 3) {
        const C = w + 0, T = w + 1, A = w + 2;
        u.push(C, T, T, A, A, C);
      }
    } else
      return;
    const p = new (Lh(u) ? Fh : kh)(u, 1);
    p.version = g;
    const f = r.get(d);
    f && e.remove(f), r.set(d, p);
  }
  function h(d) {
    const u = r.get(d);
    if (u) {
      const m = d.index;
      m !== null && u.version < m.version && c(d);
    } else
      c(d);
    return r.get(d);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: h
  };
}
function J_(i, e, t) {
  let n;
  function s(u) {
    n = u;
  }
  let r, o;
  function a(u) {
    r = u.type, o = u.bytesPerElement;
  }
  function l(u, m) {
    i.drawElements(n, m, r, u * o), t.update(m, n, 1);
  }
  function c(u, m, _) {
    _ !== 0 && (i.drawElementsInstanced(n, m, r, u * o, _), t.update(m, n, _));
  }
  function h(u, m, _) {
    if (_ === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, m, 0, r, u, 0, _);
    let p = 0;
    for (let f = 0; f < _; f++)
      p += m[f];
    t.update(p, n, 1);
  }
  function d(u, m, _, g) {
    if (_ === 0) return;
    const p = e.get("WEBGL_multi_draw");
    if (p === null)
      for (let f = 0; f < u.length; f++)
        c(u[f] / o, m[f], g[f]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, m, 0, r, u, 0, g, 0, _);
      let f = 0;
      for (let E = 0; E < _; E++)
        f += m[E] * g[E];
      t.update(f, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = d;
}
function Q_(i) {
  const e = {
    geometries: 0,
    textures: 0
  }, t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, o, a) {
    switch (t.calls++, o) {
      case i.TRIANGLES:
        t.triangles += a * (r / 3);
        break;
      case i.LINES:
        t.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        t.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        t.lines += a * r;
        break;
      case i.POINTS:
        t.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function eg(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), s = new lt();
  function r(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, d = h !== void 0 ? h.length : 0;
    let u = n.get(a);
    if (u === void 0 || u.count !== d) {
      let S = function() {
        A.dispose(), n.delete(a), a.removeEventListener("dispose", S);
      };
      u !== void 0 && u.texture.dispose();
      const m = a.morphAttributes.position !== void 0, _ = a.morphAttributes.normal !== void 0, g = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [], f = a.morphAttributes.normal || [], E = a.morphAttributes.color || [];
      let w = 0;
      m === !0 && (w = 1), _ === !0 && (w = 2), g === !0 && (w = 3);
      let b = a.attributes.position.count * w, C = 1;
      b > e.maxTextureSize && (C = Math.ceil(b / e.maxTextureSize), b = e.maxTextureSize);
      const T = new Float32Array(b * C * 4 * d), A = new Uh(T, b, C, d);
      A.type = dn, A.needsUpdate = !0;
      const D = w * 4;
      for (let y = 0; y < d; y++) {
        const P = p[y], G = f[y], F = E[y], H = b * C * 4 * y;
        for (let W = 0; W < P.count; W++) {
          const O = W * D;
          m === !0 && (s.fromBufferAttribute(P, W), T[H + O + 0] = s.x, T[H + O + 1] = s.y, T[H + O + 2] = s.z, T[H + O + 3] = 0), _ === !0 && (s.fromBufferAttribute(G, W), T[H + O + 4] = s.x, T[H + O + 5] = s.y, T[H + O + 6] = s.z, T[H + O + 7] = 0), g === !0 && (s.fromBufferAttribute(F, W), T[H + O + 8] = s.x, T[H + O + 9] = s.y, T[H + O + 10] = s.z, T[H + O + 11] = F.itemSize === 4 ? s.w : 1);
        }
      }
      u = {
        count: d,
        texture: A,
        size: new Ie(b, C)
      }, n.set(a, u), a.addEventListener("dispose", S);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, t);
    else {
      let m = 0;
      for (let g = 0; g < c.length; g++)
        m += c[g];
      const _ = a.morphTargetsRelative ? 1 : 1 - m;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", _), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", u.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", u.size);
  }
  return {
    update: r
  };
}
function tg(i, e, t, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, d = e.get(l, h);
    if (s.get(d) !== c && (e.update(d), s.set(d, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), s.get(l) !== c && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const u = l.skeleton;
      s.get(u) !== c && (u.update(), s.set(u, c));
    }
    return d;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return {
    update: r,
    dispose: o
  };
}
class Gh extends Tt {
  constructor(e, t, n, s, r, o, a, l, c, h = Zi) {
    if (h !== Zi && h !== as)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === Zi && (n = _i), n === void 0 && h === as && (n = os), super(null, s, r, o, a, l, h, n, c), this.isDepthTexture = !0, this.image = { width: e, height: t }, this.magFilter = a !== void 0 ? a : Xt, this.minFilter = l !== void 0 ? l : Xt, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
const $h = /* @__PURE__ */ new Tt(), uc = /* @__PURE__ */ new Gh(1, 1), Wh = /* @__PURE__ */ new Uh(), Xh = /* @__PURE__ */ new Hf(), Yh = /* @__PURE__ */ new zh(), fc = [], pc = [], mc = new Float32Array(16), _c = new Float32Array(9), gc = new Float32Array(4);
function us(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = e * t;
  let r = fc[s];
  if (r === void 0 && (r = new Float32Array(s), fc[s] = r), e !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== e; ++o)
      a += t, i[o].toArray(r, a);
  }
  return r;
}
function bt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function St(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function Hr(i, e) {
  let t = pc[e];
  t === void 0 && (t = new Int32Array(e), pc[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function ng(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function ig(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    i.uniform2fv(this.addr, e), St(t, e);
  }
}
function sg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (bt(t, e)) return;
    i.uniform3fv(this.addr, e), St(t, e);
  }
}
function rg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    i.uniform4fv(this.addr, e), St(t, e);
  }
}
function og(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (bt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), St(t, e);
  } else {
    if (bt(t, n)) return;
    gc.set(n), i.uniformMatrix2fv(this.addr, !1, gc), St(t, n);
  }
}
function ag(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (bt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), St(t, e);
  } else {
    if (bt(t, n)) return;
    _c.set(n), i.uniformMatrix3fv(this.addr, !1, _c), St(t, n);
  }
}
function lg(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (bt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), St(t, e);
  } else {
    if (bt(t, n)) return;
    mc.set(n), i.uniformMatrix4fv(this.addr, !1, mc), St(t, n);
  }
}
function cg(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function hg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    i.uniform2iv(this.addr, e), St(t, e);
  }
}
function dg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (bt(t, e)) return;
    i.uniform3iv(this.addr, e), St(t, e);
  }
}
function ug(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    i.uniform4iv(this.addr, e), St(t, e);
  }
}
function fg(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function pg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    i.uniform2uiv(this.addr, e), St(t, e);
  }
}
function mg(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (bt(t, e)) return;
    i.uniform3uiv(this.addr, e), St(t, e);
  }
}
function _g(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    i.uniform4uiv(this.addr, e), St(t, e);
  }
}
function gg(i, e, t) {
  const n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (uc.compareFunction = Dh, r = uc) : r = $h, t.setTexture2D(e || r, s);
}
function vg(i, e, t) {
  const n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || Xh, s);
}
function xg(i, e, t) {
  const n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTextureCube(e || Yh, s);
}
function yg(i, e, t) {
  const n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || Wh, s);
}
function Mg(i) {
  switch (i) {
    case 5126:
      return ng;
    // FLOAT
    case 35664:
      return ig;
    // _VEC2
    case 35665:
      return sg;
    // _VEC3
    case 35666:
      return rg;
    // _VEC4
    case 35674:
      return og;
    // _MAT2
    case 35675:
      return ag;
    // _MAT3
    case 35676:
      return lg;
    // _MAT4
    case 5124:
    case 35670:
      return cg;
    // INT, BOOL
    case 35667:
    case 35671:
      return hg;
    // _VEC2
    case 35668:
    case 35672:
      return dg;
    // _VEC3
    case 35669:
    case 35673:
      return ug;
    // _VEC4
    case 5125:
      return fg;
    // UINT
    case 36294:
      return pg;
    // _VEC2
    case 36295:
      return mg;
    // _VEC3
    case 36296:
      return _g;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return gg;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return vg;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return xg;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return yg;
  }
}
function bg(i, e) {
  i.uniform1fv(this.addr, e);
}
function Sg(i, e) {
  const t = us(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function wg(i, e) {
  const t = us(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function Eg(i, e) {
  const t = us(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function Tg(i, e) {
  const t = us(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function Ag(i, e) {
  const t = us(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function Cg(i, e) {
  const t = us(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function Rg(i, e) {
  i.uniform1iv(this.addr, e);
}
function Pg(i, e) {
  i.uniform2iv(this.addr, e);
}
function Dg(i, e) {
  i.uniform3iv(this.addr, e);
}
function Lg(i, e) {
  i.uniform4iv(this.addr, e);
}
function Ig(i, e) {
  i.uniform1uiv(this.addr, e);
}
function Ug(i, e) {
  i.uniform2uiv(this.addr, e);
}
function Ng(i, e) {
  i.uniform3uiv(this.addr, e);
}
function kg(i, e) {
  i.uniform4uiv(this.addr, e);
}
function Fg(i, e, t) {
  const n = this.cache, s = e.length, r = Hr(t, s);
  bt(n, r) || (i.uniform1iv(this.addr, r), St(n, r));
  for (let o = 0; o !== s; ++o)
    t.setTexture2D(e[o] || $h, r[o]);
}
function Og(i, e, t) {
  const n = this.cache, s = e.length, r = Hr(t, s);
  bt(n, r) || (i.uniform1iv(this.addr, r), St(n, r));
  for (let o = 0; o !== s; ++o)
    t.setTexture3D(e[o] || Xh, r[o]);
}
function Bg(i, e, t) {
  const n = this.cache, s = e.length, r = Hr(t, s);
  bt(n, r) || (i.uniform1iv(this.addr, r), St(n, r));
  for (let o = 0; o !== s; ++o)
    t.setTextureCube(e[o] || Yh, r[o]);
}
function zg(i, e, t) {
  const n = this.cache, s = e.length, r = Hr(t, s);
  bt(n, r) || (i.uniform1iv(this.addr, r), St(n, r));
  for (let o = 0; o !== s; ++o)
    t.setTexture2DArray(e[o] || Wh, r[o]);
}
function Hg(i) {
  switch (i) {
    case 5126:
      return bg;
    // FLOAT
    case 35664:
      return Sg;
    // _VEC2
    case 35665:
      return wg;
    // _VEC3
    case 35666:
      return Eg;
    // _VEC4
    case 35674:
      return Tg;
    // _MAT2
    case 35675:
      return Ag;
    // _MAT3
    case 35676:
      return Cg;
    // _MAT4
    case 5124:
    case 35670:
      return Rg;
    // INT, BOOL
    case 35667:
    case 35671:
      return Pg;
    // _VEC2
    case 35668:
    case 35672:
      return Dg;
    // _VEC3
    case 35669:
    case 35673:
      return Lg;
    // _VEC4
    case 5125:
      return Ig;
    // UINT
    case 36294:
      return Ug;
    // _VEC2
    case 36295:
      return Ng;
    // _VEC3
    case 36296:
      return kg;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Fg;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Og;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Bg;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return zg;
  }
}
class Vg {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Mg(t.type);
  }
}
class Gg {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Hg(t.type);
  }
}
class $g {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(e, t[a.id], n);
    }
  }
}
const Eo = /(\w+)(\])?(\[|\.)?/g;
function vc(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function Wg(i, e, t) {
  const n = i.name, s = n.length;
  for (Eo.lastIndex = 0; ; ) {
    const r = Eo.exec(n), o = Eo.lastIndex;
    let a = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) {
      vc(t, c === void 0 ? new Vg(a, i, e) : new Gg(a, i, e));
      break;
    } else {
      let d = t.map[a];
      d === void 0 && (d = new $g(a), vc(t, d)), t = d;
    }
  }
}
class Ar {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = e.getActiveUniform(t, s), o = e.getUniformLocation(t, r.name);
      Wg(r, o, this);
    }
  }
  setValue(e, t, n, s) {
    const r = this.map[t];
    r !== void 0 && r.setValue(e, n, s);
  }
  setOptional(e, t, n) {
    const s = t[n];
    s !== void 0 && this.setValue(e, n, s);
  }
  static upload(e, t, n, s) {
    for (let r = 0, o = t.length; r !== o; ++r) {
      const a = t[r], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      const o = e[s];
      o.id in t && n.push(o);
    }
    return n;
  }
}
function xc(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const Xg = 37297;
let Yg = 0;
function qg(i, e) {
  const t = i.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return n.join(`
`);
}
const yc = /* @__PURE__ */ new Oe();
function jg(i) {
  Ze._getMatrix(yc, Ze.workingColorSpace, i);
  const e = `mat3( ${yc.elements.map((t) => t.toFixed(4))} )`;
  switch (Ze.getTransfer(i)) {
    case Br:
      return [e, "LinearTransferOETF"];
    case ot:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Mc(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = i.getShaderInfoLog(e).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return t.toUpperCase() + `

` + s + `

` + qg(i.getShaderSource(e), o);
  } else
    return s;
}
function Kg(i, e) {
  const t = jg(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Zg(i, e) {
  let t;
  switch (e) {
    case Qu:
      t = "Linear";
      break;
    case ef:
      t = "Reinhard";
      break;
    case tf:
      t = "Cineon";
      break;
    case xh:
      t = "ACESFilmic";
      break;
    case sf:
      t = "AgX";
      break;
    case rf:
      t = "Neutral";
      break;
    case nf:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const hr = /* @__PURE__ */ new R();
function Jg() {
  Ze.getLuminanceCoefficients(hr);
  const i = hr.x.toFixed(4), e = hr.y.toFixed(4), t = hr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Qg(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Rs).join(`
`);
}
function e0(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function t0(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(e, s), o = r.name;
    let a = 1;
    r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), t[o] = {
      type: r.type,
      location: i.getAttribLocation(e, o),
      locationSize: a
    };
  }
  return t;
}
function Rs(i) {
  return i !== "";
}
function bc(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function Sc(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const n0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ea(i) {
  return i.replace(n0, s0);
}
const i0 = /* @__PURE__ */ new Map();
function s0(i, e) {
  let t = He[e];
  if (t === void 0) {
    const n = i0.get(e);
    if (n !== void 0)
      t = He[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("Can not resolve #include <" + e + ">");
  }
  return Ea(t);
}
const r0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function wc(i) {
  return i.replace(r0, o0);
}
function o0(i, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Ec(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function a0(i) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === _h ? e = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === gh ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === yn && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function l0(i) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case is:
      case ss:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case Or:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function c0(i) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case ss:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function h0(i) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case vh:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Zu:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case Ju:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function d0(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function u0(i, e, t, n) {
  const s = i.getContext(), r = t.defines;
  let o = t.vertexShader, a = t.fragmentShader;
  const l = a0(t), c = l0(t), h = c0(t), d = h0(t), u = d0(t), m = Qg(t), _ = e0(r), g = s.createProgram();
  let p, f, E = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _
  ].filter(Rs).join(`
`), p.length > 0 && (p += `
`), f = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _
  ].filter(Rs).join(`
`), f.length > 0 && (f += `
`)) : (p = [
    Ec(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _,
    t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    t.batching ? "#define USE_BATCHING" : "",
    t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    t.instancing ? "#define USE_INSTANCING" : "",
    t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.map ? "#define USE_MAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + h : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    t.mapUv ? "#define MAP_UV " + t.mapUv : "",
    t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
    t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
    t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
    t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
    t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
    t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
    t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
    t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
    t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
    t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
    t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
    t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
    t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
    t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
    t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
    t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
    t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
    t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
    t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
    t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
    t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
    t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
    //
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.skinning ? "#define USE_SKINNING" : "",
    t.morphTargets ? "#define USE_MORPHTARGETS" : "",
    t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    t.morphColors ? "#define USE_MORPHCOLORS" : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(Rs).join(`
`), f = [
    Ec(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + c : "",
    t.envMap ? "#define " + h : "",
    t.envMap ? "#define " + d : "",
    u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
    u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "",
    u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoat ? "#define USE_CLEARCOAT" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.dispersion ? "#define USE_DISPERSION" : "",
    t.iridescence ? "#define USE_IRIDESCENCE" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaTest ? "#define USE_ALPHATEST" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.sheen ? "#define USE_SHEEN" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.gradientMap ? "#define USE_GRADIENTMAP" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    t.toneMapping !== Wn ? "#define TONE_MAPPING" : "",
    t.toneMapping !== Wn ? He.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== Wn ? Zg("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    He.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Kg("linearToOutputTexel", t.outputColorSpace),
    Jg(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter(Rs).join(`
`)), o = Ea(o), o = bc(o, t), o = Sc(o, t), a = Ea(a), a = bc(a, t), a = Sc(a, t), o = wc(o), a = wc(a), t.isRawShaderMaterial !== !0 && (E = `#version 300 es
`, p = [
    m,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, f = [
    "#define varying in",
    t.glslVersion === Ol ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === Ol ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + f);
  const w = E + p + o, b = E + f + a, C = xc(s, s.VERTEX_SHADER, w), T = xc(s, s.FRAGMENT_SHADER, b);
  s.attachShader(g, C), s.attachShader(g, T), t.index0AttributeName !== void 0 ? s.bindAttribLocation(g, 0, t.index0AttributeName) : t.morphTargets === !0 && s.bindAttribLocation(g, 0, "position"), s.linkProgram(g);
  function A(P) {
    if (i.debug.checkShaderErrors) {
      const G = s.getProgramInfoLog(g).trim(), F = s.getShaderInfoLog(C).trim(), H = s.getShaderInfoLog(T).trim();
      let W = !0, O = !0;
      if (s.getProgramParameter(g, s.LINK_STATUS) === !1)
        if (W = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, g, C, T);
        else {
          const ee = Mc(s, C, "vertex"), V = Mc(s, T, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(g, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + G + `
` + ee + `
` + V
          );
        }
      else G !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", G) : (F === "" || H === "") && (O = !1);
      O && (P.diagnostics = {
        runnable: W,
        programLog: G,
        vertexShader: {
          log: F,
          prefix: p
        },
        fragmentShader: {
          log: H,
          prefix: f
        }
      });
    }
    s.deleteShader(C), s.deleteShader(T), D = new Ar(s, g), S = t0(s, g);
  }
  let D;
  this.getUniforms = function() {
    return D === void 0 && A(this), D;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && A(this), S;
  };
  let y = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return y === !1 && (y = s.getProgramParameter(g, Xg)), y;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(g), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Yg++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = C, this.fragmentShader = T, this;
}
let f0 = 0;
class p0 {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const t = e.vertexShader, n = e.fragmentShader, s = this._getShaderStage(t), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(e);
    return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new m0(e), t.set(e, n)), n;
  }
}
class m0 {
  constructor(e) {
    this.id = f0++, this.code = e, this.usedTimes = 0;
  }
}
function _0(i, e, t, n, s, r, o) {
  const a = new Ka(), l = new p0(), c = /* @__PURE__ */ new Set(), h = [], d = s.logarithmicDepthBuffer, u = s.vertexTextures;
  let m = s.precision;
  const _ = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function g(S) {
    return c.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function p(S, y, P, G, F) {
    const H = G.fog, W = F.geometry, O = S.isMeshStandardMaterial ? G.environment : null, ee = (S.isMeshStandardMaterial ? t : e).get(S.envMap || O), V = ee && ee.mapping === Or ? ee.image.height : null, re = _[S.type];
    S.precision !== null && (m = s.getMaxPrecision(S.precision), m !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision, "not supported, using", m, "instead."));
    const he = W.morphAttributes.position || W.morphAttributes.normal || W.morphAttributes.color, _e = he !== void 0 ? he.length : 0;
    let Be = 0;
    W.morphAttributes.position !== void 0 && (Be = 1), W.morphAttributes.normal !== void 0 && (Be = 2), W.morphAttributes.color !== void 0 && (Be = 3);
    let et, K, ie, Me;
    if (re) {
      const st = cn[re];
      et = st.vertexShader, K = st.fragmentShader;
    } else
      et = S.vertexShader, K = S.fragmentShader, l.update(S), ie = l.getVertexShaderID(S), Me = l.getFragmentShaderID(S);
    const le = i.getRenderTarget(), Re = i.state.buffers.depth.getReversed(), Pe = F.isInstancedMesh === !0, Ne = F.isBatchedMesh === !0, ut = !!S.map, Xe = !!S.matcap, mt = !!ee, N = !!S.aoMap, Ot = !!S.lightMap, Ge = !!S.bumpMap, $e = !!S.normalMap, Ae = !!S.displacementMap, $ = !!S.emissiveMap, Y = !!S.metalnessMap, M = !!S.roughnessMap, v = S.anisotropy > 0, k = S.clearcoat > 0, q = S.dispersion > 0, Z = S.iridescence > 0, j = S.sheen > 0, ve = S.transmission > 0, oe = v && !!S.anisotropyMap, me = k && !!S.clearcoatMap, Ve = k && !!S.clearcoatNormalMap, te = k && !!S.clearcoatRoughnessMap, fe = Z && !!S.iridescenceMap, De = Z && !!S.iridescenceThicknessMap, Le = j && !!S.sheenColorMap, xe = j && !!S.sheenRoughnessMap, qe = !!S.specularMap, ze = !!S.specularColorMap, ht = !!S.specularIntensityMap, L = ve && !!S.transmissionMap, ce = ve && !!S.thicknessMap, X = !!S.gradientMap, J = !!S.alphaMap, pe = S.alphaTest > 0, de = !!S.alphaHash, ke = !!S.extensions;
    let gt = Wn;
    S.toneMapped && (le === null || le.isXRRenderTarget === !0) && (gt = i.toneMapping);
    const At = {
      shaderID: re,
      shaderType: S.type,
      shaderName: S.name,
      vertexShader: et,
      fragmentShader: K,
      defines: S.defines,
      customVertexShaderID: ie,
      customFragmentShaderID: Me,
      isRawShaderMaterial: S.isRawShaderMaterial === !0,
      glslVersion: S.glslVersion,
      precision: m,
      batching: Ne,
      batchingColor: Ne && F._colorsTexture !== null,
      instancing: Pe,
      instancingColor: Pe && F.instanceColor !== null,
      instancingMorph: Pe && F.morphTexture !== null,
      supportsVertexTextures: u,
      outputColorSpace: le === null ? i.outputColorSpace : le.isXRRenderTarget === !0 ? le.texture.colorSpace : cs,
      alphaToCoverage: !!S.alphaToCoverage,
      map: ut,
      matcap: Xe,
      envMap: mt,
      envMapMode: mt && ee.mapping,
      envMapCubeUVHeight: V,
      aoMap: N,
      lightMap: Ot,
      bumpMap: Ge,
      normalMap: $e,
      displacementMap: u && Ae,
      emissiveMap: $,
      normalMapObjectSpace: $e && S.normalMapType === cf,
      normalMapTangentSpace: $e && S.normalMapType === Ph,
      metalnessMap: Y,
      roughnessMap: M,
      anisotropy: v,
      anisotropyMap: oe,
      clearcoat: k,
      clearcoatMap: me,
      clearcoatNormalMap: Ve,
      clearcoatRoughnessMap: te,
      dispersion: q,
      iridescence: Z,
      iridescenceMap: fe,
      iridescenceThicknessMap: De,
      sheen: j,
      sheenColorMap: Le,
      sheenRoughnessMap: xe,
      specularMap: qe,
      specularColorMap: ze,
      specularIntensityMap: ht,
      transmission: ve,
      transmissionMap: L,
      thicknessMap: ce,
      gradientMap: X,
      opaque: S.transparent === !1 && S.blending === Ki && S.alphaToCoverage === !1,
      alphaMap: J,
      alphaTest: pe,
      alphaHash: de,
      combine: S.combine,
      //
      mapUv: ut && g(S.map.channel),
      aoMapUv: N && g(S.aoMap.channel),
      lightMapUv: Ot && g(S.lightMap.channel),
      bumpMapUv: Ge && g(S.bumpMap.channel),
      normalMapUv: $e && g(S.normalMap.channel),
      displacementMapUv: Ae && g(S.displacementMap.channel),
      emissiveMapUv: $ && g(S.emissiveMap.channel),
      metalnessMapUv: Y && g(S.metalnessMap.channel),
      roughnessMapUv: M && g(S.roughnessMap.channel),
      anisotropyMapUv: oe && g(S.anisotropyMap.channel),
      clearcoatMapUv: me && g(S.clearcoatMap.channel),
      clearcoatNormalMapUv: Ve && g(S.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: te && g(S.clearcoatRoughnessMap.channel),
      iridescenceMapUv: fe && g(S.iridescenceMap.channel),
      iridescenceThicknessMapUv: De && g(S.iridescenceThicknessMap.channel),
      sheenColorMapUv: Le && g(S.sheenColorMap.channel),
      sheenRoughnessMapUv: xe && g(S.sheenRoughnessMap.channel),
      specularMapUv: qe && g(S.specularMap.channel),
      specularColorMapUv: ze && g(S.specularColorMap.channel),
      specularIntensityMapUv: ht && g(S.specularIntensityMap.channel),
      transmissionMapUv: L && g(S.transmissionMap.channel),
      thicknessMapUv: ce && g(S.thicknessMap.channel),
      alphaMapUv: J && g(S.alphaMap.channel),
      //
      vertexTangents: !!W.attributes.tangent && ($e || v),
      vertexColors: S.vertexColors,
      vertexAlphas: S.vertexColors === !0 && !!W.attributes.color && W.attributes.color.itemSize === 4,
      pointsUvs: F.isPoints === !0 && !!W.attributes.uv && (ut || J),
      fog: !!H,
      useFog: S.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: S.flatShading === !0,
      sizeAttenuation: S.sizeAttenuation === !0,
      logarithmicDepthBuffer: d,
      reverseDepthBuffer: Re,
      skinning: F.isSkinnedMesh === !0,
      morphTargets: W.morphAttributes.position !== void 0,
      morphNormals: W.morphAttributes.normal !== void 0,
      morphColors: W.morphAttributes.color !== void 0,
      morphTargetsCount: _e,
      morphTextureStride: Be,
      numDirLights: y.directional.length,
      numPointLights: y.point.length,
      numSpotLights: y.spot.length,
      numSpotLightMaps: y.spotLightMap.length,
      numRectAreaLights: y.rectArea.length,
      numHemiLights: y.hemi.length,
      numDirLightShadows: y.directionalShadowMap.length,
      numPointLightShadows: y.pointShadowMap.length,
      numSpotLightShadows: y.spotShadowMap.length,
      numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
      numLightProbes: y.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: S.dithering,
      shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: gt,
      decodeVideoTexture: ut && S.map.isVideoTexture === !0 && Ze.getTransfer(S.map.colorSpace) === ot,
      decodeVideoTextureEmissive: $ && S.emissiveMap.isVideoTexture === !0 && Ze.getTransfer(S.emissiveMap.colorSpace) === ot,
      premultipliedAlpha: S.premultipliedAlpha,
      doubleSided: S.side === bn,
      flipSided: S.side === Ft,
      useDepthPacking: S.depthPacking >= 0,
      depthPacking: S.depthPacking || 0,
      index0AttributeName: S.index0AttributeName,
      extensionClipCullDistance: ke && S.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (ke && S.extensions.multiDraw === !0 || Ne) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: S.customProgramCacheKey()
    };
    return At.vertexUv1s = c.has(1), At.vertexUv2s = c.has(2), At.vertexUv3s = c.has(3), c.clear(), At;
  }
  function f(S) {
    const y = [];
    if (S.shaderID ? y.push(S.shaderID) : (y.push(S.customVertexShaderID), y.push(S.customFragmentShaderID)), S.defines !== void 0)
      for (const P in S.defines)
        y.push(P), y.push(S.defines[P]);
    return S.isRawShaderMaterial === !1 && (E(y, S), w(y, S), y.push(i.outputColorSpace)), y.push(S.customProgramCacheKey), y.join();
  }
  function E(S, y) {
    S.push(y.precision), S.push(y.outputColorSpace), S.push(y.envMapMode), S.push(y.envMapCubeUVHeight), S.push(y.mapUv), S.push(y.alphaMapUv), S.push(y.lightMapUv), S.push(y.aoMapUv), S.push(y.bumpMapUv), S.push(y.normalMapUv), S.push(y.displacementMapUv), S.push(y.emissiveMapUv), S.push(y.metalnessMapUv), S.push(y.roughnessMapUv), S.push(y.anisotropyMapUv), S.push(y.clearcoatMapUv), S.push(y.clearcoatNormalMapUv), S.push(y.clearcoatRoughnessMapUv), S.push(y.iridescenceMapUv), S.push(y.iridescenceThicknessMapUv), S.push(y.sheenColorMapUv), S.push(y.sheenRoughnessMapUv), S.push(y.specularMapUv), S.push(y.specularColorMapUv), S.push(y.specularIntensityMapUv), S.push(y.transmissionMapUv), S.push(y.thicknessMapUv), S.push(y.combine), S.push(y.fogExp2), S.push(y.sizeAttenuation), S.push(y.morphTargetsCount), S.push(y.morphAttributeCount), S.push(y.numDirLights), S.push(y.numPointLights), S.push(y.numSpotLights), S.push(y.numSpotLightMaps), S.push(y.numHemiLights), S.push(y.numRectAreaLights), S.push(y.numDirLightShadows), S.push(y.numPointLightShadows), S.push(y.numSpotLightShadows), S.push(y.numSpotLightShadowsWithMaps), S.push(y.numLightProbes), S.push(y.shadowMapType), S.push(y.toneMapping), S.push(y.numClippingPlanes), S.push(y.numClipIntersection), S.push(y.depthPacking);
  }
  function w(S, y) {
    a.disableAll(), y.supportsVertexTextures && a.enable(0), y.instancing && a.enable(1), y.instancingColor && a.enable(2), y.instancingMorph && a.enable(3), y.matcap && a.enable(4), y.envMap && a.enable(5), y.normalMapObjectSpace && a.enable(6), y.normalMapTangentSpace && a.enable(7), y.clearcoat && a.enable(8), y.iridescence && a.enable(9), y.alphaTest && a.enable(10), y.vertexColors && a.enable(11), y.vertexAlphas && a.enable(12), y.vertexUv1s && a.enable(13), y.vertexUv2s && a.enable(14), y.vertexUv3s && a.enable(15), y.vertexTangents && a.enable(16), y.anisotropy && a.enable(17), y.alphaHash && a.enable(18), y.batching && a.enable(19), y.dispersion && a.enable(20), y.batchingColor && a.enable(21), S.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reverseDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), S.push(a.mask);
  }
  function b(S) {
    const y = _[S.type];
    let P;
    if (y) {
      const G = cn[y];
      P = Qf.clone(G.uniforms);
    } else
      P = S.uniforms;
    return P;
  }
  function C(S, y) {
    let P;
    for (let G = 0, F = h.length; G < F; G++) {
      const H = h[G];
      if (H.cacheKey === y) {
        P = H, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new u0(i, y, S, r), h.push(P)), P;
  }
  function T(S) {
    if (--S.usedTimes === 0) {
      const y = h.indexOf(S);
      h[y] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function A(S) {
    l.remove(S);
  }
  function D() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: f,
    getUniforms: b,
    acquireProgram: C,
    releaseProgram: T,
    releaseShaderCache: A,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: D
  };
}
function g0() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return i.has(o);
  }
  function t(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, l) {
    i.get(o)[a] = l;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: n,
    update: s,
    dispose: r
  };
}
function v0(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function Tc(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function Ac() {
  const i = [];
  let e = 0;
  const t = [], n = [], s = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, s.length = 0;
  }
  function o(d, u, m, _, g, p) {
    let f = i[e];
    return f === void 0 ? (f = {
      id: d.id,
      object: d,
      geometry: u,
      material: m,
      groupOrder: _,
      renderOrder: d.renderOrder,
      z: g,
      group: p
    }, i[e] = f) : (f.id = d.id, f.object = d, f.geometry = u, f.material = m, f.groupOrder = _, f.renderOrder = d.renderOrder, f.z = g, f.group = p), e++, f;
  }
  function a(d, u, m, _, g, p) {
    const f = o(d, u, m, _, g, p);
    m.transmission > 0 ? n.push(f) : m.transparent === !0 ? s.push(f) : t.push(f);
  }
  function l(d, u, m, _, g, p) {
    const f = o(d, u, m, _, g, p);
    m.transmission > 0 ? n.unshift(f) : m.transparent === !0 ? s.unshift(f) : t.unshift(f);
  }
  function c(d, u) {
    t.length > 1 && t.sort(d || v0), n.length > 1 && n.sort(u || Tc), s.length > 1 && s.sort(u || Tc);
  }
  function h() {
    for (let d = e, u = i.length; d < u; d++) {
      const m = i[d];
      if (m.id === null) break;
      m.id = null, m.object = null, m.geometry = null, m.material = null, m.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: l,
    finish: h,
    sort: c
  };
}
function x0() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new Ac(), i.set(n, [o])) : s >= r.length ? (o = new Ac(), r.push(o)) : o = r[s], o;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function y0() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new R(),
            color: new We()
          };
          break;
        case "SpotLight":
          t = {
            position: new R(),
            direction: new R(),
            color: new We(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new R(),
            color: new We(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new R(),
            skyColor: new We(),
            groundColor: new We()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new We(),
            position: new R(),
            halfWidth: new R(),
            halfHeight: new R()
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
function M0() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ie()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ie()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ie(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
let b0 = 0;
function S0(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function w0(i) {
  const e = new y0(), t = M0(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new R());
  const s = new R(), r = new it(), o = new it();
  function a(c) {
    let h = 0, d = 0, u = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let m = 0, _ = 0, g = 0, p = 0, f = 0, E = 0, w = 0, b = 0, C = 0, T = 0, A = 0;
    c.sort(S0);
    for (let S = 0, y = c.length; S < y; S++) {
      const P = c[S], G = P.color, F = P.intensity, H = P.distance, W = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight)
        h += G.r * F, d += G.g * F, u += G.b * F;
      else if (P.isLightProbe) {
        for (let O = 0; O < 9; O++)
          n.probe[O].addScaledVector(P.sh.coefficients[O], F);
        A++;
      } else if (P.isDirectionalLight) {
        const O = e.get(P);
        if (O.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const ee = P.shadow, V = t.get(P);
          V.shadowIntensity = ee.intensity, V.shadowBias = ee.bias, V.shadowNormalBias = ee.normalBias, V.shadowRadius = ee.radius, V.shadowMapSize = ee.mapSize, n.directionalShadow[m] = V, n.directionalShadowMap[m] = W, n.directionalShadowMatrix[m] = P.shadow.matrix, E++;
        }
        n.directional[m] = O, m++;
      } else if (P.isSpotLight) {
        const O = e.get(P);
        O.position.setFromMatrixPosition(P.matrixWorld), O.color.copy(G).multiplyScalar(F), O.distance = H, O.coneCos = Math.cos(P.angle), O.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), O.decay = P.decay, n.spot[g] = O;
        const ee = P.shadow;
        if (P.map && (n.spotLightMap[C] = P.map, C++, ee.updateMatrices(P), P.castShadow && T++), n.spotLightMatrix[g] = ee.matrix, P.castShadow) {
          const V = t.get(P);
          V.shadowIntensity = ee.intensity, V.shadowBias = ee.bias, V.shadowNormalBias = ee.normalBias, V.shadowRadius = ee.radius, V.shadowMapSize = ee.mapSize, n.spotShadow[g] = V, n.spotShadowMap[g] = W, b++;
        }
        g++;
      } else if (P.isRectAreaLight) {
        const O = e.get(P);
        O.color.copy(G).multiplyScalar(F), O.halfWidth.set(P.width * 0.5, 0, 0), O.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[p] = O, p++;
      } else if (P.isPointLight) {
        const O = e.get(P);
        if (O.color.copy(P.color).multiplyScalar(P.intensity), O.distance = P.distance, O.decay = P.decay, P.castShadow) {
          const ee = P.shadow, V = t.get(P);
          V.shadowIntensity = ee.intensity, V.shadowBias = ee.bias, V.shadowNormalBias = ee.normalBias, V.shadowRadius = ee.radius, V.shadowMapSize = ee.mapSize, V.shadowCameraNear = ee.camera.near, V.shadowCameraFar = ee.camera.far, n.pointShadow[_] = V, n.pointShadowMap[_] = W, n.pointShadowMatrix[_] = P.shadow.matrix, w++;
        }
        n.point[_] = O, _++;
      } else if (P.isHemisphereLight) {
        const O = e.get(P);
        O.skyColor.copy(P.color).multiplyScalar(F), O.groundColor.copy(P.groundColor).multiplyScalar(F), n.hemi[f] = O, f++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ae.LTC_FLOAT_1, n.rectAreaLTC2 = ae.LTC_FLOAT_2) : (n.rectAreaLTC1 = ae.LTC_HALF_1, n.rectAreaLTC2 = ae.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = d, n.ambient[2] = u;
    const D = n.hash;
    (D.directionalLength !== m || D.pointLength !== _ || D.spotLength !== g || D.rectAreaLength !== p || D.hemiLength !== f || D.numDirectionalShadows !== E || D.numPointShadows !== w || D.numSpotShadows !== b || D.numSpotMaps !== C || D.numLightProbes !== A) && (n.directional.length = m, n.spot.length = g, n.rectArea.length = p, n.point.length = _, n.hemi.length = f, n.directionalShadow.length = E, n.directionalShadowMap.length = E, n.pointShadow.length = w, n.pointShadowMap.length = w, n.spotShadow.length = b, n.spotShadowMap.length = b, n.directionalShadowMatrix.length = E, n.pointShadowMatrix.length = w, n.spotLightMatrix.length = b + C - T, n.spotLightMap.length = C, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = A, D.directionalLength = m, D.pointLength = _, D.spotLength = g, D.rectAreaLength = p, D.hemiLength = f, D.numDirectionalShadows = E, D.numPointShadows = w, D.numSpotShadows = b, D.numSpotMaps = C, D.numLightProbes = A, n.version = b0++);
  }
  function l(c, h) {
    let d = 0, u = 0, m = 0, _ = 0, g = 0;
    const p = h.matrixWorldInverse;
    for (let f = 0, E = c.length; f < E; f++) {
      const w = c[f];
      if (w.isDirectionalLight) {
        const b = n.directional[d];
        b.direction.setFromMatrixPosition(w.matrixWorld), s.setFromMatrixPosition(w.target.matrixWorld), b.direction.sub(s), b.direction.transformDirection(p), d++;
      } else if (w.isSpotLight) {
        const b = n.spot[m];
        b.position.setFromMatrixPosition(w.matrixWorld), b.position.applyMatrix4(p), b.direction.setFromMatrixPosition(w.matrixWorld), s.setFromMatrixPosition(w.target.matrixWorld), b.direction.sub(s), b.direction.transformDirection(p), m++;
      } else if (w.isRectAreaLight) {
        const b = n.rectArea[_];
        b.position.setFromMatrixPosition(w.matrixWorld), b.position.applyMatrix4(p), o.identity(), r.copy(w.matrixWorld), r.premultiply(p), o.extractRotation(r), b.halfWidth.set(w.width * 0.5, 0, 0), b.halfHeight.set(0, w.height * 0.5, 0), b.halfWidth.applyMatrix4(o), b.halfHeight.applyMatrix4(o), _++;
      } else if (w.isPointLight) {
        const b = n.point[u];
        b.position.setFromMatrixPosition(w.matrixWorld), b.position.applyMatrix4(p), u++;
      } else if (w.isHemisphereLight) {
        const b = n.hemi[g];
        b.direction.setFromMatrixPosition(w.matrixWorld), b.direction.transformDirection(p), g++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function Cc(i) {
  const e = new w0(i), t = [], n = [];
  function s(h) {
    c.camera = h, t.length = 0, n.length = 0;
  }
  function r(h) {
    t.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    e.setup(t);
  }
  function l(h) {
    e.setupView(t, h);
  }
  const c = {
    lightsArray: t,
    shadowsArray: n,
    camera: null,
    lights: e,
    transmissionRenderTarget: {}
  };
  return {
    init: s,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: r,
    pushShadow: o
  };
}
function E0(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(s, r = 0) {
    const o = e.get(s);
    let a;
    return o === void 0 ? (a = new Cc(i), e.set(s, [a])) : r >= o.length ? (a = new Cc(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
class T0 extends ds {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = af, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class A0 extends ds {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const C0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, R0 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function P0(i, e, t) {
  let n = new Za();
  const s = new Ie(), r = new Ie(), o = new lt(), a = new T0({ depthPacking: lf }), l = new A0(), c = {}, h = t.maxTextureSize, d = { [Xn]: Ft, [Ft]: Xn, [bn]: bn }, u = new Yn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new Ie() },
      radius: { value: 4 }
    },
    vertexShader: C0,
    fragmentShader: R0
  }), m = u.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const _ = new on();
  _.setAttribute(
    "position",
    new rn(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const g = new Ke(_, u), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = _h;
  let f = this.type;
  this.render = function(T, A, D) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || T.length === 0) return;
    const S = i.getRenderTarget(), y = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), G = i.state;
    G.setBlending($n), G.buffers.color.setClear(1, 1, 1, 1), G.buffers.depth.setTest(!0), G.setScissorTest(!1);
    const F = f !== yn && this.type === yn, H = f === yn && this.type !== yn;
    for (let W = 0, O = T.length; W < O; W++) {
      const ee = T[W], V = ee.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", ee, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
      s.copy(V.mapSize);
      const re = V.getFrameExtents();
      if (s.multiply(re), r.copy(V.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / re.x), s.x = r.x * re.x, V.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / re.y), s.y = r.y * re.y, V.mapSize.y = r.y)), V.map === null || F === !0 || H === !0) {
        const _e = this.type !== yn ? { minFilter: Xt, magFilter: Xt } : {};
        V.map !== null && V.map.dispose(), V.map = new gi(s.x, s.y, _e), V.map.texture.name = ee.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(V.map), i.clear();
      const he = V.getViewportCount();
      for (let _e = 0; _e < he; _e++) {
        const Be = V.getViewport(_e);
        o.set(
          r.x * Be.x,
          r.y * Be.y,
          r.x * Be.z,
          r.y * Be.w
        ), G.viewport(o), V.updateMatrices(ee, _e), n = V.getFrustum(), b(A, D, V.camera, ee, this.type);
      }
      V.isPointLightShadow !== !0 && this.type === yn && E(V, D), V.needsUpdate = !1;
    }
    f = this.type, p.needsUpdate = !1, i.setRenderTarget(S, y, P);
  };
  function E(T, A) {
    const D = e.update(g);
    u.defines.VSM_SAMPLES !== T.blurSamples && (u.defines.VSM_SAMPLES = T.blurSamples, m.defines.VSM_SAMPLES = T.blurSamples, u.needsUpdate = !0, m.needsUpdate = !0), T.mapPass === null && (T.mapPass = new gi(s.x, s.y)), u.uniforms.shadow_pass.value = T.map.texture, u.uniforms.resolution.value = T.mapSize, u.uniforms.radius.value = T.radius, i.setRenderTarget(T.mapPass), i.clear(), i.renderBufferDirect(A, null, D, u, g, null), m.uniforms.shadow_pass.value = T.mapPass.texture, m.uniforms.resolution.value = T.mapSize, m.uniforms.radius.value = T.radius, i.setRenderTarget(T.map), i.clear(), i.renderBufferDirect(A, null, D, m, g, null);
  }
  function w(T, A, D, S) {
    let y = null;
    const P = D.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (P !== void 0)
      y = P;
    else if (y = D.isPointLight === !0 ? l : a, i.localClippingEnabled && A.clipShadows === !0 && Array.isArray(A.clippingPlanes) && A.clippingPlanes.length !== 0 || A.displacementMap && A.displacementScale !== 0 || A.alphaMap && A.alphaTest > 0 || A.map && A.alphaTest > 0) {
      const G = y.uuid, F = A.uuid;
      let H = c[G];
      H === void 0 && (H = {}, c[G] = H);
      let W = H[F];
      W === void 0 && (W = y.clone(), H[F] = W, A.addEventListener("dispose", C)), y = W;
    }
    if (y.visible = A.visible, y.wireframe = A.wireframe, S === yn ? y.side = A.shadowSide !== null ? A.shadowSide : A.side : y.side = A.shadowSide !== null ? A.shadowSide : d[A.side], y.alphaMap = A.alphaMap, y.alphaTest = A.alphaTest, y.map = A.map, y.clipShadows = A.clipShadows, y.clippingPlanes = A.clippingPlanes, y.clipIntersection = A.clipIntersection, y.displacementMap = A.displacementMap, y.displacementScale = A.displacementScale, y.displacementBias = A.displacementBias, y.wireframeLinewidth = A.wireframeLinewidth, y.linewidth = A.linewidth, D.isPointLight === !0 && y.isMeshDistanceMaterial === !0) {
      const G = i.properties.get(y);
      G.light = D;
    }
    return y;
  }
  function b(T, A, D, S, y) {
    if (T.visible === !1) return;
    if (T.layers.test(A.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && y === yn) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, T.matrixWorld);
      const F = e.update(T), H = T.material;
      if (Array.isArray(H)) {
        const W = F.groups;
        for (let O = 0, ee = W.length; O < ee; O++) {
          const V = W[O], re = H[V.materialIndex];
          if (re && re.visible) {
            const he = w(T, re, S, y);
            T.onBeforeShadow(i, T, A, D, F, he, V), i.renderBufferDirect(D, null, F, he, T, V), T.onAfterShadow(i, T, A, D, F, he, V);
          }
        }
      } else if (H.visible) {
        const W = w(T, H, S, y);
        T.onBeforeShadow(i, T, A, D, F, W, null), i.renderBufferDirect(D, null, F, W, T, null), T.onAfterShadow(i, T, A, D, F, W, null);
      }
    }
    const G = T.children;
    for (let F = 0, H = G.length; F < H; F++)
      b(G[F], A, D, S, y);
  }
  function C(T) {
    T.target.removeEventListener("dispose", C);
    for (const D in c) {
      const S = c[D], y = T.target.uuid;
      y in S && (S[y].dispose(), delete S[y]);
    }
  }
}
const D0 = {
  [Vo]: Go,
  [$o]: Yo,
  [Wo]: qo,
  [ns]: Xo,
  [Go]: Vo,
  [Yo]: $o,
  [qo]: Wo,
  [Xo]: ns
};
function L0(i, e) {
  function t() {
    let L = !1;
    const ce = new lt();
    let X = null;
    const J = new lt(0, 0, 0, 0);
    return {
      setMask: function(pe) {
        X !== pe && !L && (i.colorMask(pe, pe, pe, pe), X = pe);
      },
      setLocked: function(pe) {
        L = pe;
      },
      setClear: function(pe, de, ke, gt, At) {
        At === !0 && (pe *= gt, de *= gt, ke *= gt), ce.set(pe, de, ke, gt), J.equals(ce) === !1 && (i.clearColor(pe, de, ke, gt), J.copy(ce));
      },
      reset: function() {
        L = !1, X = null, J.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let L = !1, ce = !1, X = null, J = null, pe = null;
    return {
      setReversed: function(de) {
        if (ce !== de) {
          const ke = e.get("EXT_clip_control");
          ce ? ke.clipControlEXT(ke.LOWER_LEFT_EXT, ke.ZERO_TO_ONE_EXT) : ke.clipControlEXT(ke.LOWER_LEFT_EXT, ke.NEGATIVE_ONE_TO_ONE_EXT);
          const gt = pe;
          pe = null, this.setClear(gt);
        }
        ce = de;
      },
      getReversed: function() {
        return ce;
      },
      setTest: function(de) {
        de ? le(i.DEPTH_TEST) : Re(i.DEPTH_TEST);
      },
      setMask: function(de) {
        X !== de && !L && (i.depthMask(de), X = de);
      },
      setFunc: function(de) {
        if (ce && (de = D0[de]), J !== de) {
          switch (de) {
            case Vo:
              i.depthFunc(i.NEVER);
              break;
            case Go:
              i.depthFunc(i.ALWAYS);
              break;
            case $o:
              i.depthFunc(i.LESS);
              break;
            case ns:
              i.depthFunc(i.LEQUAL);
              break;
            case Wo:
              i.depthFunc(i.EQUAL);
              break;
            case Xo:
              i.depthFunc(i.GEQUAL);
              break;
            case Yo:
              i.depthFunc(i.GREATER);
              break;
            case qo:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          J = de;
        }
      },
      setLocked: function(de) {
        L = de;
      },
      setClear: function(de) {
        pe !== de && (ce && (de = 1 - de), i.clearDepth(de), pe = de);
      },
      reset: function() {
        L = !1, X = null, J = null, pe = null, ce = !1;
      }
    };
  }
  function s() {
    let L = !1, ce = null, X = null, J = null, pe = null, de = null, ke = null, gt = null, At = null;
    return {
      setTest: function(st) {
        L || (st ? le(i.STENCIL_TEST) : Re(i.STENCIL_TEST));
      },
      setMask: function(st) {
        ce !== st && !L && (i.stencilMask(st), ce = st);
      },
      setFunc: function(st, Jt, fn) {
        (X !== st || J !== Jt || pe !== fn) && (i.stencilFunc(st, Jt, fn), X = st, J = Jt, pe = fn);
      },
      setOp: function(st, Jt, fn) {
        (de !== st || ke !== Jt || gt !== fn) && (i.stencilOp(st, Jt, fn), de = st, ke = Jt, gt = fn);
      },
      setLocked: function(st) {
        L = st;
      },
      setClear: function(st) {
        At !== st && (i.clearStencil(st), At = st);
      },
      reset: function() {
        L = !1, ce = null, X = null, J = null, pe = null, de = null, ke = null, gt = null, At = null;
      }
    };
  }
  const r = new t(), o = new n(), a = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, d = {}, u = /* @__PURE__ */ new WeakMap(), m = [], _ = null, g = !1, p = null, f = null, E = null, w = null, b = null, C = null, T = null, A = new We(0, 0, 0), D = 0, S = !1, y = null, P = null, G = null, F = null, H = null;
  const W = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let O = !1, ee = 0;
  const V = i.getParameter(i.VERSION);
  V.indexOf("WebGL") !== -1 ? (ee = parseFloat(/^WebGL (\d)/.exec(V)[1]), O = ee >= 1) : V.indexOf("OpenGL ES") !== -1 && (ee = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]), O = ee >= 2);
  let re = null, he = {};
  const _e = i.getParameter(i.SCISSOR_BOX), Be = i.getParameter(i.VIEWPORT), et = new lt().fromArray(_e), K = new lt().fromArray(Be);
  function ie(L, ce, X, J) {
    const pe = new Uint8Array(4), de = i.createTexture();
    i.bindTexture(L, de), i.texParameteri(L, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(L, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let ke = 0; ke < X; ke++)
      L === i.TEXTURE_3D || L === i.TEXTURE_2D_ARRAY ? i.texImage3D(ce, 0, i.RGBA, 1, 1, J, 0, i.RGBA, i.UNSIGNED_BYTE, pe) : i.texImage2D(ce + ke, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, pe);
    return de;
  }
  const Me = {};
  Me[i.TEXTURE_2D] = ie(i.TEXTURE_2D, i.TEXTURE_2D, 1), Me[i.TEXTURE_CUBE_MAP] = ie(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Me[i.TEXTURE_2D_ARRAY] = ie(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Me[i.TEXTURE_3D] = ie(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), le(i.DEPTH_TEST), o.setFunc(ns), Ge(!1), $e(Ll), le(i.CULL_FACE), N($n);
  function le(L) {
    h[L] !== !0 && (i.enable(L), h[L] = !0);
  }
  function Re(L) {
    h[L] !== !1 && (i.disable(L), h[L] = !1);
  }
  function Pe(L, ce) {
    return d[L] !== ce ? (i.bindFramebuffer(L, ce), d[L] = ce, L === i.DRAW_FRAMEBUFFER && (d[i.FRAMEBUFFER] = ce), L === i.FRAMEBUFFER && (d[i.DRAW_FRAMEBUFFER] = ce), !0) : !1;
  }
  function Ne(L, ce) {
    let X = m, J = !1;
    if (L) {
      X = u.get(ce), X === void 0 && (X = [], u.set(ce, X));
      const pe = L.textures;
      if (X.length !== pe.length || X[0] !== i.COLOR_ATTACHMENT0) {
        for (let de = 0, ke = pe.length; de < ke; de++)
          X[de] = i.COLOR_ATTACHMENT0 + de;
        X.length = pe.length, J = !0;
      }
    } else
      X[0] !== i.BACK && (X[0] = i.BACK, J = !0);
    J && i.drawBuffers(X);
  }
  function ut(L) {
    return _ !== L ? (i.useProgram(L), _ = L, !0) : !1;
  }
  const Xe = {
    [ci]: i.FUNC_ADD,
    [Uu]: i.FUNC_SUBTRACT,
    [Nu]: i.FUNC_REVERSE_SUBTRACT
  };
  Xe[ku] = i.MIN, Xe[Fu] = i.MAX;
  const mt = {
    [Ou]: i.ZERO,
    [Bu]: i.ONE,
    [zu]: i.SRC_COLOR,
    [zo]: i.SRC_ALPHA,
    [Xu]: i.SRC_ALPHA_SATURATE,
    [$u]: i.DST_COLOR,
    [Vu]: i.DST_ALPHA,
    [Hu]: i.ONE_MINUS_SRC_COLOR,
    [Ho]: i.ONE_MINUS_SRC_ALPHA,
    [Wu]: i.ONE_MINUS_DST_COLOR,
    [Gu]: i.ONE_MINUS_DST_ALPHA,
    [Yu]: i.CONSTANT_COLOR,
    [qu]: i.ONE_MINUS_CONSTANT_COLOR,
    [ju]: i.CONSTANT_ALPHA,
    [Ku]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function N(L, ce, X, J, pe, de, ke, gt, At, st) {
    if (L === $n) {
      g === !0 && (Re(i.BLEND), g = !1);
      return;
    }
    if (g === !1 && (le(i.BLEND), g = !0), L !== Iu) {
      if (L !== p || st !== S) {
        if ((f !== ci || b !== ci) && (i.blendEquation(i.FUNC_ADD), f = ci, b = ci), st)
          switch (L) {
            case Ki:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Il:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case Ul:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Nl:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", L);
              break;
          }
        else
          switch (L) {
            case Ki:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Il:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case Ul:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Nl:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", L);
              break;
          }
        E = null, w = null, C = null, T = null, A.set(0, 0, 0), D = 0, p = L, S = st;
      }
      return;
    }
    pe = pe || ce, de = de || X, ke = ke || J, (ce !== f || pe !== b) && (i.blendEquationSeparate(Xe[ce], Xe[pe]), f = ce, b = pe), (X !== E || J !== w || de !== C || ke !== T) && (i.blendFuncSeparate(mt[X], mt[J], mt[de], mt[ke]), E = X, w = J, C = de, T = ke), (gt.equals(A) === !1 || At !== D) && (i.blendColor(gt.r, gt.g, gt.b, At), A.copy(gt), D = At), p = L, S = !1;
  }
  function Ot(L, ce) {
    L.side === bn ? Re(i.CULL_FACE) : le(i.CULL_FACE);
    let X = L.side === Ft;
    ce && (X = !X), Ge(X), L.blending === Ki && L.transparent === !1 ? N($n) : N(L.blending, L.blendEquation, L.blendSrc, L.blendDst, L.blendEquationAlpha, L.blendSrcAlpha, L.blendDstAlpha, L.blendColor, L.blendAlpha, L.premultipliedAlpha), o.setFunc(L.depthFunc), o.setTest(L.depthTest), o.setMask(L.depthWrite), r.setMask(L.colorWrite);
    const J = L.stencilWrite;
    a.setTest(J), J && (a.setMask(L.stencilWriteMask), a.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask), a.setOp(L.stencilFail, L.stencilZFail, L.stencilZPass)), $(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits), L.alphaToCoverage === !0 ? le(i.SAMPLE_ALPHA_TO_COVERAGE) : Re(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ge(L) {
    y !== L && (L ? i.frontFace(i.CW) : i.frontFace(i.CCW), y = L);
  }
  function $e(L) {
    L !== Du ? (le(i.CULL_FACE), L !== P && (L === Ll ? i.cullFace(i.BACK) : L === Lu ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Re(i.CULL_FACE), P = L;
  }
  function Ae(L) {
    L !== G && (O && i.lineWidth(L), G = L);
  }
  function $(L, ce, X) {
    L ? (le(i.POLYGON_OFFSET_FILL), (F !== ce || H !== X) && (i.polygonOffset(ce, X), F = ce, H = X)) : Re(i.POLYGON_OFFSET_FILL);
  }
  function Y(L) {
    L ? le(i.SCISSOR_TEST) : Re(i.SCISSOR_TEST);
  }
  function M(L) {
    L === void 0 && (L = i.TEXTURE0 + W - 1), re !== L && (i.activeTexture(L), re = L);
  }
  function v(L, ce, X) {
    X === void 0 && (re === null ? X = i.TEXTURE0 + W - 1 : X = re);
    let J = he[X];
    J === void 0 && (J = { type: void 0, texture: void 0 }, he[X] = J), (J.type !== L || J.texture !== ce) && (re !== X && (i.activeTexture(X), re = X), i.bindTexture(L, ce || Me[L]), J.type = L, J.texture = ce);
  }
  function k() {
    const L = he[re];
    L !== void 0 && L.type !== void 0 && (i.bindTexture(L.type, null), L.type = void 0, L.texture = void 0);
  }
  function q() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Z() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function j() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function ve() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function oe() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function me() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Ve() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function te() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function fe() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function De() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Le(L) {
    et.equals(L) === !1 && (i.scissor(L.x, L.y, L.z, L.w), et.copy(L));
  }
  function xe(L) {
    K.equals(L) === !1 && (i.viewport(L.x, L.y, L.z, L.w), K.copy(L));
  }
  function qe(L, ce) {
    let X = c.get(ce);
    X === void 0 && (X = /* @__PURE__ */ new WeakMap(), c.set(ce, X));
    let J = X.get(L);
    J === void 0 && (J = i.getUniformBlockIndex(ce, L.name), X.set(L, J));
  }
  function ze(L, ce) {
    const J = c.get(ce).get(L);
    l.get(ce) !== J && (i.uniformBlockBinding(ce, J, L.__bindingPointIndex), l.set(ce, J));
  }
  function ht() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, re = null, he = {}, d = {}, u = /* @__PURE__ */ new WeakMap(), m = [], _ = null, g = !1, p = null, f = null, E = null, w = null, b = null, C = null, T = null, A = new We(0, 0, 0), D = 0, S = !1, y = null, P = null, G = null, F = null, H = null, et.set(0, 0, i.canvas.width, i.canvas.height), K.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: le,
    disable: Re,
    bindFramebuffer: Pe,
    drawBuffers: Ne,
    useProgram: ut,
    setBlending: N,
    setMaterial: Ot,
    setFlipSided: Ge,
    setCullFace: $e,
    setLineWidth: Ae,
    setPolygonOffset: $,
    setScissorTest: Y,
    activeTexture: M,
    bindTexture: v,
    unbindTexture: k,
    compressedTexImage2D: q,
    compressedTexImage3D: Z,
    texImage2D: fe,
    texImage3D: De,
    updateUBOMapping: qe,
    uniformBlockBinding: ze,
    texStorage2D: Ve,
    texStorage3D: te,
    texSubImage2D: j,
    texSubImage3D: ve,
    compressedTexSubImage2D: oe,
    compressedTexSubImage3D: me,
    scissor: Le,
    viewport: xe,
    reset: ht
  };
}
function Rc(i, e, t, n) {
  const s = I0(n);
  switch (t) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case wh:
      return i * e;
    case Th:
      return i * e;
    case Ah:
      return i * e * 2;
    case Wa:
      return i * e / s.components * s.byteLength;
    case Xa:
      return i * e / s.components * s.byteLength;
    case Ch:
      return i * e * 2 / s.components * s.byteLength;
    case Ya:
      return i * e * 2 / s.components * s.byteLength;
    case Eh:
      return i * e * 3 / s.components * s.byteLength;
    case sn:
      return i * e * 4 / s.components * s.byteLength;
    case qa:
      return i * e * 4 / s.components * s.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case br:
    case Sr:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case wr:
    case Er:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case Qo:
    case ta:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case Jo:
    case ea:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case na:
    case ia:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case sa:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case ra:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case oa:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case aa:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case la:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case ca:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case ha:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case da:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case ua:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case fa:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case pa:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case ma:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case _a:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case ga:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case va:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case Tr:
    case xa:
    case ya:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case Rh:
    case Ma:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case ba:
    case Sa:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function I0(i) {
  switch (i) {
    case Cn:
    case Mh:
      return { byteLength: 1, components: 1 };
    case ks:
    case bh:
    case zs:
      return { byteLength: 2, components: 1 };
    case Ga:
    case $a:
      return { byteLength: 2, components: 4 };
    case _i:
    case Va:
    case dn:
      return { byteLength: 4, components: 1 };
    case Sh:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
function U0(i, e, t, n, s, r, o) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new Ie(), h = /* @__PURE__ */ new WeakMap();
  let d;
  const u = /* @__PURE__ */ new WeakMap();
  let m = !1;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(M, v) {
    return m ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(M, v)
    ) : Lr("canvas");
  }
  function g(M, v, k) {
    let q = 1;
    const Z = Y(M);
    if ((Z.width > k || Z.height > k) && (q = k / Math.max(Z.width, Z.height)), q < 1)
      if (typeof HTMLImageElement < "u" && M instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && M instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && M instanceof ImageBitmap || typeof VideoFrame < "u" && M instanceof VideoFrame) {
        const j = Math.floor(q * Z.width), ve = Math.floor(q * Z.height);
        d === void 0 && (d = _(j, ve));
        const oe = v ? _(j, ve) : d;
        return oe.width = j, oe.height = ve, oe.getContext("2d").drawImage(M, 0, 0, j, ve), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Z.width + "x" + Z.height + ") to (" + j + "x" + ve + ")."), oe;
      } else
        return "data" in M && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Z.width + "x" + Z.height + ")."), M;
    return M;
  }
  function p(M) {
    return M.generateMipmaps;
  }
  function f(M) {
    i.generateMipmap(M);
  }
  function E(M) {
    return M.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : M.isWebGL3DRenderTarget ? i.TEXTURE_3D : M.isWebGLArrayRenderTarget || M.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function w(M, v, k, q, Z = !1) {
    if (M !== null) {
      if (i[M] !== void 0) return i[M];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + M + "'");
    }
    let j = v;
    if (v === i.RED && (k === i.FLOAT && (j = i.R32F), k === i.HALF_FLOAT && (j = i.R16F), k === i.UNSIGNED_BYTE && (j = i.R8)), v === i.RED_INTEGER && (k === i.UNSIGNED_BYTE && (j = i.R8UI), k === i.UNSIGNED_SHORT && (j = i.R16UI), k === i.UNSIGNED_INT && (j = i.R32UI), k === i.BYTE && (j = i.R8I), k === i.SHORT && (j = i.R16I), k === i.INT && (j = i.R32I)), v === i.RG && (k === i.FLOAT && (j = i.RG32F), k === i.HALF_FLOAT && (j = i.RG16F), k === i.UNSIGNED_BYTE && (j = i.RG8)), v === i.RG_INTEGER && (k === i.UNSIGNED_BYTE && (j = i.RG8UI), k === i.UNSIGNED_SHORT && (j = i.RG16UI), k === i.UNSIGNED_INT && (j = i.RG32UI), k === i.BYTE && (j = i.RG8I), k === i.SHORT && (j = i.RG16I), k === i.INT && (j = i.RG32I)), v === i.RGB_INTEGER && (k === i.UNSIGNED_BYTE && (j = i.RGB8UI), k === i.UNSIGNED_SHORT && (j = i.RGB16UI), k === i.UNSIGNED_INT && (j = i.RGB32UI), k === i.BYTE && (j = i.RGB8I), k === i.SHORT && (j = i.RGB16I), k === i.INT && (j = i.RGB32I)), v === i.RGBA_INTEGER && (k === i.UNSIGNED_BYTE && (j = i.RGBA8UI), k === i.UNSIGNED_SHORT && (j = i.RGBA16UI), k === i.UNSIGNED_INT && (j = i.RGBA32UI), k === i.BYTE && (j = i.RGBA8I), k === i.SHORT && (j = i.RGBA16I), k === i.INT && (j = i.RGBA32I)), v === i.RGB && k === i.UNSIGNED_INT_5_9_9_9_REV && (j = i.RGB9_E5), v === i.RGBA) {
      const ve = Z ? Br : Ze.getTransfer(q);
      k === i.FLOAT && (j = i.RGBA32F), k === i.HALF_FLOAT && (j = i.RGBA16F), k === i.UNSIGNED_BYTE && (j = ve === ot ? i.SRGB8_ALPHA8 : i.RGBA8), k === i.UNSIGNED_SHORT_4_4_4_4 && (j = i.RGBA4), k === i.UNSIGNED_SHORT_5_5_5_1 && (j = i.RGB5_A1);
    }
    return (j === i.R16F || j === i.R32F || j === i.RG16F || j === i.RG32F || j === i.RGBA16F || j === i.RGBA32F) && e.get("EXT_color_buffer_float"), j;
  }
  function b(M, v) {
    let k;
    return M ? v === null || v === _i || v === os ? k = i.DEPTH24_STENCIL8 : v === dn ? k = i.DEPTH32F_STENCIL8 : v === ks && (k = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === _i || v === os ? k = i.DEPTH_COMPONENT24 : v === dn ? k = i.DEPTH_COMPONENT32F : v === ks && (k = i.DEPTH_COMPONENT16), k;
  }
  function C(M, v) {
    return p(M) === !0 || M.isFramebufferTexture && M.minFilter !== Xt && M.minFilter !== hn ? Math.log2(Math.max(v.width, v.height)) + 1 : M.mipmaps !== void 0 && M.mipmaps.length > 0 ? M.mipmaps.length : M.isCompressedTexture && Array.isArray(M.image) ? v.mipmaps.length : 1;
  }
  function T(M) {
    const v = M.target;
    v.removeEventListener("dispose", T), D(v), v.isVideoTexture && h.delete(v);
  }
  function A(M) {
    const v = M.target;
    v.removeEventListener("dispose", A), y(v);
  }
  function D(M) {
    const v = n.get(M);
    if (v.__webglInit === void 0) return;
    const k = M.source, q = u.get(k);
    if (q) {
      const Z = q[v.__cacheKey];
      Z.usedTimes--, Z.usedTimes === 0 && S(M), Object.keys(q).length === 0 && u.delete(k);
    }
    n.remove(M);
  }
  function S(M) {
    const v = n.get(M);
    i.deleteTexture(v.__webglTexture);
    const k = M.source, q = u.get(k);
    delete q[v.__cacheKey], o.memory.textures--;
  }
  function y(M) {
    const v = n.get(M);
    if (M.depthTexture && (M.depthTexture.dispose(), n.remove(M.depthTexture)), M.isWebGLCubeRenderTarget)
      for (let q = 0; q < 6; q++) {
        if (Array.isArray(v.__webglFramebuffer[q]))
          for (let Z = 0; Z < v.__webglFramebuffer[q].length; Z++) i.deleteFramebuffer(v.__webglFramebuffer[q][Z]);
        else
          i.deleteFramebuffer(v.__webglFramebuffer[q]);
        v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer[q]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let q = 0; q < v.__webglFramebuffer.length; q++) i.deleteFramebuffer(v.__webglFramebuffer[q]);
      else
        i.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && i.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let q = 0; q < v.__webglColorRenderbuffer.length; q++)
          v.__webglColorRenderbuffer[q] && i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);
      v.__webglDepthRenderbuffer && i.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const k = M.textures;
    for (let q = 0, Z = k.length; q < Z; q++) {
      const j = n.get(k[q]);
      j.__webglTexture && (i.deleteTexture(j.__webglTexture), o.memory.textures--), n.remove(k[q]);
    }
    n.remove(M);
  }
  let P = 0;
  function G() {
    P = 0;
  }
  function F() {
    const M = P;
    return M >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + M + " texture units while this GPU supports only " + s.maxTextures), P += 1, M;
  }
  function H(M) {
    const v = [];
    return v.push(M.wrapS), v.push(M.wrapT), v.push(M.wrapR || 0), v.push(M.magFilter), v.push(M.minFilter), v.push(M.anisotropy), v.push(M.internalFormat), v.push(M.format), v.push(M.type), v.push(M.generateMipmaps), v.push(M.premultiplyAlpha), v.push(M.flipY), v.push(M.unpackAlignment), v.push(M.colorSpace), v.join();
  }
  function W(M, v) {
    const k = n.get(M);
    if (M.isVideoTexture && Ae(M), M.isRenderTargetTexture === !1 && M.version > 0 && k.__version !== M.version) {
      const q = M.image;
      if (q === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (q.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        K(k, M, v);
        return;
      }
    }
    t.bindTexture(i.TEXTURE_2D, k.__webglTexture, i.TEXTURE0 + v);
  }
  function O(M, v) {
    const k = n.get(M);
    if (M.version > 0 && k.__version !== M.version) {
      K(k, M, v);
      return;
    }
    t.bindTexture(i.TEXTURE_2D_ARRAY, k.__webglTexture, i.TEXTURE0 + v);
  }
  function ee(M, v) {
    const k = n.get(M);
    if (M.version > 0 && k.__version !== M.version) {
      K(k, M, v);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, k.__webglTexture, i.TEXTURE0 + v);
  }
  function V(M, v) {
    const k = n.get(M);
    if (M.version > 0 && k.__version !== M.version) {
      ie(k, M, v);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, k.__webglTexture, i.TEXTURE0 + v);
  }
  const re = {
    [rs]: i.REPEAT,
    [ui]: i.CLAMP_TO_EDGE,
    [Zo]: i.MIRRORED_REPEAT
  }, he = {
    [Xt]: i.NEAREST,
    [of]: i.NEAREST_MIPMAP_NEAREST,
    [$s]: i.NEAREST_MIPMAP_LINEAR,
    [hn]: i.LINEAR,
    [Jr]: i.LINEAR_MIPMAP_NEAREST,
    [fi]: i.LINEAR_MIPMAP_LINEAR
  }, _e = {
    [hf]: i.NEVER,
    [_f]: i.ALWAYS,
    [df]: i.LESS,
    [Dh]: i.LEQUAL,
    [uf]: i.EQUAL,
    [mf]: i.GEQUAL,
    [ff]: i.GREATER,
    [pf]: i.NOTEQUAL
  };
  function Be(M, v) {
    if (v.type === dn && e.has("OES_texture_float_linear") === !1 && (v.magFilter === hn || v.magFilter === Jr || v.magFilter === $s || v.magFilter === fi || v.minFilter === hn || v.minFilter === Jr || v.minFilter === $s || v.minFilter === fi) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(M, i.TEXTURE_WRAP_S, re[v.wrapS]), i.texParameteri(M, i.TEXTURE_WRAP_T, re[v.wrapT]), (M === i.TEXTURE_3D || M === i.TEXTURE_2D_ARRAY) && i.texParameteri(M, i.TEXTURE_WRAP_R, re[v.wrapR]), i.texParameteri(M, i.TEXTURE_MAG_FILTER, he[v.magFilter]), i.texParameteri(M, i.TEXTURE_MIN_FILTER, he[v.minFilter]), v.compareFunction && (i.texParameteri(M, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(M, i.TEXTURE_COMPARE_FUNC, _e[v.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === Xt || v.minFilter !== $s && v.minFilter !== fi || v.type === dn && e.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const k = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(M, k.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function et(M, v) {
    let k = !1;
    M.__webglInit === void 0 && (M.__webglInit = !0, v.addEventListener("dispose", T));
    const q = v.source;
    let Z = u.get(q);
    Z === void 0 && (Z = {}, u.set(q, Z));
    const j = H(v);
    if (j !== M.__cacheKey) {
      Z[j] === void 0 && (Z[j] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, k = !0), Z[j].usedTimes++;
      const ve = Z[M.__cacheKey];
      ve !== void 0 && (Z[M.__cacheKey].usedTimes--, ve.usedTimes === 0 && S(v)), M.__cacheKey = j, M.__webglTexture = Z[j].texture;
    }
    return k;
  }
  function K(M, v, k) {
    let q = i.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (q = i.TEXTURE_2D_ARRAY), v.isData3DTexture && (q = i.TEXTURE_3D);
    const Z = et(M, v), j = v.source;
    t.bindTexture(q, M.__webglTexture, i.TEXTURE0 + k);
    const ve = n.get(j);
    if (j.version !== ve.__version || Z === !0) {
      t.activeTexture(i.TEXTURE0 + k);
      const oe = Ze.getPrimaries(Ze.workingColorSpace), me = v.colorSpace === Sn ? null : Ze.getPrimaries(v.colorSpace), Ve = v.colorSpace === Sn || oe === me ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ve);
      let te = g(v.image, !1, s.maxTextureSize);
      te = $(v, te);
      const fe = r.convert(v.format, v.colorSpace), De = r.convert(v.type);
      let Le = w(v.internalFormat, fe, De, v.colorSpace, v.isVideoTexture);
      Be(q, v);
      let xe;
      const qe = v.mipmaps, ze = v.isVideoTexture !== !0, ht = ve.__version === void 0 || Z === !0, L = j.dataReady, ce = C(v, te);
      if (v.isDepthTexture)
        Le = b(v.format === as, v.type), ht && (ze ? t.texStorage2D(i.TEXTURE_2D, 1, Le, te.width, te.height) : t.texImage2D(i.TEXTURE_2D, 0, Le, te.width, te.height, 0, fe, De, null));
      else if (v.isDataTexture)
        if (qe.length > 0) {
          ze && ht && t.texStorage2D(i.TEXTURE_2D, ce, Le, qe[0].width, qe[0].height);
          for (let X = 0, J = qe.length; X < J; X++)
            xe = qe[X], ze ? L && t.texSubImage2D(i.TEXTURE_2D, X, 0, 0, xe.width, xe.height, fe, De, xe.data) : t.texImage2D(i.TEXTURE_2D, X, Le, xe.width, xe.height, 0, fe, De, xe.data);
          v.generateMipmaps = !1;
        } else
          ze ? (ht && t.texStorage2D(i.TEXTURE_2D, ce, Le, te.width, te.height), L && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, te.width, te.height, fe, De, te.data)) : t.texImage2D(i.TEXTURE_2D, 0, Le, te.width, te.height, 0, fe, De, te.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          ze && ht && t.texStorage3D(i.TEXTURE_2D_ARRAY, ce, Le, qe[0].width, qe[0].height, te.depth);
          for (let X = 0, J = qe.length; X < J; X++)
            if (xe = qe[X], v.format !== sn)
              if (fe !== null)
                if (ze) {
                  if (L)
                    if (v.layerUpdates.size > 0) {
                      const pe = Rc(xe.width, xe.height, v.format, v.type);
                      for (const de of v.layerUpdates) {
                        const ke = xe.data.subarray(
                          de * pe / xe.data.BYTES_PER_ELEMENT,
                          (de + 1) * pe / xe.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, de, xe.width, xe.height, 1, fe, ke);
                      }
                      v.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, 0, xe.width, xe.height, te.depth, fe, xe.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, X, Le, xe.width, xe.height, te.depth, 0, xe.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              ze ? L && t.texSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, 0, xe.width, xe.height, te.depth, fe, De, xe.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, X, Le, xe.width, xe.height, te.depth, 0, fe, De, xe.data);
        } else {
          ze && ht && t.texStorage2D(i.TEXTURE_2D, ce, Le, qe[0].width, qe[0].height);
          for (let X = 0, J = qe.length; X < J; X++)
            xe = qe[X], v.format !== sn ? fe !== null ? ze ? L && t.compressedTexSubImage2D(i.TEXTURE_2D, X, 0, 0, xe.width, xe.height, fe, xe.data) : t.compressedTexImage2D(i.TEXTURE_2D, X, Le, xe.width, xe.height, 0, xe.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : ze ? L && t.texSubImage2D(i.TEXTURE_2D, X, 0, 0, xe.width, xe.height, fe, De, xe.data) : t.texImage2D(i.TEXTURE_2D, X, Le, xe.width, xe.height, 0, fe, De, xe.data);
        }
      else if (v.isDataArrayTexture)
        if (ze) {
          if (ht && t.texStorage3D(i.TEXTURE_2D_ARRAY, ce, Le, te.width, te.height, te.depth), L)
            if (v.layerUpdates.size > 0) {
              const X = Rc(te.width, te.height, v.format, v.type);
              for (const J of v.layerUpdates) {
                const pe = te.data.subarray(
                  J * X / te.data.BYTES_PER_ELEMENT,
                  (J + 1) * X / te.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, J, te.width, te.height, 1, fe, De, pe);
              }
              v.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, te.width, te.height, te.depth, fe, De, te.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Le, te.width, te.height, te.depth, 0, fe, De, te.data);
      else if (v.isData3DTexture)
        ze ? (ht && t.texStorage3D(i.TEXTURE_3D, ce, Le, te.width, te.height, te.depth), L && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, te.width, te.height, te.depth, fe, De, te.data)) : t.texImage3D(i.TEXTURE_3D, 0, Le, te.width, te.height, te.depth, 0, fe, De, te.data);
      else if (v.isFramebufferTexture) {
        if (ht)
          if (ze)
            t.texStorage2D(i.TEXTURE_2D, ce, Le, te.width, te.height);
          else {
            let X = te.width, J = te.height;
            for (let pe = 0; pe < ce; pe++)
              t.texImage2D(i.TEXTURE_2D, pe, Le, X, J, 0, fe, De, null), X >>= 1, J >>= 1;
          }
      } else if (qe.length > 0) {
        if (ze && ht) {
          const X = Y(qe[0]);
          t.texStorage2D(i.TEXTURE_2D, ce, Le, X.width, X.height);
        }
        for (let X = 0, J = qe.length; X < J; X++)
          xe = qe[X], ze ? L && t.texSubImage2D(i.TEXTURE_2D, X, 0, 0, fe, De, xe) : t.texImage2D(i.TEXTURE_2D, X, Le, fe, De, xe);
        v.generateMipmaps = !1;
      } else if (ze) {
        if (ht) {
          const X = Y(te);
          t.texStorage2D(i.TEXTURE_2D, ce, Le, X.width, X.height);
        }
        L && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, fe, De, te);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, Le, fe, De, te);
      p(v) && f(q), ve.__version = j.version, v.onUpdate && v.onUpdate(v);
    }
    M.__version = v.version;
  }
  function ie(M, v, k) {
    if (v.image.length !== 6) return;
    const q = et(M, v), Z = v.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, M.__webglTexture, i.TEXTURE0 + k);
    const j = n.get(Z);
    if (Z.version !== j.__version || q === !0) {
      t.activeTexture(i.TEXTURE0 + k);
      const ve = Ze.getPrimaries(Ze.workingColorSpace), oe = v.colorSpace === Sn ? null : Ze.getPrimaries(v.colorSpace), me = v.colorSpace === Sn || ve === oe ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, me);
      const Ve = v.isCompressedTexture || v.image[0].isCompressedTexture, te = v.image[0] && v.image[0].isDataTexture, fe = [];
      for (let J = 0; J < 6; J++)
        !Ve && !te ? fe[J] = g(v.image[J], !0, s.maxCubemapSize) : fe[J] = te ? v.image[J].image : v.image[J], fe[J] = $(v, fe[J]);
      const De = fe[0], Le = r.convert(v.format, v.colorSpace), xe = r.convert(v.type), qe = w(v.internalFormat, Le, xe, v.colorSpace), ze = v.isVideoTexture !== !0, ht = j.__version === void 0 || q === !0, L = Z.dataReady;
      let ce = C(v, De);
      Be(i.TEXTURE_CUBE_MAP, v);
      let X;
      if (Ve) {
        ze && ht && t.texStorage2D(i.TEXTURE_CUBE_MAP, ce, qe, De.width, De.height);
        for (let J = 0; J < 6; J++) {
          X = fe[J].mipmaps;
          for (let pe = 0; pe < X.length; pe++) {
            const de = X[pe];
            v.format !== sn ? Le !== null ? ze ? L && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe, 0, 0, de.width, de.height, Le, de.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe, qe, de.width, de.height, 0, de.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : ze ? L && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe, 0, 0, de.width, de.height, Le, xe, de.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe, qe, de.width, de.height, 0, Le, xe, de.data);
          }
        }
      } else {
        if (X = v.mipmaps, ze && ht) {
          X.length > 0 && ce++;
          const J = Y(fe[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, ce, qe, J.width, J.height);
        }
        for (let J = 0; J < 6; J++)
          if (te) {
            ze ? L && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, fe[J].width, fe[J].height, Le, xe, fe[J].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, qe, fe[J].width, fe[J].height, 0, Le, xe, fe[J].data);
            for (let pe = 0; pe < X.length; pe++) {
              const ke = X[pe].image[J].image;
              ze ? L && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe + 1, 0, 0, ke.width, ke.height, Le, xe, ke.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe + 1, qe, ke.width, ke.height, 0, Le, xe, ke.data);
            }
          } else {
            ze ? L && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, Le, xe, fe[J]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, qe, Le, xe, fe[J]);
            for (let pe = 0; pe < X.length; pe++) {
              const de = X[pe];
              ze ? L && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe + 1, 0, 0, Le, xe, de.image[J]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + J, pe + 1, qe, Le, xe, de.image[J]);
            }
          }
      }
      p(v) && f(i.TEXTURE_CUBE_MAP), j.__version = Z.version, v.onUpdate && v.onUpdate(v);
    }
    M.__version = v.version;
  }
  function Me(M, v, k, q, Z, j) {
    const ve = r.convert(k.format, k.colorSpace), oe = r.convert(k.type), me = w(k.internalFormat, ve, oe, k.colorSpace), Ve = n.get(v), te = n.get(k);
    if (te.__renderTarget = v, !Ve.__hasExternalTextures) {
      const fe = Math.max(1, v.width >> j), De = Math.max(1, v.height >> j);
      Z === i.TEXTURE_3D || Z === i.TEXTURE_2D_ARRAY ? t.texImage3D(Z, j, me, fe, De, v.depth, 0, ve, oe, null) : t.texImage2D(Z, j, me, fe, De, 0, ve, oe, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, M), $e(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, q, Z, te.__webglTexture, 0, Ge(v)) : (Z === i.TEXTURE_2D || Z >= i.TEXTURE_CUBE_MAP_POSITIVE_X && Z <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, q, Z, te.__webglTexture, j), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function le(M, v, k) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, M), v.depthBuffer) {
      const q = v.depthTexture, Z = q && q.isDepthTexture ? q.type : null, j = b(v.stencilBuffer, Z), ve = v.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, oe = Ge(v);
      $e(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, oe, j, v.width, v.height) : k ? i.renderbufferStorageMultisample(i.RENDERBUFFER, oe, j, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, j, v.width, v.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, ve, i.RENDERBUFFER, M);
    } else {
      const q = v.textures;
      for (let Z = 0; Z < q.length; Z++) {
        const j = q[Z], ve = r.convert(j.format, j.colorSpace), oe = r.convert(j.type), me = w(j.internalFormat, ve, oe, j.colorSpace), Ve = Ge(v);
        k && $e(v) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Ve, me, v.width, v.height) : $e(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Ve, me, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, me, v.width, v.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Re(M, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i.FRAMEBUFFER, M), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const q = n.get(v.depthTexture);
    q.__renderTarget = v, (!q.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), W(v.depthTexture, 0);
    const Z = q.__webglTexture, j = Ge(v);
    if (v.depthTexture.format === Zi)
      $e(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, Z, 0, j) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, Z, 0);
    else if (v.depthTexture.format === as)
      $e(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, Z, 0, j) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, Z, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Pe(M) {
    const v = n.get(M), k = M.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== M.depthTexture) {
      const q = M.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), q) {
        const Z = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, q.removeEventListener("dispose", Z);
        };
        q.addEventListener("dispose", Z), v.__depthDisposeCallback = Z;
      }
      v.__boundDepthTexture = q;
    }
    if (M.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (k) throw new Error("target.depthTexture not supported in Cube render targets");
      Re(v.__webglFramebuffer, M);
    } else if (k) {
      v.__webglDepthbuffer = [];
      for (let q = 0; q < 6; q++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[q]), v.__webglDepthbuffer[q] === void 0)
          v.__webglDepthbuffer[q] = i.createRenderbuffer(), le(v.__webglDepthbuffer[q], M, !1);
        else {
          const Z = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, j = v.__webglDepthbuffer[q];
          i.bindRenderbuffer(i.RENDERBUFFER, j), i.framebufferRenderbuffer(i.FRAMEBUFFER, Z, i.RENDERBUFFER, j);
        }
    } else if (t.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
      v.__webglDepthbuffer = i.createRenderbuffer(), le(v.__webglDepthbuffer, M, !1);
    else {
      const q = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Z = v.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, Z), i.framebufferRenderbuffer(i.FRAMEBUFFER, q, i.RENDERBUFFER, Z);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ne(M, v, k) {
    const q = n.get(M);
    v !== void 0 && Me(q.__webglFramebuffer, M, M.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), k !== void 0 && Pe(M);
  }
  function ut(M) {
    const v = M.texture, k = n.get(M), q = n.get(v);
    M.addEventListener("dispose", A);
    const Z = M.textures, j = M.isWebGLCubeRenderTarget === !0, ve = Z.length > 1;
    if (ve || (q.__webglTexture === void 0 && (q.__webglTexture = i.createTexture()), q.__version = v.version, o.memory.textures++), j) {
      k.__webglFramebuffer = [];
      for (let oe = 0; oe < 6; oe++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          k.__webglFramebuffer[oe] = [];
          for (let me = 0; me < v.mipmaps.length; me++)
            k.__webglFramebuffer[oe][me] = i.createFramebuffer();
        } else
          k.__webglFramebuffer[oe] = i.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        k.__webglFramebuffer = [];
        for (let oe = 0; oe < v.mipmaps.length; oe++)
          k.__webglFramebuffer[oe] = i.createFramebuffer();
      } else
        k.__webglFramebuffer = i.createFramebuffer();
      if (ve)
        for (let oe = 0, me = Z.length; oe < me; oe++) {
          const Ve = n.get(Z[oe]);
          Ve.__webglTexture === void 0 && (Ve.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (M.samples > 0 && $e(M) === !1) {
        k.__webglMultisampledFramebuffer = i.createFramebuffer(), k.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, k.__webglMultisampledFramebuffer);
        for (let oe = 0; oe < Z.length; oe++) {
          const me = Z[oe];
          k.__webglColorRenderbuffer[oe] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, k.__webglColorRenderbuffer[oe]);
          const Ve = r.convert(me.format, me.colorSpace), te = r.convert(me.type), fe = w(me.internalFormat, Ve, te, me.colorSpace, M.isXRRenderTarget === !0), De = Ge(M);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, De, fe, M.width, M.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + oe, i.RENDERBUFFER, k.__webglColorRenderbuffer[oe]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), M.depthBuffer && (k.__webglDepthRenderbuffer = i.createRenderbuffer(), le(k.__webglDepthRenderbuffer, M, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (j) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, q.__webglTexture), Be(i.TEXTURE_CUBE_MAP, v);
      for (let oe = 0; oe < 6; oe++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let me = 0; me < v.mipmaps.length; me++)
            Me(k.__webglFramebuffer[oe][me], M, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + oe, me);
        else
          Me(k.__webglFramebuffer[oe], M, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + oe, 0);
      p(v) && f(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (ve) {
      for (let oe = 0, me = Z.length; oe < me; oe++) {
        const Ve = Z[oe], te = n.get(Ve);
        t.bindTexture(i.TEXTURE_2D, te.__webglTexture), Be(i.TEXTURE_2D, Ve), Me(k.__webglFramebuffer, M, Ve, i.COLOR_ATTACHMENT0 + oe, i.TEXTURE_2D, 0), p(Ve) && f(i.TEXTURE_2D);
      }
      t.unbindTexture();
    } else {
      let oe = i.TEXTURE_2D;
      if ((M.isWebGL3DRenderTarget || M.isWebGLArrayRenderTarget) && (oe = M.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(oe, q.__webglTexture), Be(oe, v), v.mipmaps && v.mipmaps.length > 0)
        for (let me = 0; me < v.mipmaps.length; me++)
          Me(k.__webglFramebuffer[me], M, v, i.COLOR_ATTACHMENT0, oe, me);
      else
        Me(k.__webglFramebuffer, M, v, i.COLOR_ATTACHMENT0, oe, 0);
      p(v) && f(oe), t.unbindTexture();
    }
    M.depthBuffer && Pe(M);
  }
  function Xe(M) {
    const v = M.textures;
    for (let k = 0, q = v.length; k < q; k++) {
      const Z = v[k];
      if (p(Z)) {
        const j = E(M), ve = n.get(Z).__webglTexture;
        t.bindTexture(j, ve), f(j), t.unbindTexture();
      }
    }
  }
  const mt = [], N = [];
  function Ot(M) {
    if (M.samples > 0) {
      if ($e(M) === !1) {
        const v = M.textures, k = M.width, q = M.height;
        let Z = i.COLOR_BUFFER_BIT;
        const j = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ve = n.get(M), oe = v.length > 1;
        if (oe)
          for (let me = 0; me < v.length; me++)
            t.bindFramebuffer(i.FRAMEBUFFER, ve.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, ve.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, ve.__webglMultisampledFramebuffer), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ve.__webglFramebuffer);
        for (let me = 0; me < v.length; me++) {
          if (M.resolveDepthBuffer && (M.depthBuffer && (Z |= i.DEPTH_BUFFER_BIT), M.stencilBuffer && M.resolveStencilBuffer && (Z |= i.STENCIL_BUFFER_BIT)), oe) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, ve.__webglColorRenderbuffer[me]);
            const Ve = n.get(v[me]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Ve, 0);
          }
          i.blitFramebuffer(0, 0, k, q, 0, 0, k, q, Z, i.NEAREST), l === !0 && (mt.length = 0, N.length = 0, mt.push(i.COLOR_ATTACHMENT0 + me), M.depthBuffer && M.resolveDepthBuffer === !1 && (mt.push(j), N.push(j), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, N)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, mt));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), oe)
          for (let me = 0; me < v.length; me++) {
            t.bindFramebuffer(i.FRAMEBUFFER, ve.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.RENDERBUFFER, ve.__webglColorRenderbuffer[me]);
            const Ve = n.get(v[me]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, ve.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.TEXTURE_2D, Ve, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ve.__webglMultisampledFramebuffer);
      } else if (M.depthBuffer && M.resolveDepthBuffer === !1 && l) {
        const v = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function Ge(M) {
    return Math.min(s.maxSamples, M.samples);
  }
  function $e(M) {
    const v = n.get(M);
    return M.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function Ae(M) {
    const v = o.render.frame;
    h.get(M) !== v && (h.set(M, v), M.update());
  }
  function $(M, v) {
    const k = M.colorSpace, q = M.format, Z = M.type;
    return M.isCompressedTexture === !0 || M.isVideoTexture === !0 || k !== cs && k !== Sn && (Ze.getTransfer(k) === ot ? (q !== sn || Z !== Cn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", k)), v;
  }
  function Y(M) {
    return typeof HTMLImageElement < "u" && M instanceof HTMLImageElement ? (c.width = M.naturalWidth || M.width, c.height = M.naturalHeight || M.height) : typeof VideoFrame < "u" && M instanceof VideoFrame ? (c.width = M.displayWidth, c.height = M.displayHeight) : (c.width = M.width, c.height = M.height), c;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = G, this.setTexture2D = W, this.setTexture2DArray = O, this.setTexture3D = ee, this.setTextureCube = V, this.rebindTextures = Ne, this.setupRenderTarget = ut, this.updateRenderTargetMipmap = Xe, this.updateMultisampleRenderTarget = Ot, this.setupDepthRenderbuffer = Pe, this.setupFrameBufferTexture = Me, this.useMultisampledRTT = $e;
}
function N0(i, e) {
  function t(n, s = Sn) {
    let r;
    const o = Ze.getTransfer(s);
    if (n === Cn) return i.UNSIGNED_BYTE;
    if (n === Ga) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === $a) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Sh) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Mh) return i.BYTE;
    if (n === bh) return i.SHORT;
    if (n === ks) return i.UNSIGNED_SHORT;
    if (n === Va) return i.INT;
    if (n === _i) return i.UNSIGNED_INT;
    if (n === dn) return i.FLOAT;
    if (n === zs) return i.HALF_FLOAT;
    if (n === wh) return i.ALPHA;
    if (n === Eh) return i.RGB;
    if (n === sn) return i.RGBA;
    if (n === Th) return i.LUMINANCE;
    if (n === Ah) return i.LUMINANCE_ALPHA;
    if (n === Zi) return i.DEPTH_COMPONENT;
    if (n === as) return i.DEPTH_STENCIL;
    if (n === Wa) return i.RED;
    if (n === Xa) return i.RED_INTEGER;
    if (n === Ch) return i.RG;
    if (n === Ya) return i.RG_INTEGER;
    if (n === qa) return i.RGBA_INTEGER;
    if (n === br || n === Sr || n === wr || n === Er)
      if (o === ot)
        if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === br) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Sr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === wr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Er) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === br) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Sr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === wr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Er) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === Jo || n === Qo || n === ea || n === ta)
      if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === Jo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Qo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === ea) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === ta) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === na || n === ia || n === sa)
      if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === na || n === ia) return o === ot ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === sa) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === ra || n === oa || n === aa || n === la || n === ca || n === ha || n === da || n === ua || n === fa || n === pa || n === ma || n === _a || n === ga || n === va)
      if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === ra) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === oa) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === aa) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === la) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === ca) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === ha) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === da) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === ua) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === fa) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === pa) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === ma) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === _a) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === ga) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === va) return o === ot ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === Tr || n === xa || n === ya)
      if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === Tr) return o === ot ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === xa) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === ya) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Rh || n === Ma || n === ba || n === Sa)
      if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === Tr) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Ma) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === ba) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Sa) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === os ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
class k0 extends Wt {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.cameras = e;
  }
}
class Xi extends Et {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const F0 = { type: "move" };
class To {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Xi(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Xi(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new R(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new R()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Xi(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new R(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new R()), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const n of e.hand.values())
          this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(e, t, n) {
    let s = null, r = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = !0;
        for (const g of e.hand.values()) {
          const p = t.getJointPose(g, n), f = this._getHandJoint(c, g);
          p !== null && (f.matrix.fromArray(p.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = p.radius), f.visible = p !== null;
        }
        const h = c.joints["index-finger-tip"], d = c.joints["thumb-tip"], u = h.position.distanceTo(d.position), m = 0.02, _ = 5e-3;
        c.inputState.pinching && u > m + _ ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !c.inputState.pinching && u <= m - _ && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(F0)));
    }
    return a !== null && (a.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  // private method
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new Xi();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
const O0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, B0 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class z0 {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t, n) {
    if (this.texture === null) {
      const s = new Tt(), r = e.properties.get(s);
      r.__webglTexture = t.texture, (t.depthNear != n.depthNear || t.depthFar != n.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = s;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new Yn({
        vertexShader: O0,
        fragmentShader: B0,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new Ke(new xi(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class H0 extends yi {
  constructor(e, t) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, d = null, u = null, m = null, _ = null;
    const g = new z0(), p = t.getContextAttributes();
    let f = null, E = null;
    const w = [], b = [], C = new Ie();
    let T = null;
    const A = new Wt();
    A.viewport = new lt();
    const D = new Wt();
    D.viewport = new lt();
    const S = [A, D], y = new k0();
    let P = null, G = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(K) {
      let ie = w[K];
      return ie === void 0 && (ie = new To(), w[K] = ie), ie.getTargetRaySpace();
    }, this.getControllerGrip = function(K) {
      let ie = w[K];
      return ie === void 0 && (ie = new To(), w[K] = ie), ie.getGripSpace();
    }, this.getHand = function(K) {
      let ie = w[K];
      return ie === void 0 && (ie = new To(), w[K] = ie), ie.getHandSpace();
    };
    function F(K) {
      const ie = b.indexOf(K.inputSource);
      if (ie === -1)
        return;
      const Me = w[ie];
      Me !== void 0 && (Me.update(K.inputSource, K.frame, c || o), Me.dispatchEvent({ type: K.type, data: K.inputSource }));
    }
    function H() {
      s.removeEventListener("select", F), s.removeEventListener("selectstart", F), s.removeEventListener("selectend", F), s.removeEventListener("squeeze", F), s.removeEventListener("squeezestart", F), s.removeEventListener("squeezeend", F), s.removeEventListener("end", H), s.removeEventListener("inputsourceschange", W);
      for (let K = 0; K < w.length; K++) {
        const ie = b[K];
        ie !== null && (b[K] = null, w[K].disconnect(ie));
      }
      P = null, G = null, g.reset(), e.setRenderTarget(f), m = null, u = null, d = null, s = null, E = null, et.stop(), n.isPresenting = !1, e.setPixelRatio(T), e.setSize(C.width, C.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(K) {
      r = K, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(K) {
      a = K, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(K) {
      c = K;
    }, this.getBaseLayer = function() {
      return u !== null ? u : m;
    }, this.getBinding = function() {
      return d;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(K) {
      if (s = K, s !== null) {
        if (f = e.getRenderTarget(), s.addEventListener("select", F), s.addEventListener("selectstart", F), s.addEventListener("selectend", F), s.addEventListener("squeeze", F), s.addEventListener("squeezestart", F), s.addEventListener("squeezeend", F), s.addEventListener("end", H), s.addEventListener("inputsourceschange", W), p.xrCompatible !== !0 && await t.makeXRCompatible(), T = e.getPixelRatio(), e.getSize(C), s.renderState.layers === void 0) {
          const ie = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: r
          };
          m = new XRWebGLLayer(s, t, ie), s.updateRenderState({ baseLayer: m }), e.setPixelRatio(1), e.setSize(m.framebufferWidth, m.framebufferHeight, !1), E = new gi(
            m.framebufferWidth,
            m.framebufferHeight,
            {
              format: sn,
              type: Cn,
              colorSpace: e.outputColorSpace,
              stencilBuffer: p.stencil
            }
          );
        } else {
          let ie = null, Me = null, le = null;
          p.depth && (le = p.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ie = p.stencil ? as : Zi, Me = p.stencil ? os : _i);
          const Re = {
            colorFormat: t.RGBA8,
            depthFormat: le,
            scaleFactor: r
          };
          d = new XRWebGLBinding(s, t), u = d.createProjectionLayer(Re), s.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth, u.textureHeight, !1), E = new gi(
            u.textureWidth,
            u.textureHeight,
            {
              format: sn,
              type: Cn,
              depthTexture: new Gh(u.textureWidth, u.textureHeight, Me, void 0, void 0, void 0, void 0, void 0, void 0, ie),
              stencilBuffer: p.stencil,
              colorSpace: e.outputColorSpace,
              samples: p.antialias ? 4 : 0,
              resolveDepthBuffer: u.ignoreDepthValues === !1
            }
          );
        }
        E.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await s.requestReferenceSpace(a), et.setContext(s), et.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function W(K) {
      for (let ie = 0; ie < K.removed.length; ie++) {
        const Me = K.removed[ie], le = b.indexOf(Me);
        le >= 0 && (b[le] = null, w[le].disconnect(Me));
      }
      for (let ie = 0; ie < K.added.length; ie++) {
        const Me = K.added[ie];
        let le = b.indexOf(Me);
        if (le === -1) {
          for (let Pe = 0; Pe < w.length; Pe++)
            if (Pe >= b.length) {
              b.push(Me), le = Pe;
              break;
            } else if (b[Pe] === null) {
              b[Pe] = Me, le = Pe;
              break;
            }
          if (le === -1) break;
        }
        const Re = w[le];
        Re && Re.connect(Me);
      }
    }
    const O = new R(), ee = new R();
    function V(K, ie, Me) {
      O.setFromMatrixPosition(ie.matrixWorld), ee.setFromMatrixPosition(Me.matrixWorld);
      const le = O.distanceTo(ee), Re = ie.projectionMatrix.elements, Pe = Me.projectionMatrix.elements, Ne = Re[14] / (Re[10] - 1), ut = Re[14] / (Re[10] + 1), Xe = (Re[9] + 1) / Re[5], mt = (Re[9] - 1) / Re[5], N = (Re[8] - 1) / Re[0], Ot = (Pe[8] + 1) / Pe[0], Ge = Ne * N, $e = Ne * Ot, Ae = le / (-N + Ot), $ = Ae * -N;
      if (ie.matrixWorld.decompose(K.position, K.quaternion, K.scale), K.translateX($), K.translateZ(Ae), K.matrixWorld.compose(K.position, K.quaternion, K.scale), K.matrixWorldInverse.copy(K.matrixWorld).invert(), Re[10] === -1)
        K.projectionMatrix.copy(ie.projectionMatrix), K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);
      else {
        const Y = Ne + Ae, M = ut + Ae, v = Ge - $, k = $e + (le - $), q = Xe * ut / M * Y, Z = mt * ut / M * Y;
        K.projectionMatrix.makePerspective(v, k, q, Z, Y, M), K.projectionMatrixInverse.copy(K.projectionMatrix).invert();
      }
    }
    function re(K, ie) {
      ie === null ? K.matrixWorld.copy(K.matrix) : K.matrixWorld.multiplyMatrices(ie.matrixWorld, K.matrix), K.matrixWorldInverse.copy(K.matrixWorld).invert();
    }
    this.updateCamera = function(K) {
      if (s === null) return;
      let ie = K.near, Me = K.far;
      g.texture !== null && (g.depthNear > 0 && (ie = g.depthNear), g.depthFar > 0 && (Me = g.depthFar)), y.near = D.near = A.near = ie, y.far = D.far = A.far = Me, (P !== y.near || G !== y.far) && (s.updateRenderState({
        depthNear: y.near,
        depthFar: y.far
      }), P = y.near, G = y.far), A.layers.mask = K.layers.mask | 2, D.layers.mask = K.layers.mask | 4, y.layers.mask = A.layers.mask | D.layers.mask;
      const le = K.parent, Re = y.cameras;
      re(y, le);
      for (let Pe = 0; Pe < Re.length; Pe++)
        re(Re[Pe], le);
      Re.length === 2 ? V(y, A, D) : y.projectionMatrix.copy(A.projectionMatrix), he(K, y, le);
    };
    function he(K, ie, Me) {
      Me === null ? K.matrix.copy(ie.matrixWorld) : (K.matrix.copy(Me.matrixWorld), K.matrix.invert(), K.matrix.multiply(ie.matrixWorld)), K.matrix.decompose(K.position, K.quaternion, K.scale), K.updateMatrixWorld(!0), K.projectionMatrix.copy(ie.projectionMatrix), K.projectionMatrixInverse.copy(ie.projectionMatrixInverse), K.isPerspectiveCamera && (K.fov = Fs * 2 * Math.atan(1 / K.projectionMatrix.elements[5]), K.zoom = 1);
    }
    this.getCamera = function() {
      return y;
    }, this.getFoveation = function() {
      if (!(u === null && m === null))
        return l;
    }, this.setFoveation = function(K) {
      l = K, u !== null && (u.fixedFoveation = K), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = K);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(y);
    };
    let _e = null;
    function Be(K, ie) {
      if (h = ie.getViewerPose(c || o), _ = ie, h !== null) {
        const Me = h.views;
        m !== null && (e.setRenderTargetFramebuffer(E, m.framebuffer), e.setRenderTarget(E));
        let le = !1;
        Me.length !== y.cameras.length && (y.cameras.length = 0, le = !0);
        for (let Pe = 0; Pe < Me.length; Pe++) {
          const Ne = Me[Pe];
          let ut = null;
          if (m !== null)
            ut = m.getViewport(Ne);
          else {
            const mt = d.getViewSubImage(u, Ne);
            ut = mt.viewport, Pe === 0 && (e.setRenderTargetTextures(
              E,
              mt.colorTexture,
              u.ignoreDepthValues ? void 0 : mt.depthStencilTexture
            ), e.setRenderTarget(E));
          }
          let Xe = S[Pe];
          Xe === void 0 && (Xe = new Wt(), Xe.layers.enable(Pe), Xe.viewport = new lt(), S[Pe] = Xe), Xe.matrix.fromArray(Ne.transform.matrix), Xe.matrix.decompose(Xe.position, Xe.quaternion, Xe.scale), Xe.projectionMatrix.fromArray(Ne.projectionMatrix), Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(), Xe.viewport.set(ut.x, ut.y, ut.width, ut.height), Pe === 0 && (y.matrix.copy(Xe.matrix), y.matrix.decompose(y.position, y.quaternion, y.scale)), le === !0 && y.cameras.push(Xe);
        }
        const Re = s.enabledFeatures;
        if (Re && Re.includes("depth-sensing")) {
          const Pe = d.getDepthInformation(Me[0]);
          Pe && Pe.isValid && Pe.texture && g.init(e, Pe, s.renderState);
        }
      }
      for (let Me = 0; Me < w.length; Me++) {
        const le = b[Me], Re = w[Me];
        le !== null && Re !== void 0 && Re.update(le, ie, c || o);
      }
      _e && _e(K, ie), ie.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ie }), _ = null;
    }
    const et = new Hh();
    et.setAnimationLoop(Be), this.setAnimationLoop = function(K) {
      _e = K;
    }, this.dispose = function() {
    };
  }
}
const ii = /* @__PURE__ */ new un(), V0 = /* @__PURE__ */ new it();
function G0(i, e) {
  function t(p, f) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), f.value.copy(p.matrix);
  }
  function n(p, f) {
    f.color.getRGB(p.fogColor.value, Oh(i)), f.isFog ? (p.fogNear.value = f.near, p.fogFar.value = f.far) : f.isFogExp2 && (p.fogDensity.value = f.density);
  }
  function s(p, f, E, w, b) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial ? r(p, f) : f.isMeshToonMaterial ? (r(p, f), d(p, f)) : f.isMeshPhongMaterial ? (r(p, f), h(p, f)) : f.isMeshStandardMaterial ? (r(p, f), u(p, f), f.isMeshPhysicalMaterial && m(p, f, b)) : f.isMeshMatcapMaterial ? (r(p, f), _(p, f)) : f.isMeshDepthMaterial ? r(p, f) : f.isMeshDistanceMaterial ? (r(p, f), g(p, f)) : f.isMeshNormalMaterial ? r(p, f) : f.isLineBasicMaterial ? (o(p, f), f.isLineDashedMaterial && a(p, f)) : f.isPointsMaterial ? l(p, f, E, w) : f.isSpriteMaterial ? c(p, f) : f.isShadowMaterial ? (p.color.value.copy(f.color), p.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function r(p, f) {
    p.opacity.value = f.opacity, f.color && p.diffuse.value.copy(f.color), f.emissive && p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (p.map.value = f.map, t(f.map, p.mapTransform)), f.alphaMap && (p.alphaMap.value = f.alphaMap, t(f.alphaMap, p.alphaMapTransform)), f.bumpMap && (p.bumpMap.value = f.bumpMap, t(f.bumpMap, p.bumpMapTransform), p.bumpScale.value = f.bumpScale, f.side === Ft && (p.bumpScale.value *= -1)), f.normalMap && (p.normalMap.value = f.normalMap, t(f.normalMap, p.normalMapTransform), p.normalScale.value.copy(f.normalScale), f.side === Ft && p.normalScale.value.negate()), f.displacementMap && (p.displacementMap.value = f.displacementMap, t(f.displacementMap, p.displacementMapTransform), p.displacementScale.value = f.displacementScale, p.displacementBias.value = f.displacementBias), f.emissiveMap && (p.emissiveMap.value = f.emissiveMap, t(f.emissiveMap, p.emissiveMapTransform)), f.specularMap && (p.specularMap.value = f.specularMap, t(f.specularMap, p.specularMapTransform)), f.alphaTest > 0 && (p.alphaTest.value = f.alphaTest);
    const E = e.get(f), w = E.envMap, b = E.envMapRotation;
    w && (p.envMap.value = w, ii.copy(b), ii.x *= -1, ii.y *= -1, ii.z *= -1, w.isCubeTexture && w.isRenderTargetTexture === !1 && (ii.y *= -1, ii.z *= -1), p.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(ii)), p.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = f.reflectivity, p.ior.value = f.ior, p.refractionRatio.value = f.refractionRatio), f.lightMap && (p.lightMap.value = f.lightMap, p.lightMapIntensity.value = f.lightMapIntensity, t(f.lightMap, p.lightMapTransform)), f.aoMap && (p.aoMap.value = f.aoMap, p.aoMapIntensity.value = f.aoMapIntensity, t(f.aoMap, p.aoMapTransform));
  }
  function o(p, f) {
    p.diffuse.value.copy(f.color), p.opacity.value = f.opacity, f.map && (p.map.value = f.map, t(f.map, p.mapTransform));
  }
  function a(p, f) {
    p.dashSize.value = f.dashSize, p.totalSize.value = f.dashSize + f.gapSize, p.scale.value = f.scale;
  }
  function l(p, f, E, w) {
    p.diffuse.value.copy(f.color), p.opacity.value = f.opacity, p.size.value = f.size * E, p.scale.value = w * 0.5, f.map && (p.map.value = f.map, t(f.map, p.uvTransform)), f.alphaMap && (p.alphaMap.value = f.alphaMap, t(f.alphaMap, p.alphaMapTransform)), f.alphaTest > 0 && (p.alphaTest.value = f.alphaTest);
  }
  function c(p, f) {
    p.diffuse.value.copy(f.color), p.opacity.value = f.opacity, p.rotation.value = f.rotation, f.map && (p.map.value = f.map, t(f.map, p.mapTransform)), f.alphaMap && (p.alphaMap.value = f.alphaMap, t(f.alphaMap, p.alphaMapTransform)), f.alphaTest > 0 && (p.alphaTest.value = f.alphaTest);
  }
  function h(p, f) {
    p.specular.value.copy(f.specular), p.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function d(p, f) {
    f.gradientMap && (p.gradientMap.value = f.gradientMap);
  }
  function u(p, f) {
    p.metalness.value = f.metalness, f.metalnessMap && (p.metalnessMap.value = f.metalnessMap, t(f.metalnessMap, p.metalnessMapTransform)), p.roughness.value = f.roughness, f.roughnessMap && (p.roughnessMap.value = f.roughnessMap, t(f.roughnessMap, p.roughnessMapTransform)), f.envMap && (p.envMapIntensity.value = f.envMapIntensity);
  }
  function m(p, f, E) {
    p.ior.value = f.ior, f.sheen > 0 && (p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), p.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (p.sheenColorMap.value = f.sheenColorMap, t(f.sheenColorMap, p.sheenColorMapTransform)), f.sheenRoughnessMap && (p.sheenRoughnessMap.value = f.sheenRoughnessMap, t(f.sheenRoughnessMap, p.sheenRoughnessMapTransform))), f.clearcoat > 0 && (p.clearcoat.value = f.clearcoat, p.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (p.clearcoatMap.value = f.clearcoatMap, t(f.clearcoatMap, p.clearcoatMapTransform)), f.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, t(f.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (p.clearcoatNormalMap.value = f.clearcoatNormalMap, t(f.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === Ft && p.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (p.dispersion.value = f.dispersion), f.iridescence > 0 && (p.iridescence.value = f.iridescence, p.iridescenceIOR.value = f.iridescenceIOR, p.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1], f.iridescenceMap && (p.iridescenceMap.value = f.iridescenceMap, t(f.iridescenceMap, p.iridescenceMapTransform)), f.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = f.iridescenceThicknessMap, t(f.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), f.transmission > 0 && (p.transmission.value = f.transmission, p.transmissionSamplerMap.value = E.texture, p.transmissionSamplerSize.value.set(E.width, E.height), f.transmissionMap && (p.transmissionMap.value = f.transmissionMap, t(f.transmissionMap, p.transmissionMapTransform)), p.thickness.value = f.thickness, f.thicknessMap && (p.thicknessMap.value = f.thicknessMap, t(f.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = f.attenuationDistance, p.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (p.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (p.anisotropyMap.value = f.anisotropyMap, t(f.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = f.specularIntensity, p.specularColor.value.copy(f.specularColor), f.specularColorMap && (p.specularColorMap.value = f.specularColorMap, t(f.specularColorMap, p.specularColorMapTransform)), f.specularIntensityMap && (p.specularIntensityMap.value = f.specularIntensityMap, t(f.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function _(p, f) {
    f.matcap && (p.matcap.value = f.matcap);
  }
  function g(p, f) {
    const E = e.get(f).light;
    p.referencePosition.value.setFromMatrixPosition(E.matrixWorld), p.nearDistance.value = E.shadow.camera.near, p.farDistance.value = E.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function $0(i, e, t, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(E, w) {
    const b = w.program;
    n.uniformBlockBinding(E, b);
  }
  function c(E, w) {
    let b = s[E.id];
    b === void 0 && (_(E), b = h(E), s[E.id] = b, E.addEventListener("dispose", p));
    const C = w.program;
    n.updateUBOMapping(E, C);
    const T = e.render.frame;
    r[E.id] !== T && (u(E), r[E.id] = T);
  }
  function h(E) {
    const w = d();
    E.__bindingPointIndex = w;
    const b = i.createBuffer(), C = E.__size, T = E.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, b), i.bufferData(i.UNIFORM_BUFFER, C, T), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, w, b), b;
  }
  function d() {
    for (let E = 0; E < a; E++)
      if (o.indexOf(E) === -1)
        return o.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(E) {
    const w = s[E.id], b = E.uniforms, C = E.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, w);
    for (let T = 0, A = b.length; T < A; T++) {
      const D = Array.isArray(b[T]) ? b[T] : [b[T]];
      for (let S = 0, y = D.length; S < y; S++) {
        const P = D[S];
        if (m(P, T, S, C) === !0) {
          const G = P.__offset, F = Array.isArray(P.value) ? P.value : [P.value];
          let H = 0;
          for (let W = 0; W < F.length; W++) {
            const O = F[W], ee = g(O);
            typeof O == "number" || typeof O == "boolean" ? (P.__data[0] = O, i.bufferSubData(i.UNIFORM_BUFFER, G + H, P.__data)) : O.isMatrix3 ? (P.__data[0] = O.elements[0], P.__data[1] = O.elements[1], P.__data[2] = O.elements[2], P.__data[3] = 0, P.__data[4] = O.elements[3], P.__data[5] = O.elements[4], P.__data[6] = O.elements[5], P.__data[7] = 0, P.__data[8] = O.elements[6], P.__data[9] = O.elements[7], P.__data[10] = O.elements[8], P.__data[11] = 0) : (O.toArray(P.__data, H), H += ee.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, G, P.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(E, w, b, C) {
    const T = E.value, A = w + "_" + b;
    if (C[A] === void 0)
      return typeof T == "number" || typeof T == "boolean" ? C[A] = T : C[A] = T.clone(), !0;
    {
      const D = C[A];
      if (typeof T == "number" || typeof T == "boolean") {
        if (D !== T)
          return C[A] = T, !0;
      } else if (D.equals(T) === !1)
        return D.copy(T), !0;
    }
    return !1;
  }
  function _(E) {
    const w = E.uniforms;
    let b = 0;
    const C = 16;
    for (let A = 0, D = w.length; A < D; A++) {
      const S = Array.isArray(w[A]) ? w[A] : [w[A]];
      for (let y = 0, P = S.length; y < P; y++) {
        const G = S[y], F = Array.isArray(G.value) ? G.value : [G.value];
        for (let H = 0, W = F.length; H < W; H++) {
          const O = F[H], ee = g(O), V = b % C, re = V % ee.boundary, he = V + re;
          b += re, he !== 0 && C - he < ee.storage && (b += C - he), G.__data = new Float32Array(ee.storage / Float32Array.BYTES_PER_ELEMENT), G.__offset = b, b += ee.storage;
        }
      }
    }
    const T = b % C;
    return T > 0 && (b += C - T), E.__size = b, E.__cache = {}, this;
  }
  function g(E) {
    const w = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof E == "number" || typeof E == "boolean" ? (w.boundary = 4, w.storage = 4) : E.isVector2 ? (w.boundary = 8, w.storage = 8) : E.isVector3 || E.isColor ? (w.boundary = 16, w.storage = 12) : E.isVector4 ? (w.boundary = 16, w.storage = 16) : E.isMatrix3 ? (w.boundary = 48, w.storage = 48) : E.isMatrix4 ? (w.boundary = 64, w.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", E), w;
  }
  function p(E) {
    const w = E.target;
    w.removeEventListener("dispose", p);
    const b = o.indexOf(w.__bindingPointIndex);
    o.splice(b, 1), i.deleteBuffer(s[w.id]), delete s[w.id], delete r[w.id];
  }
  function f() {
    for (const E in s)
      i.deleteBuffer(s[E]);
    o = [], s = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: f
  };
}
class W0 {
  constructor(e = {}) {
    const {
      canvas: t = If(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: d = !1,
      reverseDepthBuffer: u = !1
    } = e;
    this.isWebGLRenderer = !0;
    let m;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      m = n.getContextAttributes().alpha;
    } else
      m = o;
    const _ = new Uint32Array(4), g = new Int32Array(4);
    let p = null, f = null;
    const E = [], w = [];
    this.domElement = t, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Ht, this.toneMapping = Wn, this.toneMappingExposure = 1;
    const b = this;
    let C = !1, T = 0, A = 0, D = null, S = -1, y = null;
    const P = new lt(), G = new lt();
    let F = null;
    const H = new We(0);
    let W = 0, O = t.width, ee = t.height, V = 1, re = null, he = null;
    const _e = new lt(0, 0, O, ee), Be = new lt(0, 0, O, ee);
    let et = !1;
    const K = new Za();
    let ie = !1, Me = !1;
    const le = new it(), Re = new it(), Pe = new R(), Ne = new lt(), ut = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Xe = !1;
    function mt() {
      return D === null ? V : 1;
    }
    let N = n;
    function Ot(x, I) {
      return t.getContext(x, I);
    }
    try {
      const x = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: d
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${Ha}`), t.addEventListener("webglcontextlost", J, !1), t.addEventListener("webglcontextrestored", pe, !1), t.addEventListener("webglcontextcreationerror", de, !1), N === null) {
        const I = "webgl2";
        if (N = Ot(I, x), N === null)
          throw Ot(I) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (x) {
      throw console.error("THREE.WebGLRenderer: " + x.message), x;
    }
    let Ge, $e, Ae, $, Y, M, v, k, q, Z, j, ve, oe, me, Ve, te, fe, De, Le, xe, qe, ze, ht, L;
    function ce() {
      Ge = new K_(N), Ge.init(), ze = new N0(N, Ge), $e = new $_(N, Ge, e, ze), Ae = new L0(N, Ge), $e.reverseDepthBuffer && u && Ae.buffers.depth.setReversed(!0), $ = new Q_(N), Y = new g0(), M = new U0(N, Ge, Ae, Y, $e, ze, $), v = new X_(b), k = new j_(b), q = new op(N), ht = new V_(N, q), Z = new Z_(N, q, $, ht), j = new tg(N, Z, q, $), Le = new eg(N, $e, M), te = new W_(Y), ve = new _0(b, v, k, Ge, $e, ht, te), oe = new G0(b, Y), me = new x0(), Ve = new E0(Ge), De = new H_(b, v, k, Ae, j, m, l), fe = new P0(b, j, $e), L = new $0(N, $, $e, Ae), xe = new G_(N, Ge, $), qe = new J_(N, Ge, $), $.programs = ve.programs, b.capabilities = $e, b.extensions = Ge, b.properties = Y, b.renderLists = me, b.shadowMap = fe, b.state = Ae, b.info = $;
    }
    ce();
    const X = new H0(b, N);
    this.xr = X, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      const x = Ge.get("WEBGL_lose_context");
      x && x.loseContext();
    }, this.forceContextRestore = function() {
      const x = Ge.get("WEBGL_lose_context");
      x && x.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(x) {
      x !== void 0 && (V = x, this.setSize(O, ee, !1));
    }, this.getSize = function(x) {
      return x.set(O, ee);
    }, this.setSize = function(x, I, B = !0) {
      if (X.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      O = x, ee = I, t.width = Math.floor(x * V), t.height = Math.floor(I * V), B === !0 && (t.style.width = x + "px", t.style.height = I + "px"), this.setViewport(0, 0, x, I);
    }, this.getDrawingBufferSize = function(x) {
      return x.set(O * V, ee * V).floor();
    }, this.setDrawingBufferSize = function(x, I, B) {
      O = x, ee = I, V = B, t.width = Math.floor(x * B), t.height = Math.floor(I * B), this.setViewport(0, 0, x, I);
    }, this.getCurrentViewport = function(x) {
      return x.copy(P);
    }, this.getViewport = function(x) {
      return x.copy(_e);
    }, this.setViewport = function(x, I, B, z) {
      x.isVector4 ? _e.set(x.x, x.y, x.z, x.w) : _e.set(x, I, B, z), Ae.viewport(P.copy(_e).multiplyScalar(V).round());
    }, this.getScissor = function(x) {
      return x.copy(Be);
    }, this.setScissor = function(x, I, B, z) {
      x.isVector4 ? Be.set(x.x, x.y, x.z, x.w) : Be.set(x, I, B, z), Ae.scissor(G.copy(Be).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return et;
    }, this.setScissorTest = function(x) {
      Ae.setScissorTest(et = x);
    }, this.setOpaqueSort = function(x) {
      re = x;
    }, this.setTransparentSort = function(x) {
      he = x;
    }, this.getClearColor = function(x) {
      return x.copy(De.getClearColor());
    }, this.setClearColor = function() {
      De.setClearColor.apply(De, arguments);
    }, this.getClearAlpha = function() {
      return De.getClearAlpha();
    }, this.setClearAlpha = function() {
      De.setClearAlpha.apply(De, arguments);
    }, this.clear = function(x = !0, I = !0, B = !0) {
      let z = 0;
      if (x) {
        let U = !1;
        if (D !== null) {
          const se = D.texture.format;
          U = se === qa || se === Ya || se === Xa;
        }
        if (U) {
          const se = D.texture.type, ue = se === Cn || se === _i || se === ks || se === os || se === Ga || se === $a, be = De.getClearColor(), Se = De.getClearAlpha(), Ue = be.r, Fe = be.g, we = be.b;
          ue ? (_[0] = Ue, _[1] = Fe, _[2] = we, _[3] = Se, N.clearBufferuiv(N.COLOR, 0, _)) : (g[0] = Ue, g[1] = Fe, g[2] = we, g[3] = Se, N.clearBufferiv(N.COLOR, 0, g));
        } else
          z |= N.COLOR_BUFFER_BIT;
      }
      I && (z |= N.DEPTH_BUFFER_BIT), B && (z |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N.clear(z);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", J, !1), t.removeEventListener("webglcontextrestored", pe, !1), t.removeEventListener("webglcontextcreationerror", de, !1), me.dispose(), Ve.dispose(), Y.dispose(), v.dispose(), k.dispose(), j.dispose(), ht.dispose(), L.dispose(), ve.dispose(), X.dispose(), X.removeEventListener("sessionstart", nl), X.removeEventListener("sessionend", il), Kn.stop();
    };
    function J(x) {
      x.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), C = !0;
    }
    function pe() {
      console.log("THREE.WebGLRenderer: Context Restored."), C = !1;
      const x = $.autoReset, I = fe.enabled, B = fe.autoUpdate, z = fe.needsUpdate, U = fe.type;
      ce(), $.autoReset = x, fe.enabled = I, fe.autoUpdate = B, fe.needsUpdate = z, fe.type = U;
    }
    function de(x) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", x.statusMessage);
    }
    function ke(x) {
      const I = x.target;
      I.removeEventListener("dispose", ke), gt(I);
    }
    function gt(x) {
      At(x), Y.remove(x);
    }
    function At(x) {
      const I = Y.get(x).programs;
      I !== void 0 && (I.forEach(function(B) {
        ve.releaseProgram(B);
      }), x.isShaderMaterial && ve.releaseShaderCache(x));
    }
    this.renderBufferDirect = function(x, I, B, z, U, se) {
      I === null && (I = ut);
      const ue = U.isMesh && U.matrixWorld.determinant() < 0, be = md(x, I, B, z, U);
      Ae.setMaterial(z, ue);
      let Se = B.index, Ue = 1;
      if (z.wireframe === !0) {
        if (Se = Z.getWireframeAttribute(B), Se === void 0) return;
        Ue = 2;
      }
      const Fe = B.drawRange, we = B.attributes.position;
      let Je = Fe.start * Ue, dt = (Fe.start + Fe.count) * Ue;
      se !== null && (Je = Math.max(Je, se.start * Ue), dt = Math.min(dt, (se.start + se.count) * Ue)), Se !== null ? (Je = Math.max(Je, 0), dt = Math.min(dt, Se.count)) : we != null && (Je = Math.max(Je, 0), dt = Math.min(dt, we.count));
      const ft = dt - Je;
      if (ft < 0 || ft === 1 / 0) return;
      ht.setup(U, z, be, B, Se);
      let Bt, tt = xe;
      if (Se !== null && (Bt = q.get(Se), tt = qe, tt.setIndex(Bt)), U.isMesh)
        z.wireframe === !0 ? (Ae.setLineWidth(z.wireframeLinewidth * mt()), tt.setMode(N.LINES)) : tt.setMode(N.TRIANGLES);
      else if (U.isLine) {
        let Ee = z.linewidth;
        Ee === void 0 && (Ee = 1), Ae.setLineWidth(Ee * mt()), U.isLineSegments ? tt.setMode(N.LINES) : U.isLineLoop ? tt.setMode(N.LINE_LOOP) : tt.setMode(N.LINE_STRIP);
      } else U.isPoints ? tt.setMode(N.POINTS) : U.isSprite && tt.setMode(N.TRIANGLES);
      if (U.isBatchedMesh)
        if (U._multiDrawInstances !== null)
          tt.renderMultiDrawInstances(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount, U._multiDrawInstances);
        else if (Ge.get("WEBGL_multi_draw"))
          tt.renderMultiDraw(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount);
        else {
          const Ee = U._multiDrawStarts, pn = U._multiDrawCounts, nt = U._multiDrawCount, Qt = Se ? q.get(Se).bytesPerElement : 1, bi = Y.get(z).currentProgram.getUniforms();
          for (let Vt = 0; Vt < nt; Vt++)
            bi.setValue(N, "_gl_DrawID", Vt), tt.render(Ee[Vt] / Qt, pn[Vt]);
        }
      else if (U.isInstancedMesh)
        tt.renderInstances(Je, ft, U.count);
      else if (B.isInstancedBufferGeometry) {
        const Ee = B._maxInstanceCount !== void 0 ? B._maxInstanceCount : 1 / 0, pn = Math.min(B.instanceCount, Ee);
        tt.renderInstances(Je, ft, pn);
      } else
        tt.render(Je, ft);
    };
    function st(x, I, B) {
      x.transparent === !0 && x.side === bn && x.forceSinglePass === !1 ? (x.side = Ft, x.needsUpdate = !0, Gs(x, I, B), x.side = Xn, x.needsUpdate = !0, Gs(x, I, B), x.side = bn) : Gs(x, I, B);
    }
    this.compile = function(x, I, B = null) {
      B === null && (B = x), f = Ve.get(B), f.init(I), w.push(f), B.traverseVisible(function(U) {
        U.isLight && U.layers.test(I.layers) && (f.pushLight(U), U.castShadow && f.pushShadow(U));
      }), x !== B && x.traverseVisible(function(U) {
        U.isLight && U.layers.test(I.layers) && (f.pushLight(U), U.castShadow && f.pushShadow(U));
      }), f.setupLights();
      const z = /* @__PURE__ */ new Set();
      return x.traverse(function(U) {
        if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite))
          return;
        const se = U.material;
        if (se)
          if (Array.isArray(se))
            for (let ue = 0; ue < se.length; ue++) {
              const be = se[ue];
              st(be, B, U), z.add(be);
            }
          else
            st(se, B, U), z.add(se);
      }), w.pop(), f = null, z;
    }, this.compileAsync = function(x, I, B = null) {
      const z = this.compile(x, I, B);
      return new Promise((U) => {
        function se() {
          if (z.forEach(function(ue) {
            Y.get(ue).currentProgram.isReady() && z.delete(ue);
          }), z.size === 0) {
            U(x);
            return;
          }
          setTimeout(se, 10);
        }
        Ge.get("KHR_parallel_shader_compile") !== null ? se() : setTimeout(se, 10);
      });
    };
    let Jt = null;
    function fn(x) {
      Jt && Jt(x);
    }
    function nl() {
      Kn.stop();
    }
    function il() {
      Kn.start();
    }
    const Kn = new Hh();
    Kn.setAnimationLoop(fn), typeof self < "u" && Kn.setContext(self), this.setAnimationLoop = function(x) {
      Jt = x, X.setAnimationLoop(x), x === null ? Kn.stop() : Kn.start();
    }, X.addEventListener("sessionstart", nl), X.addEventListener("sessionend", il), this.render = function(x, I) {
      if (I !== void 0 && I.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === !0) return;
      if (x.matrixWorldAutoUpdate === !0 && x.updateMatrixWorld(), I.parent === null && I.matrixWorldAutoUpdate === !0 && I.updateMatrixWorld(), X.enabled === !0 && X.isPresenting === !0 && (X.cameraAutoUpdate === !0 && X.updateCamera(I), I = X.getCamera()), x.isScene === !0 && x.onBeforeRender(b, x, I, D), f = Ve.get(x, w.length), f.init(I), w.push(f), Re.multiplyMatrices(I.projectionMatrix, I.matrixWorldInverse), K.setFromProjectionMatrix(Re), Me = this.localClippingEnabled, ie = te.init(this.clippingPlanes, Me), p = me.get(x, E.length), p.init(), E.push(p), X.enabled === !0 && X.isPresenting === !0) {
        const se = b.xr.getDepthSensingMesh();
        se !== null && Xr(se, I, -1 / 0, b.sortObjects);
      }
      Xr(x, I, 0, b.sortObjects), p.finish(), b.sortObjects === !0 && p.sort(re, he), Xe = X.enabled === !1 || X.isPresenting === !1 || X.hasDepthSensing() === !1, Xe && De.addToRenderList(p, x), this.info.render.frame++, ie === !0 && te.beginShadows();
      const B = f.state.shadowsArray;
      fe.render(B, x, I), ie === !0 && te.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const z = p.opaque, U = p.transmissive;
      if (f.setupLights(), I.isArrayCamera) {
        const se = I.cameras;
        if (U.length > 0)
          for (let ue = 0, be = se.length; ue < be; ue++) {
            const Se = se[ue];
            rl(z, U, x, Se);
          }
        Xe && De.render(x);
        for (let ue = 0, be = se.length; ue < be; ue++) {
          const Se = se[ue];
          sl(p, x, Se, Se.viewport);
        }
      } else
        U.length > 0 && rl(z, U, x, I), Xe && De.render(x), sl(p, x, I);
      D !== null && (M.updateMultisampleRenderTarget(D), M.updateRenderTargetMipmap(D)), x.isScene === !0 && x.onAfterRender(b, x, I), ht.resetDefaultState(), S = -1, y = null, w.pop(), w.length > 0 ? (f = w[w.length - 1], ie === !0 && te.setGlobalState(b.clippingPlanes, f.state.camera)) : f = null, E.pop(), E.length > 0 ? p = E[E.length - 1] : p = null;
    };
    function Xr(x, I, B, z) {
      if (x.visible === !1) return;
      if (x.layers.test(I.layers)) {
        if (x.isGroup)
          B = x.renderOrder;
        else if (x.isLOD)
          x.autoUpdate === !0 && x.update(I);
        else if (x.isLight)
          f.pushLight(x), x.castShadow && f.pushShadow(x);
        else if (x.isSprite) {
          if (!x.frustumCulled || K.intersectsSprite(x)) {
            z && Ne.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Re);
            const ue = j.update(x), be = x.material;
            be.visible && p.push(x, ue, be, B, Ne.z, null);
          }
        } else if ((x.isMesh || x.isLine || x.isPoints) && (!x.frustumCulled || K.intersectsObject(x))) {
          const ue = j.update(x), be = x.material;
          if (z && (x.boundingSphere !== void 0 ? (x.boundingSphere === null && x.computeBoundingSphere(), Ne.copy(x.boundingSphere.center)) : (ue.boundingSphere === null && ue.computeBoundingSphere(), Ne.copy(ue.boundingSphere.center)), Ne.applyMatrix4(x.matrixWorld).applyMatrix4(Re)), Array.isArray(be)) {
            const Se = ue.groups;
            for (let Ue = 0, Fe = Se.length; Ue < Fe; Ue++) {
              const we = Se[Ue], Je = be[we.materialIndex];
              Je && Je.visible && p.push(x, ue, Je, B, Ne.z, we);
            }
          } else be.visible && p.push(x, ue, be, B, Ne.z, null);
        }
      }
      const se = x.children;
      for (let ue = 0, be = se.length; ue < be; ue++)
        Xr(se[ue], I, B, z);
    }
    function sl(x, I, B, z) {
      const U = x.opaque, se = x.transmissive, ue = x.transparent;
      f.setupLightsView(B), ie === !0 && te.setGlobalState(b.clippingPlanes, B), z && Ae.viewport(P.copy(z)), U.length > 0 && Vs(U, I, B), se.length > 0 && Vs(se, I, B), ue.length > 0 && Vs(ue, I, B), Ae.buffers.depth.setTest(!0), Ae.buffers.depth.setMask(!0), Ae.buffers.color.setMask(!0), Ae.setPolygonOffset(!1);
    }
    function rl(x, I, B, z) {
      if ((B.isScene === !0 ? B.overrideMaterial : null) !== null)
        return;
      f.state.transmissionRenderTarget[z.id] === void 0 && (f.state.transmissionRenderTarget[z.id] = new gi(1, 1, {
        generateMipmaps: !0,
        type: Ge.has("EXT_color_buffer_half_float") || Ge.has("EXT_color_buffer_float") ? zs : Cn,
        minFilter: fi,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Ze.workingColorSpace
      }));
      const se = f.state.transmissionRenderTarget[z.id], ue = z.viewport || P;
      se.setSize(ue.z, ue.w);
      const be = b.getRenderTarget();
      b.setRenderTarget(se), b.getClearColor(H), W = b.getClearAlpha(), W < 1 && b.setClearColor(16777215, 0.5), b.clear(), Xe && De.render(B);
      const Se = b.toneMapping;
      b.toneMapping = Wn;
      const Ue = z.viewport;
      if (z.viewport !== void 0 && (z.viewport = void 0), f.setupLightsView(z), ie === !0 && te.setGlobalState(b.clippingPlanes, z), Vs(x, B, z), M.updateMultisampleRenderTarget(se), M.updateRenderTargetMipmap(se), Ge.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Fe = !1;
        for (let we = 0, Je = I.length; we < Je; we++) {
          const dt = I[we], ft = dt.object, Bt = dt.geometry, tt = dt.material, Ee = dt.group;
          if (tt.side === bn && ft.layers.test(z.layers)) {
            const pn = tt.side;
            tt.side = Ft, tt.needsUpdate = !0, ol(ft, B, z, Bt, tt, Ee), tt.side = pn, tt.needsUpdate = !0, Fe = !0;
          }
        }
        Fe === !0 && (M.updateMultisampleRenderTarget(se), M.updateRenderTargetMipmap(se));
      }
      b.setRenderTarget(be), b.setClearColor(H, W), Ue !== void 0 && (z.viewport = Ue), b.toneMapping = Se;
    }
    function Vs(x, I, B) {
      const z = I.isScene === !0 ? I.overrideMaterial : null;
      for (let U = 0, se = x.length; U < se; U++) {
        const ue = x[U], be = ue.object, Se = ue.geometry, Ue = z === null ? ue.material : z, Fe = ue.group;
        be.layers.test(B.layers) && ol(be, I, B, Se, Ue, Fe);
      }
    }
    function ol(x, I, B, z, U, se) {
      x.onBeforeRender(b, I, B, z, U, se), x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, x.matrixWorld), x.normalMatrix.getNormalMatrix(x.modelViewMatrix), U.onBeforeRender(b, I, B, z, x, se), U.transparent === !0 && U.side === bn && U.forceSinglePass === !1 ? (U.side = Ft, U.needsUpdate = !0, b.renderBufferDirect(B, I, z, U, x, se), U.side = Xn, U.needsUpdate = !0, b.renderBufferDirect(B, I, z, U, x, se), U.side = bn) : b.renderBufferDirect(B, I, z, U, x, se), x.onAfterRender(b, I, B, z, U, se);
    }
    function Gs(x, I, B) {
      I.isScene !== !0 && (I = ut);
      const z = Y.get(x), U = f.state.lights, se = f.state.shadowsArray, ue = U.state.version, be = ve.getParameters(x, U.state, se, I, B), Se = ve.getProgramCacheKey(be);
      let Ue = z.programs;
      z.environment = x.isMeshStandardMaterial ? I.environment : null, z.fog = I.fog, z.envMap = (x.isMeshStandardMaterial ? k : v).get(x.envMap || z.environment), z.envMapRotation = z.environment !== null && x.envMap === null ? I.environmentRotation : x.envMapRotation, Ue === void 0 && (x.addEventListener("dispose", ke), Ue = /* @__PURE__ */ new Map(), z.programs = Ue);
      let Fe = Ue.get(Se);
      if (Fe !== void 0) {
        if (z.currentProgram === Fe && z.lightsStateVersion === ue)
          return ll(x, be), Fe;
      } else
        be.uniforms = ve.getUniforms(x), x.onBeforeCompile(be, b), Fe = ve.acquireProgram(be, Se), Ue.set(Se, Fe), z.uniforms = be.uniforms;
      const we = z.uniforms;
      return (!x.isShaderMaterial && !x.isRawShaderMaterial || x.clipping === !0) && (we.clippingPlanes = te.uniform), ll(x, be), z.needsLights = gd(x), z.lightsStateVersion = ue, z.needsLights && (we.ambientLightColor.value = U.state.ambient, we.lightProbe.value = U.state.probe, we.directionalLights.value = U.state.directional, we.directionalLightShadows.value = U.state.directionalShadow, we.spotLights.value = U.state.spot, we.spotLightShadows.value = U.state.spotShadow, we.rectAreaLights.value = U.state.rectArea, we.ltc_1.value = U.state.rectAreaLTC1, we.ltc_2.value = U.state.rectAreaLTC2, we.pointLights.value = U.state.point, we.pointLightShadows.value = U.state.pointShadow, we.hemisphereLights.value = U.state.hemi, we.directionalShadowMap.value = U.state.directionalShadowMap, we.directionalShadowMatrix.value = U.state.directionalShadowMatrix, we.spotShadowMap.value = U.state.spotShadowMap, we.spotLightMatrix.value = U.state.spotLightMatrix, we.spotLightMap.value = U.state.spotLightMap, we.pointShadowMap.value = U.state.pointShadowMap, we.pointShadowMatrix.value = U.state.pointShadowMatrix), z.currentProgram = Fe, z.uniformsList = null, Fe;
    }
    function al(x) {
      if (x.uniformsList === null) {
        const I = x.currentProgram.getUniforms();
        x.uniformsList = Ar.seqWithValue(I.seq, x.uniforms);
      }
      return x.uniformsList;
    }
    function ll(x, I) {
      const B = Y.get(x);
      B.outputColorSpace = I.outputColorSpace, B.batching = I.batching, B.batchingColor = I.batchingColor, B.instancing = I.instancing, B.instancingColor = I.instancingColor, B.instancingMorph = I.instancingMorph, B.skinning = I.skinning, B.morphTargets = I.morphTargets, B.morphNormals = I.morphNormals, B.morphColors = I.morphColors, B.morphTargetsCount = I.morphTargetsCount, B.numClippingPlanes = I.numClippingPlanes, B.numIntersection = I.numClipIntersection, B.vertexAlphas = I.vertexAlphas, B.vertexTangents = I.vertexTangents, B.toneMapping = I.toneMapping;
    }
    function md(x, I, B, z, U) {
      I.isScene !== !0 && (I = ut), M.resetTextureUnits();
      const se = I.fog, ue = z.isMeshStandardMaterial ? I.environment : null, be = D === null ? b.outputColorSpace : D.isXRRenderTarget === !0 ? D.texture.colorSpace : cs, Se = (z.isMeshStandardMaterial ? k : v).get(z.envMap || ue), Ue = z.vertexColors === !0 && !!B.attributes.color && B.attributes.color.itemSize === 4, Fe = !!B.attributes.tangent && (!!z.normalMap || z.anisotropy > 0), we = !!B.morphAttributes.position, Je = !!B.morphAttributes.normal, dt = !!B.morphAttributes.color;
      let ft = Wn;
      z.toneMapped && (D === null || D.isXRRenderTarget === !0) && (ft = b.toneMapping);
      const Bt = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, tt = Bt !== void 0 ? Bt.length : 0, Ee = Y.get(z), pn = f.state.lights;
      if (ie === !0 && (Me === !0 || x !== y)) {
        const Yt = x === y && z.id === S;
        te.setState(z, x, Yt);
      }
      let nt = !1;
      z.version === Ee.__version ? (Ee.needsLights && Ee.lightsStateVersion !== pn.state.version || Ee.outputColorSpace !== be || U.isBatchedMesh && Ee.batching === !1 || !U.isBatchedMesh && Ee.batching === !0 || U.isBatchedMesh && Ee.batchingColor === !0 && U.colorTexture === null || U.isBatchedMesh && Ee.batchingColor === !1 && U.colorTexture !== null || U.isInstancedMesh && Ee.instancing === !1 || !U.isInstancedMesh && Ee.instancing === !0 || U.isSkinnedMesh && Ee.skinning === !1 || !U.isSkinnedMesh && Ee.skinning === !0 || U.isInstancedMesh && Ee.instancingColor === !0 && U.instanceColor === null || U.isInstancedMesh && Ee.instancingColor === !1 && U.instanceColor !== null || U.isInstancedMesh && Ee.instancingMorph === !0 && U.morphTexture === null || U.isInstancedMesh && Ee.instancingMorph === !1 && U.morphTexture !== null || Ee.envMap !== Se || z.fog === !0 && Ee.fog !== se || Ee.numClippingPlanes !== void 0 && (Ee.numClippingPlanes !== te.numPlanes || Ee.numIntersection !== te.numIntersection) || Ee.vertexAlphas !== Ue || Ee.vertexTangents !== Fe || Ee.morphTargets !== we || Ee.morphNormals !== Je || Ee.morphColors !== dt || Ee.toneMapping !== ft || Ee.morphTargetsCount !== tt) && (nt = !0) : (nt = !0, Ee.__version = z.version);
      let Qt = Ee.currentProgram;
      nt === !0 && (Qt = Gs(z, I, U));
      let bi = !1, Vt = !1, _s = !1;
      const pt = Qt.getUniforms(), an = Ee.uniforms;
      if (Ae.useProgram(Qt.program) && (bi = !0, Vt = !0, _s = !0), z.id !== S && (S = z.id, Vt = !0), bi || y !== x) {
        Ae.buffers.depth.getReversed() ? (le.copy(x.projectionMatrix), Nf(le), kf(le), pt.setValue(N, "projectionMatrix", le)) : pt.setValue(N, "projectionMatrix", x.projectionMatrix), pt.setValue(N, "viewMatrix", x.matrixWorldInverse);
        const Dn = pt.map.cameraPosition;
        Dn !== void 0 && Dn.setValue(N, Pe.setFromMatrixPosition(x.matrixWorld)), $e.logarithmicDepthBuffer && pt.setValue(
          N,
          "logDepthBufFC",
          2 / (Math.log(x.far + 1) / Math.LN2)
        ), (z.isMeshPhongMaterial || z.isMeshToonMaterial || z.isMeshLambertMaterial || z.isMeshBasicMaterial || z.isMeshStandardMaterial || z.isShaderMaterial) && pt.setValue(N, "isOrthographic", x.isOrthographicCamera === !0), y !== x && (y = x, Vt = !0, _s = !0);
      }
      if (U.isSkinnedMesh) {
        pt.setOptional(N, U, "bindMatrix"), pt.setOptional(N, U, "bindMatrixInverse");
        const Yt = U.skeleton;
        Yt && (Yt.boneTexture === null && Yt.computeBoneTexture(), pt.setValue(N, "boneTexture", Yt.boneTexture, M));
      }
      U.isBatchedMesh && (pt.setOptional(N, U, "batchingTexture"), pt.setValue(N, "batchingTexture", U._matricesTexture, M), pt.setOptional(N, U, "batchingIdTexture"), pt.setValue(N, "batchingIdTexture", U._indirectTexture, M), pt.setOptional(N, U, "batchingColorTexture"), U._colorsTexture !== null && pt.setValue(N, "batchingColorTexture", U._colorsTexture, M));
      const gs = B.morphAttributes;
      if ((gs.position !== void 0 || gs.normal !== void 0 || gs.color !== void 0) && Le.update(U, B, Qt), (Vt || Ee.receiveShadow !== U.receiveShadow) && (Ee.receiveShadow = U.receiveShadow, pt.setValue(N, "receiveShadow", U.receiveShadow)), z.isMeshGouraudMaterial && z.envMap !== null && (an.envMap.value = Se, an.flipEnvMap.value = Se.isCubeTexture && Se.isRenderTargetTexture === !1 ? -1 : 1), z.isMeshStandardMaterial && z.envMap === null && I.environment !== null && (an.envMapIntensity.value = I.environmentIntensity), Vt && (pt.setValue(N, "toneMappingExposure", b.toneMappingExposure), Ee.needsLights && _d(an, _s), se && z.fog === !0 && oe.refreshFogUniforms(an, se), oe.refreshMaterialUniforms(an, z, V, ee, f.state.transmissionRenderTarget[x.id]), Ar.upload(N, al(Ee), an, M)), z.isShaderMaterial && z.uniformsNeedUpdate === !0 && (Ar.upload(N, al(Ee), an, M), z.uniformsNeedUpdate = !1), z.isSpriteMaterial && pt.setValue(N, "center", U.center), pt.setValue(N, "modelViewMatrix", U.modelViewMatrix), pt.setValue(N, "normalMatrix", U.normalMatrix), pt.setValue(N, "modelMatrix", U.matrixWorld), z.isShaderMaterial || z.isRawShaderMaterial) {
        const Yt = z.uniformsGroups;
        for (let Dn = 0, Ln = Yt.length; Dn < Ln; Dn++) {
          const cl = Yt[Dn];
          L.update(cl, Qt), L.bind(cl, Qt);
        }
      }
      return Qt;
    }
    function _d(x, I) {
      x.ambientLightColor.needsUpdate = I, x.lightProbe.needsUpdate = I, x.directionalLights.needsUpdate = I, x.directionalLightShadows.needsUpdate = I, x.pointLights.needsUpdate = I, x.pointLightShadows.needsUpdate = I, x.spotLights.needsUpdate = I, x.spotLightShadows.needsUpdate = I, x.rectAreaLights.needsUpdate = I, x.hemisphereLights.needsUpdate = I;
    }
    function gd(x) {
      return x.isMeshLambertMaterial || x.isMeshToonMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial || x.isShadowMaterial || x.isShaderMaterial && x.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return T;
    }, this.getActiveMipmapLevel = function() {
      return A;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(x, I, B) {
      Y.get(x.texture).__webglTexture = I, Y.get(x.depthTexture).__webglTexture = B;
      const z = Y.get(x);
      z.__hasExternalTextures = !0, z.__autoAllocateDepthBuffer = B === void 0, z.__autoAllocateDepthBuffer || Ge.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), z.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(x, I) {
      const B = Y.get(x);
      B.__webglFramebuffer = I, B.__useDefaultFramebuffer = I === void 0;
    }, this.setRenderTarget = function(x, I = 0, B = 0) {
      D = x, T = I, A = B;
      let z = !0, U = null, se = !1, ue = !1;
      if (x) {
        const Se = Y.get(x);
        if (Se.__useDefaultFramebuffer !== void 0)
          Ae.bindFramebuffer(N.FRAMEBUFFER, null), z = !1;
        else if (Se.__webglFramebuffer === void 0)
          M.setupRenderTarget(x);
        else if (Se.__hasExternalTextures)
          M.rebindTextures(x, Y.get(x.texture).__webglTexture, Y.get(x.depthTexture).__webglTexture);
        else if (x.depthBuffer) {
          const we = x.depthTexture;
          if (Se.__boundDepthTexture !== we) {
            if (we !== null && Y.has(we) && (x.width !== we.image.width || x.height !== we.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            M.setupDepthRenderbuffer(x);
          }
        }
        const Ue = x.texture;
        (Ue.isData3DTexture || Ue.isDataArrayTexture || Ue.isCompressedArrayTexture) && (ue = !0);
        const Fe = Y.get(x).__webglFramebuffer;
        x.isWebGLCubeRenderTarget ? (Array.isArray(Fe[I]) ? U = Fe[I][B] : U = Fe[I], se = !0) : x.samples > 0 && M.useMultisampledRTT(x) === !1 ? U = Y.get(x).__webglMultisampledFramebuffer : Array.isArray(Fe) ? U = Fe[B] : U = Fe, P.copy(x.viewport), G.copy(x.scissor), F = x.scissorTest;
      } else
        P.copy(_e).multiplyScalar(V).floor(), G.copy(Be).multiplyScalar(V).floor(), F = et;
      if (Ae.bindFramebuffer(N.FRAMEBUFFER, U) && z && Ae.drawBuffers(x, U), Ae.viewport(P), Ae.scissor(G), Ae.setScissorTest(F), se) {
        const Se = Y.get(x.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + I, Se.__webglTexture, B);
      } else if (ue) {
        const Se = Y.get(x.texture), Ue = I || 0;
        N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, Se.__webglTexture, B || 0, Ue);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(x, I, B, z, U, se, ue) {
      if (!(x && x.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let be = Y.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && ue !== void 0 && (be = be[ue]), be) {
        Ae.bindFramebuffer(N.FRAMEBUFFER, be);
        try {
          const Se = x.texture, Ue = Se.format, Fe = Se.type;
          if (!$e.textureFormatReadable(Ue)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!$e.textureTypeReadable(Fe)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          I >= 0 && I <= x.width - z && B >= 0 && B <= x.height - U && N.readPixels(I, B, z, U, ze.convert(Ue), ze.convert(Fe), se);
        } finally {
          const Se = D !== null ? Y.get(D).__webglFramebuffer : null;
          Ae.bindFramebuffer(N.FRAMEBUFFER, Se);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(x, I, B, z, U, se, ue) {
      if (!(x && x.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let be = Y.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && ue !== void 0 && (be = be[ue]), be) {
        const Se = x.texture, Ue = Se.format, Fe = Se.type;
        if (!$e.textureFormatReadable(Ue))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!$e.textureTypeReadable(Fe))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (I >= 0 && I <= x.width - z && B >= 0 && B <= x.height - U) {
          Ae.bindFramebuffer(N.FRAMEBUFFER, be);
          const we = N.createBuffer();
          N.bindBuffer(N.PIXEL_PACK_BUFFER, we), N.bufferData(N.PIXEL_PACK_BUFFER, se.byteLength, N.STREAM_READ), N.readPixels(I, B, z, U, ze.convert(Ue), ze.convert(Fe), 0);
          const Je = D !== null ? Y.get(D).__webglFramebuffer : null;
          Ae.bindFramebuffer(N.FRAMEBUFFER, Je);
          const dt = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return N.flush(), await Uf(N, dt, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, we), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, se), N.deleteBuffer(we), N.deleteSync(dt), se;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(x, I = null, B = 0) {
      x.isTexture !== !0 && (Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."), I = arguments[0] || null, x = arguments[1]);
      const z = Math.pow(2, -B), U = Math.floor(x.image.width * z), se = Math.floor(x.image.height * z), ue = I !== null ? I.x : 0, be = I !== null ? I.y : 0;
      M.setTexture2D(x, 0), N.copyTexSubImage2D(N.TEXTURE_2D, B, 0, 0, ue, be, U, se), Ae.unbindTexture();
    }, this.copyTextureToTexture = function(x, I, B = null, z = null, U = 0) {
      x.isTexture !== !0 && (Cs("WebGLRenderer: copyTextureToTexture function signature has changed."), z = arguments[0] || null, x = arguments[1], I = arguments[2], U = arguments[3] || 0, B = null);
      let se, ue, be, Se, Ue, Fe, we, Je, dt;
      const ft = x.isCompressedTexture ? x.mipmaps[U] : x.image;
      B !== null ? (se = B.max.x - B.min.x, ue = B.max.y - B.min.y, be = B.isBox3 ? B.max.z - B.min.z : 1, Se = B.min.x, Ue = B.min.y, Fe = B.isBox3 ? B.min.z : 0) : (se = ft.width, ue = ft.height, be = ft.depth || 1, Se = 0, Ue = 0, Fe = 0), z !== null ? (we = z.x, Je = z.y, dt = z.z) : (we = 0, Je = 0, dt = 0);
      const Bt = ze.convert(I.format), tt = ze.convert(I.type);
      let Ee;
      I.isData3DTexture ? (M.setTexture3D(I, 0), Ee = N.TEXTURE_3D) : I.isDataArrayTexture || I.isCompressedArrayTexture ? (M.setTexture2DArray(I, 0), Ee = N.TEXTURE_2D_ARRAY) : (M.setTexture2D(I, 0), Ee = N.TEXTURE_2D), N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, I.flipY), N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, I.premultiplyAlpha), N.pixelStorei(N.UNPACK_ALIGNMENT, I.unpackAlignment);
      const pn = N.getParameter(N.UNPACK_ROW_LENGTH), nt = N.getParameter(N.UNPACK_IMAGE_HEIGHT), Qt = N.getParameter(N.UNPACK_SKIP_PIXELS), bi = N.getParameter(N.UNPACK_SKIP_ROWS), Vt = N.getParameter(N.UNPACK_SKIP_IMAGES);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, ft.width), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, ft.height), N.pixelStorei(N.UNPACK_SKIP_PIXELS, Se), N.pixelStorei(N.UNPACK_SKIP_ROWS, Ue), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Fe);
      const _s = x.isDataArrayTexture || x.isData3DTexture, pt = I.isDataArrayTexture || I.isData3DTexture;
      if (x.isRenderTargetTexture || x.isDepthTexture) {
        const an = Y.get(x), gs = Y.get(I), Yt = Y.get(an.__renderTarget), Dn = Y.get(gs.__renderTarget);
        Ae.bindFramebuffer(N.READ_FRAMEBUFFER, Yt.__webglFramebuffer), Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER, Dn.__webglFramebuffer);
        for (let Ln = 0; Ln < be; Ln++)
          _s && N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Y.get(x).__webglTexture, U, Fe + Ln), x.isDepthTexture ? (pt && N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Y.get(I).__webglTexture, U, dt + Ln), N.blitFramebuffer(Se, Ue, se, ue, we, Je, se, ue, N.DEPTH_BUFFER_BIT, N.NEAREST)) : pt ? N.copyTexSubImage3D(Ee, U, we, Je, dt + Ln, Se, Ue, se, ue) : N.copyTexSubImage2D(Ee, U, we, Je, dt + Ln, Se, Ue, se, ue);
        Ae.bindFramebuffer(N.READ_FRAMEBUFFER, null), Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else
        pt ? x.isDataTexture || x.isData3DTexture ? N.texSubImage3D(Ee, U, we, Je, dt, se, ue, be, Bt, tt, ft.data) : I.isCompressedArrayTexture ? N.compressedTexSubImage3D(Ee, U, we, Je, dt, se, ue, be, Bt, ft.data) : N.texSubImage3D(Ee, U, we, Je, dt, se, ue, be, Bt, tt, ft) : x.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D, U, we, Je, se, ue, Bt, tt, ft.data) : x.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, U, we, Je, ft.width, ft.height, Bt, ft.data) : N.texSubImage2D(N.TEXTURE_2D, U, we, Je, se, ue, Bt, tt, ft);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, pn), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, nt), N.pixelStorei(N.UNPACK_SKIP_PIXELS, Qt), N.pixelStorei(N.UNPACK_SKIP_ROWS, bi), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Vt), U === 0 && I.generateMipmaps && N.generateMipmap(Ee), Ae.unbindTexture();
    }, this.copyTextureToTexture3D = function(x, I, B = null, z = null, U = 0) {
      return x.isTexture !== !0 && (Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."), B = arguments[0] || null, z = arguments[1] || null, x = arguments[2], I = arguments[3], U = arguments[4] || 0), Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(x, I, B, z, U);
    }, this.initRenderTarget = function(x) {
      Y.get(x).__webglFramebuffer === void 0 && M.setupRenderTarget(x);
    }, this.initTexture = function(x) {
      x.isCubeTexture ? M.setTextureCube(x, 0) : x.isData3DTexture ? M.setTexture3D(x, 0) : x.isDataArrayTexture || x.isCompressedArrayTexture ? M.setTexture2DArray(x, 0) : M.setTexture2D(x, 0), Ae.unbindTexture();
    }, this.resetState = function() {
      T = 0, A = 0, D = null, Ae.reset(), ht.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return wn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorspace = Ze._getDrawingBufferColorSpace(e), t.unpackColorSpace = Ze._getUnpackColorSpace();
  }
}
class qh extends Et {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new un(), this.environmentIntensity = 1, this.environmentRotation = new un(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
class X0 extends Tt {
  constructor(e = null, t = 1, n = 1, s, r, o, a, l, c = Xt, h = Xt, d, u) {
    super(null, o, a, l, c, h, s, r, d, u), this.isDataTexture = !0, this.image = { data: e, width: t, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Pc extends rn {
  constructor(e, t, n, s = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
  }
}
const Oi = /* @__PURE__ */ new it(), Dc = /* @__PURE__ */ new it(), dr = [], Lc = /* @__PURE__ */ new Rn(), Y0 = /* @__PURE__ */ new it(), Ss = /* @__PURE__ */ new Ke(), ws = /* @__PURE__ */ new Mi();
class ai extends Ke {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = !0, this.instanceMatrix = new Pc(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, Y0);
  }
  computeBoundingBox() {
    const e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Rn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++)
      this.getMatrixAt(n, Oi), Lc.copy(e.boundingBox).applyMatrix4(Oi), this.boundingBox.union(Lc);
  }
  computeBoundingSphere() {
    const e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Mi()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++)
      this.getMatrixAt(n, Oi), ws.copy(e.boundingSphere).applyMatrix4(Oi), this.boundingSphere.union(ws);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  getColorAt(e, t) {
    t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    const n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, o = e * r + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = s[o + a];
  }
  raycast(e, t) {
    const n = this.matrixWorld, s = this.count;
    if (Ss.geometry = this.geometry, Ss.material = this.material, Ss.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ws.copy(this.boundingSphere), ws.applyMatrix4(n), e.ray.intersectsSphere(ws) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, Oi), Dc.multiplyMatrices(n, Oi), Ss.matrixWorld = Dc, Ss.raycast(e, dr);
        for (let o = 0, a = dr.length; o < a; o++) {
          const l = dr[o];
          l.instanceId = r, l.object = this, t.push(l);
        }
        dr.length = 0;
      }
  }
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new Pc(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3);
  }
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, t) {
    const n = t.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new X0(new Float32Array(s * this.count), s, this.count, Wa, dn));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++)
      o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = s * e;
    r[l] = a, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class Ta extends ds {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(e) {
    super(), this.isLineBasicMaterial = !0, this.color = new We(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const Ir = /* @__PURE__ */ new R(), Ur = /* @__PURE__ */ new R(), Ic = /* @__PURE__ */ new it(), Es = /* @__PURE__ */ new zr(), ur = /* @__PURE__ */ new Mi(), Ao = /* @__PURE__ */ new R(), Uc = /* @__PURE__ */ new R();
class q0 extends Et {
  constructor(e = new on(), t = new Ta()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [0];
      for (let s = 1, r = t.count; s < r; s++)
        Ir.fromBufferAttribute(t, s - 1), Ur.fromBufferAttribute(t, s), n[s] = n[s - 1], n[s] += Ir.distanceTo(Ur);
      e.setAttribute("lineDistance", new Lt(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    const n = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), ur.copy(n.boundingSphere), ur.applyMatrix4(s), ur.radius += r, e.ray.intersectsSphere(ur) === !1) return;
    Ic.copy(s).invert(), Es.copy(e.ray).applyMatrix4(Ic);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, u = n.attributes.position;
    if (h !== null) {
      const m = Math.max(0, o.start), _ = Math.min(h.count, o.start + o.count);
      for (let g = m, p = _ - 1; g < p; g += c) {
        const f = h.getX(g), E = h.getX(g + 1), w = fr(this, e, Es, l, f, E);
        w && t.push(w);
      }
      if (this.isLineLoop) {
        const g = h.getX(_ - 1), p = h.getX(m), f = fr(this, e, Es, l, g, p);
        f && t.push(f);
      }
    } else {
      const m = Math.max(0, o.start), _ = Math.min(u.count, o.start + o.count);
      for (let g = m, p = _ - 1; g < p; g += c) {
        const f = fr(this, e, Es, l, g, g + 1);
        f && t.push(f);
      }
      if (this.isLineLoop) {
        const g = fr(this, e, Es, l, _ - 1, m);
        g && t.push(g);
      }
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function fr(i, e, t, n, s, r) {
  const o = i.geometry.attributes.position;
  if (Ir.fromBufferAttribute(o, s), Ur.fromBufferAttribute(o, r), t.distanceSqToSegment(Ir, Ur, Ao, Uc) > n) return;
  Ao.applyMatrix4(i.matrixWorld);
  const l = e.ray.origin.distanceTo(Ao);
  if (!(l < e.near || l > e.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Uc.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const Nc = /* @__PURE__ */ new R(), kc = /* @__PURE__ */ new R();
class Fc extends q0 {
  constructor(e, t) {
    super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [];
      for (let s = 0, r = t.count; s < r; s += 2)
        Nc.fromBufferAttribute(t, s), kc.fromBufferAttribute(t, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + Nc.distanceTo(kc);
      e.setAttribute("lineDistance", new Lt(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class fs extends Tt {
  constructor(e, t, n, s, r, o, a, l, c) {
    super(e, t, n, s, r, o, a, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Qa extends on {
  constructor(e = 1, t = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: e,
      segments: t,
      thetaStart: n,
      thetaLength: s
    }, t = Math.max(3, t);
    const r = [], o = [], a = [], l = [], c = new R(), h = new Ie();
    o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5);
    for (let d = 0, u = 3; d <= t; d++, u += 3) {
      const m = n + d / t * s;
      c.x = e * Math.cos(m), c.y = e * Math.sin(m), o.push(c.x, c.y, c.z), a.push(0, 0, 1), h.x = (o[u] / e + 1) / 2, h.y = (o[u + 1] / e + 1) / 2, l.push(h.x, h.y);
    }
    for (let d = 1; d <= t; d++)
      r.push(d, d + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Lt(o, 3)), this.setAttribute("normal", new Lt(a, 3)), this.setAttribute("uv", new Lt(l, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Qa(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}
class Vr extends on {
  constructor(e = 1, t = 1, n = 1, s = 32, r = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: t,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], d = [], u = [], m = [];
    let _ = 0;
    const g = [], p = n / 2;
    let f = 0;
    E(), o === !1 && (e > 0 && w(!0), t > 0 && w(!1)), this.setIndex(h), this.setAttribute("position", new Lt(d, 3)), this.setAttribute("normal", new Lt(u, 3)), this.setAttribute("uv", new Lt(m, 2));
    function E() {
      const b = new R(), C = new R();
      let T = 0;
      const A = (t - e) / n;
      for (let D = 0; D <= r; D++) {
        const S = [], y = D / r, P = y * (t - e) + e;
        for (let G = 0; G <= s; G++) {
          const F = G / s, H = F * l + a, W = Math.sin(H), O = Math.cos(H);
          C.x = P * W, C.y = -y * n + p, C.z = P * O, d.push(C.x, C.y, C.z), b.set(W, A, O).normalize(), u.push(b.x, b.y, b.z), m.push(F, 1 - y), S.push(_++);
        }
        g.push(S);
      }
      for (let D = 0; D < s; D++)
        for (let S = 0; S < r; S++) {
          const y = g[S][D], P = g[S + 1][D], G = g[S + 1][D + 1], F = g[S][D + 1];
          (e > 0 || S !== 0) && (h.push(y, P, F), T += 3), (t > 0 || S !== r - 1) && (h.push(P, G, F), T += 3);
        }
      c.addGroup(f, T, 0), f += T;
    }
    function w(b) {
      const C = _, T = new Ie(), A = new R();
      let D = 0;
      const S = b === !0 ? e : t, y = b === !0 ? 1 : -1;
      for (let G = 1; G <= s; G++)
        d.push(0, p * y, 0), u.push(0, y, 0), m.push(0.5, 0.5), _++;
      const P = _;
      for (let G = 0; G <= s; G++) {
        const H = G / s * l + a, W = Math.cos(H), O = Math.sin(H);
        A.x = S * O, A.y = p * y, A.z = S * W, d.push(A.x, A.y, A.z), u.push(0, y, 0), T.x = W * 0.5 + 0.5, T.y = O * 0.5 * y + 0.5, m.push(T.x, T.y), _++;
      }
      for (let G = 0; G < s; G++) {
        const F = C + G, H = P + G;
        b === !0 ? h.push(H, H + 1, F) : h.push(H + 1, H, F), D += 3;
      }
      c.addGroup(f, D, b === !0 ? 1 : 2), f += D;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Vr(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
const pr = /* @__PURE__ */ new R(), mr = /* @__PURE__ */ new R(), Co = /* @__PURE__ */ new R(), _r = /* @__PURE__ */ new Zt();
class Oc extends on {
  constructor(e = null, t = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = {
      geometry: e,
      thresholdAngle: t
    }, e !== null) {
      const s = Math.pow(10, 4), r = Math.cos(Ji * t), o = e.getIndex(), a = e.getAttribute("position"), l = o ? o.count : a.count, c = [0, 0, 0], h = ["a", "b", "c"], d = new Array(3), u = {}, m = [];
      for (let _ = 0; _ < l; _ += 3) {
        o ? (c[0] = o.getX(_), c[1] = o.getX(_ + 1), c[2] = o.getX(_ + 2)) : (c[0] = _, c[1] = _ + 1, c[2] = _ + 2);
        const { a: g, b: p, c: f } = _r;
        if (g.fromBufferAttribute(a, c[0]), p.fromBufferAttribute(a, c[1]), f.fromBufferAttribute(a, c[2]), _r.getNormal(Co), d[0] = `${Math.round(g.x * s)},${Math.round(g.y * s)},${Math.round(g.z * s)}`, d[1] = `${Math.round(p.x * s)},${Math.round(p.y * s)},${Math.round(p.z * s)}`, d[2] = `${Math.round(f.x * s)},${Math.round(f.y * s)},${Math.round(f.z * s)}`, !(d[0] === d[1] || d[1] === d[2] || d[2] === d[0]))
          for (let E = 0; E < 3; E++) {
            const w = (E + 1) % 3, b = d[E], C = d[w], T = _r[h[E]], A = _r[h[w]], D = `${b}_${C}`, S = `${C}_${b}`;
            S in u && u[S] ? (Co.dot(u[S].normal) <= r && (m.push(T.x, T.y, T.z), m.push(A.x, A.y, A.z)), u[S] = null) : D in u || (u[D] = {
              index0: c[E],
              index1: c[w],
              normal: Co.clone()
            });
          }
      }
      for (const _ in u)
        if (u[_]) {
          const { index0: g, index1: p } = u[_];
          pr.fromBufferAttribute(a, g), mr.fromBufferAttribute(a, p), m.push(pr.x, pr.y, pr.z), m.push(mr.x, mr.y, mr.z);
        }
      this.setAttribute("position", new Lt(m, 3));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
}
class vt extends ds {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(e) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new We(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new We(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Ph, this.normalScale = new Ie(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new un(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class el extends Et {
  constructor(e, t = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new We(e), this.intensity = t;
  }
  dispose() {
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
  }
}
class j0 extends el {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Et.DEFAULT_UP), this.updateMatrix(), this.groundColor = new We(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}
const Ro = /* @__PURE__ */ new it(), Bc = /* @__PURE__ */ new R(), zc = /* @__PURE__ */ new R();
class jh {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Ie(512, 512), this.map = null, this.mapPass = null, this.matrix = new it(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Za(), this._frameExtents = new Ie(1, 1), this._viewportCount = 1, this._viewports = [
      new lt(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera, n = this.matrix;
    Bc.setFromMatrixPosition(e.matrixWorld), t.position.copy(Bc), zc.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(zc), t.updateMatrixWorld(), Ro.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ro), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Ro);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.mapSize.copy(e.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
  }
}
const Hc = /* @__PURE__ */ new it(), Ts = /* @__PURE__ */ new R(), Po = /* @__PURE__ */ new R();
class K0 extends jh {
  constructor() {
    super(new Wt(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new Ie(4, 2), this._viewportCount = 6, this._viewports = [
      // These viewports map a cube-map onto a 2D texture with the
      // following orientation:
      //
      //  xzXZ
      //   y Y
      //
      // X - Positive x direction
      // x - Negative x direction
      // Y - Positive y direction
      // y - Negative y direction
      // Z - Positive z direction
      // z - Negative z direction
      // positive X
      new lt(2, 1, 1, 1),
      // negative X
      new lt(0, 1, 1, 1),
      // positive Z
      new lt(3, 1, 1, 1),
      // negative Z
      new lt(1, 1, 1, 1),
      // positive Y
      new lt(3, 0, 1, 1),
      // negative Y
      new lt(1, 0, 1, 1)
    ], this._cubeDirections = [
      new R(1, 0, 0),
      new R(-1, 0, 0),
      new R(0, 0, 1),
      new R(0, 0, -1),
      new R(0, 1, 0),
      new R(0, -1, 0)
    ], this._cubeUps = [
      new R(0, 1, 0),
      new R(0, 1, 0),
      new R(0, 1, 0),
      new R(0, 1, 0),
      new R(0, 0, 1),
      new R(0, 0, -1)
    ];
  }
  updateMatrices(e, t = 0) {
    const n = this.camera, s = this.matrix, r = e.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Ts.setFromMatrixPosition(e.matrixWorld), n.position.copy(Ts), Po.copy(n.position), Po.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Po), n.updateMatrixWorld(), s.makeTranslation(-Ts.x, -Ts.y, -Ts.z), Hc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Hc);
  }
}
class Z0 extends el {
  constructor(e, t, n = 0, s = 2) {
    super(e, t), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new K0();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
}
class J0 extends jh {
  constructor() {
    super(new Vh(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Vc extends el {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Et.DEFAULT_UP), this.updateMatrix(), this.target = new Et(), this.shadow = new J0();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
}
const Gc = /* @__PURE__ */ new it();
class Q0 {
  constructor(e, t, n = 0, s = 1 / 0) {
    this.ray = new zr(e, t), this.near = n, this.far = s, this.camera = null, this.layers = new Ka(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(e, t) {
    this.ray.set(e, t);
  }
  setFromCamera(e, t) {
    t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, (t.near + t.far) / (t.near - t.far)).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : console.error("THREE.Raycaster: Unsupported camera type: " + t.type);
  }
  setFromXRController(e) {
    return Gc.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Gc), this;
  }
  intersectObject(e, t = !0, n = []) {
    return Aa(e, this, n, t), n.sort($c), n;
  }
  intersectObjects(e, t = !0, n = []) {
    for (let s = 0, r = e.length; s < r; s++)
      Aa(e[s], this, n, t);
    return n.sort($c), n;
  }
}
function $c(i, e) {
  return i.distance - e.distance;
}
function Aa(i, e, t, n) {
  let s = !0;
  if (i.layers.test(e.layers) && i.raycast(e, t) === !1 && (s = !1), s === !0 && n === !0) {
    const r = i.children;
    for (let o = 0, a = r.length; o < a; o++)
      Aa(r[o], e, t, !0);
  }
}
class Ca {
  constructor(e = 1, t = 0, n = 0) {
    return this.radius = e, this.phi = t, this.theta = n, this;
  }
  set(e, t, n) {
    return this.radius = e, this.phi = t, this.theta = n, this;
  }
  copy(e) {
    return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
  }
  // restrict phi to be between EPS and PI-EPS
  makeSafe() {
    return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
  }
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  setFromCartesianCoords(e, t, n) {
    return this.radius = Math.sqrt(e * e + t * t + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, n), this.phi = Math.acos(Dt(t / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ev extends yi {
  constructor(e, t = null) {
    super(), this.object = e, this.domElement = t, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect() {
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: Ha
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Ha);
const Wc = { type: "change" }, tl = { type: "start" }, Kh = { type: "end" }, gr = new zr(), Xc = new zn(), tv = Math.cos(70 * Qi.DEG2RAD), Mt = new R(), zt = 2 * Math.PI, at = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Do = 1e-6;
class nv extends ev {
  constructor(e, t = null) {
    super(e, t), this.state = at.NONE, this.enabled = !0, this.target = new R(), this.cursor = new R(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: ji.ROTATE, MIDDLE: ji.DOLLY, RIGHT: ji.PAN }, this.touches = { ONE: $i.ROTATE, TWO: $i.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new R(), this._lastQuaternion = new vi(), this._lastTargetPosition = new R(), this._quat = new vi().setFromUnitVectors(e.up, new R(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Ca(), this._sphericalDelta = new Ca(), this._scale = 1, this._panOffset = new R(), this._rotateStart = new Ie(), this._rotateEnd = new Ie(), this._rotateDelta = new Ie(), this._panStart = new Ie(), this._panEnd = new Ie(), this._panDelta = new Ie(), this._dollyStart = new Ie(), this._dollyEnd = new Ie(), this._dollyDelta = new Ie(), this._dollyDirection = new R(), this._mouse = new Ie(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = sv.bind(this), this._onPointerDown = iv.bind(this), this._onPointerUp = rv.bind(this), this._onContextMenu = uv.bind(this), this._onMouseWheel = lv.bind(this), this._onKeyDown = cv.bind(this), this._onTouchStart = hv.bind(this), this._onTouchMove = dv.bind(this), this._onMouseDown = ov.bind(this), this._onMouseMove = av.bind(this), this._interceptControlDown = fv.bind(this), this._interceptControlUp = pv.bind(this), this.domElement !== null && this.connect(), this.update();
  }
  connect() {
    this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(e) {
    e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(Wc), this.update(), this.state = at.NONE;
  }
  update(e = null) {
    const t = this.object.position;
    Mt.copy(t).sub(this.target), Mt.applyQuaternion(this._quat), this._spherical.setFromVector3(Mt), this.autoRotate && this.state === at.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, s = this.maxAzimuthAngle;
    isFinite(n) && isFinite(s) && (n < -Math.PI ? n += zt : n > Math.PI && (n -= zt), s < -Math.PI ? s += zt : s > Math.PI && (s -= zt), n <= s ? this._spherical.theta = Math.max(n, Math.min(s, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + s) / 2 ? Math.max(n, this._spherical.theta) : Math.min(s, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = o != this._spherical.radius;
    }
    if (Mt.setFromSpherical(this._spherical), Mt.applyQuaternion(this._quatInverse), t.copy(this.target).add(Mt), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = Mt.length();
        o = this._clampDistance(a * this._scale);
        const l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), r = !!l;
      } else if (this.object.isOrthographicCamera) {
        const a = new R(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = l !== this.object.zoom;
        const c = new R(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(a), this.object.updateMatrixWorld(), o = Mt.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (gr.origin.copy(this.object.position), gr.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(gr.direction)) < tv ? this.object.lookAt(this.target) : (Xc.setFromNormalAndCoplanarPoint(this.object.up, this.target), gr.intersectPlane(Xc, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), r = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, r || this._lastPosition.distanceToSquared(this.object.position) > Do || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Do || this._lastTargetPosition.distanceToSquared(this.target) > Do ? (this.dispatchEvent(Wc), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(e) {
    return e !== null ? zt / 60 * this.autoRotateSpeed * e : zt / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    Mt.setFromMatrixColumn(t, 0), Mt.multiplyScalar(-e), this._panOffset.add(Mt);
  }
  _panUp(e, t) {
    this.screenSpacePanning === !0 ? Mt.setFromMatrixColumn(t, 1) : (Mt.setFromMatrixColumn(t, 0), Mt.crossVectors(this.object.up, Mt)), Mt.multiplyScalar(e), this._panOffset.add(Mt);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(e, t) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const s = this.object.position;
      Mt.copy(s).sub(this.target);
      let r = Mt.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * r / n.clientHeight, this.object.matrix), this._panUp(2 * t * r / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const n = this.domElement.getBoundingClientRect(), s = e - n.left, r = t - n.top, o = n.width, a = n.height;
    this._mouse.x = s / o * 2 - 1, this._mouse.y = -(r / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(zt * this._rotateDelta.x / t.clientHeight), this._rotateUp(zt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(e) {
    this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(e) {
    this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(e) {
    this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
  }
  _handleKeyDown(e) {
    let t = !1;
    switch (e.code) {
      case this.keys.UP:
        e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateUp(zt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, this.keyPanSpeed), t = !0;
        break;
      case this.keys.BOTTOM:
        e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateUp(-zt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, -this.keyPanSpeed), t = !0;
        break;
      case this.keys.LEFT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateLeft(zt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(this.keyPanSpeed, 0), t = !0;
        break;
      case this.keys.RIGHT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateLeft(-zt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(-this.keyPanSpeed, 0), t = !0;
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1)
      this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(n, s);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1)
      this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._panStart.set(n, s);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, s = e.pageY - t.y, r = Math.sqrt(n * n + s * s);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
  }
  _handleTouchStartDollyRotate(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const n = this._getSecondPointerPosition(e), s = 0.5 * (e.pageX + n.x), r = 0.5 * (e.pageY + n.y);
      this._rotateEnd.set(s, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(zt * this._rotateDelta.x / t.clientHeight), this._rotateUp(zt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1)
      this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._panEnd.set(n, s);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, s = e.pageY - t.y, r = Math.sqrt(n * n + s * s);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (e.pageX + t.x) * 0.5, a = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
  }
  _handleTouchMoveDollyRotate(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
  }
  // pointers
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) return !0;
    return !1;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    t === void 0 && (t = new Ie(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  //
  _customWheelEvent(e) {
    const t = e.deltaMode, n = {
      clientX: e.clientX,
      clientY: e.clientY,
      deltaY: e.deltaY
    };
    switch (t) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function iv(i) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i)));
}
function sv(i) {
  this.enabled !== !1 && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function rv(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Kh), this.state = at.NONE;
      break;
    case 1:
      const e = this._pointers[0], t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function ov(i) {
  let e;
  switch (i.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case ji.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(i), this.state = at.DOLLY;
      break;
    case ji.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = at.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = at.ROTATE;
      }
      break;
    case ji.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = at.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = at.PAN;
      }
      break;
    default:
      this.state = at.NONE;
  }
  this.state !== at.NONE && this.dispatchEvent(tl);
}
function av(i) {
  switch (this.state) {
    case at.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(i);
      break;
    case at.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(i);
      break;
    case at.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function lv(i) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== at.NONE || (i.preventDefault(), this.dispatchEvent(tl), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(Kh));
}
function cv(i) {
  this.enabled === !1 || this.enablePan === !1 || this._handleKeyDown(i);
}
function hv(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case $i.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(i), this.state = at.TOUCH_ROTATE;
          break;
        case $i.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(i), this.state = at.TOUCH_PAN;
          break;
        default:
          this.state = at.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case $i.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(i), this.state = at.TOUCH_DOLLY_PAN;
          break;
        case $i.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(i), this.state = at.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = at.NONE;
      }
      break;
    default:
      this.state = at.NONE;
  }
  this.state !== at.NONE && this.dispatchEvent(tl);
}
function dv(i) {
  switch (this._trackPointer(i), this.state) {
    case at.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case at.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case at.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case at.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = at.NONE;
  }
}
function uv(i) {
  this.enabled !== !1 && i.preventDefault();
}
function fv(i) {
  i.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function pv(i) {
  i.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
class mv extends qh {
  constructor() {
    super();
    const e = new yt();
    e.deleteAttribute("uv");
    const t = new vt({ side: Ft }), n = new vt(), s = new Z0(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    const r = new Ke(e, t);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    const o = new Ke(e, n);
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), this.add(o);
    const a = new Ke(e, n);
    a.position.set(-5.607, -0.754, -0.758), a.rotation.set(0, 0.994, 0), a.scale.set(1.97, 1.534, 3.955), this.add(a);
    const l = new Ke(e, n);
    l.position.set(6.167, 0.857, 7.803), l.rotation.set(0, 0.561, 0), l.scale.set(3.927, 6.285, 3.687), this.add(l);
    const c = new Ke(e, n);
    c.position.set(-2.017, 0.018, 6.124), c.rotation.set(0, 0.333, 0), c.scale.set(2.002, 4.566, 2.064), this.add(c);
    const h = new Ke(e, n);
    h.position.set(2.291, -0.756, -2.621), h.rotation.set(0, -0.286, 0), h.scale.set(1.546, 1.552, 1.496), this.add(h);
    const d = new Ke(e, n);
    d.position.set(-2.193, -0.369, -5.547), d.rotation.set(0, 0.516, 0), d.scale.set(3.875, 3.487, 2.986), this.add(d);
    const u = new Ke(e, Bi(50));
    u.position.set(-16.116, 14.37, 8.208), u.scale.set(0.1, 2.428, 2.739), this.add(u);
    const m = new Ke(e, Bi(50));
    m.position.set(-16.109, 18.021, -8.207), m.scale.set(0.1, 2.425, 2.751), this.add(m);
    const _ = new Ke(e, Bi(17));
    _.position.set(14.904, 12.198, -1.832), _.scale.set(0.15, 4.265, 6.331), this.add(_);
    const g = new Ke(e, Bi(43));
    g.position.set(-0.462, 8.89, 14.52), g.scale.set(4.38, 5.441, 0.088), this.add(g);
    const p = new Ke(e, Bi(20));
    p.position.set(3.235, 11.486, -12.541), p.scale.set(2.5, 2, 0.1), this.add(p);
    const f = new Ke(e, Bi(100));
    f.position.set(0, 20, 0), f.scale.set(1, 0.1, 1), this.add(f);
  }
  dispose() {
    const e = /* @__PURE__ */ new Set();
    this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material));
    });
    for (const t of e)
      t.dispose();
  }
}
function Bi(i) {
  const e = new Hs();
  return e.color.setScalar(i), e;
}
const As = new R();
function jt(i, e, t, n, s, r) {
  const o = 2 * Math.PI * s / 4, a = Math.max(r - 2 * s, 0), l = Math.PI / 4;
  As.copy(e), As[n] = 0, As.normalize();
  const c = 0.5 * o / (o + a), h = 1 - As.angleTo(i) / l;
  return Math.sign(As[t]) === 1 ? h * c : a / (o + a) + c + c * (1 - h);
}
class Vn extends yt {
  constructor(e = 1, t = 1, n = 1, s = 2, r = 0.1) {
    if (s = s * 2 + 1, r = Math.min(e / 2, t / 2, n / 2, r), super(1, 1, 1, s, s, s), s === 1) return;
    const o = this.toNonIndexed();
    this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
    const a = new R(), l = new R(), c = new R(e, t, n).divideScalar(2).subScalar(r), h = this.attributes.position.array, d = this.attributes.normal.array, u = this.attributes.uv.array, m = h.length / 6, _ = new R(), g = 0.5 / s;
    for (let p = 0, f = 0; p < h.length; p += 3, f += 2)
      switch (a.fromArray(h, p), l.copy(a), l.x -= Math.sign(l.x) * g, l.y -= Math.sign(l.y) * g, l.z -= Math.sign(l.z) * g, l.normalize(), h[p + 0] = c.x * Math.sign(a.x) + l.x * r, h[p + 1] = c.y * Math.sign(a.y) + l.y * r, h[p + 2] = c.z * Math.sign(a.z) + l.z * r, d[p + 0] = l.x, d[p + 1] = l.y, d[p + 2] = l.z, Math.floor(p / m)) {
        case 0:
          _.set(1, 0, 0), u[f + 0] = jt(_, l, "z", "y", r, n), u[f + 1] = 1 - jt(_, l, "y", "z", r, t);
          break;
        case 1:
          _.set(-1, 0, 0), u[f + 0] = 1 - jt(_, l, "z", "y", r, n), u[f + 1] = 1 - jt(_, l, "y", "z", r, t);
          break;
        case 2:
          _.set(0, 1, 0), u[f + 0] = 1 - jt(_, l, "x", "z", r, e), u[f + 1] = jt(_, l, "z", "x", r, n);
          break;
        case 3:
          _.set(0, -1, 0), u[f + 0] = 1 - jt(_, l, "x", "z", r, e), u[f + 1] = 1 - jt(_, l, "z", "x", r, n);
          break;
        case 4:
          _.set(0, 0, 1), u[f + 0] = 1 - jt(_, l, "x", "y", r, e), u[f + 1] = 1 - jt(_, l, "y", "x", r, t);
          break;
        case 5:
          _.set(0, 0, -1), u[f + 0] = jt(_, l, "x", "y", r, e), u[f + 1] = 1 - jt(_, l, "y", "x", r, t);
          break;
      }
  }
}
function ps(i, e) {
  const t = document.createElement("canvas");
  t.width = i, t.height = e;
  const n = t.getContext("2d");
  if (!n) throw new Error("2D canvas context unavailable");
  return { canvas: t, ctx: n };
}
function ms(i, e) {
  return i.colorSpace = e ? Ht : Sn, i.anisotropy = 4, i.needsUpdate = !0, i;
}
function Yc(i, e) {
  const { canvas: n, ctx: s } = ps(64, i * 48);
  s.fillStyle = "#9aa1a9", s.fillRect(0, 0, n.width, n.height);
  for (let r = 0; r < i; r += 1) {
    const o = r * 48;
    s.fillStyle = "#7d848c", s.fillRect(0, o + 48 - 1, n.width, 1), s.fillStyle = "#0b0d10", [0.17, 0.5, 0.83].forEach((a) => {
      const l = o + a * 48;
      s.fillRect(e ? 30 : 22, l - 5, 11, 11);
    }), e && (s.fillStyle = "#f8fafc", s.font = "bold 17px sans-serif", s.textAlign = "center", s.textBaseline = "middle", s.fillText(String(i - r), 14, o + 48 / 2));
  }
  return ms(new fs(n), !0);
}
function _v() {
  const { canvas: i, ctx: e } = ps(64, 64);
  e.fillStyle = "#ffffff", e.fillRect(0, 0, 64, 64), e.fillStyle = "#000000";
  for (let n = 0; n < 4; n += 1)
    for (let s = 0; s < 4; s += 1) {
      const r = n % 2 ? 8 : 0;
      e.beginPath(), e.arc(s * 16 + 8 + r, n * 16 + 8, 5, 0, Math.PI * 2), e.fill();
    }
  const t = ms(new fs(i), !1);
  return t.wrapS = rs, t.wrapT = rs, t;
}
function gv() {
  const { canvas: i, ctx: e } = ps(64, 64);
  e.fillStyle = "#999999", e.fillRect(0, 0, 64, 64), e.strokeStyle = "#ffffff", e.lineWidth = 8;
  for (let n = -64; n <= 64; n += 16)
    e.beginPath(), e.moveTo(n, 64), e.lineTo(n + 64, 0), e.stroke();
  const t = ms(new fs(i), !1);
  return t.wrapS = t.wrapT = rs, t.repeat.set(3, 1), t;
}
function vr(i, e = {}) {
  const t = e.width ?? 512, n = e.height ?? 64, { canvas: s, ctx: r } = ps(t, n);
  e.background ? (r.fillStyle = e.background, r.fillRect(0, 0, t, n)) : r.clearRect(0, 0, t, n), e.vertical && (r.translate(t / 2, n / 2), r.rotate(-Math.PI / 2), r.translate(-n / 2, -t / 2));
  const o = e.vertical ? n : t, a = e.vertical ? t : n;
  r.fillStyle = e.color ?? "#e2e8f0", r.font = e.font ?? `600 ${Math.round(a / (i.length + 0.6))}px "Segoe UI", Roboto, sans-serif`, r.textAlign = e.align ?? "center", r.textBaseline = "middle";
  const l = r.textAlign === "left" ? a * 0.2 : r.textAlign === "right" ? o - a * 0.2 : o / 2;
  return i.forEach((c, h) => {
    r.fillText(c, l, (h + 0.5) / i.length * a, o * 0.94);
  }), ms(new fs(s), !0);
}
function vv(i, e = 0.6) {
  const { canvas: n, ctx: s } = ps(1024, 1024), r = 1024 / i;
  s.fillStyle = "#1a2029", s.fillRect(0, 0, 1024, 1024), s.strokeStyle = "#2c3440", s.lineWidth = 2;
  const o = 1024 / 2;
  for (let l = 0; l <= o; l += e * r)
    [o - l, o + l].forEach((c) => {
      s.beginPath(), s.moveTo(c, 0), s.lineTo(c, 1024), s.moveTo(0, c), s.lineTo(1024, c), s.stroke();
    });
  const a = s.createRadialGradient(o, o, 1024 * 0.08, o, o, o);
  return a.addColorStop(0, "rgba(0,0,0,1)"), a.addColorStop(0.55, "rgba(0,0,0,0.75)"), a.addColorStop(1, "rgba(0,0,0,0)"), s.globalCompositeOperation = "destination-in", s.fillStyle = a, s.fillRect(0, 0, 1024, 1024), ms(new fs(n), !0);
}
function xv(i) {
  const { canvas: e, ctx: t } = ps(64, 96);
  return t.fillStyle = "#14090a", t.fillRect(0, 0, 64, 96), t.fillStyle = "#ff8a3d", t.font = "bold 44px 'Courier New', monospace", t.textAlign = "center", t.textBaseline = "middle", t.fillText(i.slice(-2), 32, 50, 60), ms(new fs(e), !0);
}
const je = 1e-3, Ra = "#1e293b";
function yv(i) {
  const e = i.clone();
  e.repeat.set(8, 6), e.needsUpdate = !0;
  const t = i.clone();
  return t.repeat.set(10, 3), t.needsUpdate = !0, {
    chassis: new vt({ color: "#2b3038", metalness: 0.65, roughness: 0.42 }),
    face: new vt({ color: "#14171c", metalness: 0.3, roughness: 0.6 }),
    ear: new vt({ color: "#3b4149", metalness: 0.75, roughness: 0.32 }),
    carrier: new vt({ color: "#3a3f47", metalness: 0.35, roughness: 0.5, map: t }),
    carrierHandle: new vt({ color: "#a4abb3", metalness: 0.7, roughness: 0.3 }),
    blank: new vt({ color: "#0d0f12", metalness: 0.2, roughness: 0.8 }),
    unknownBay: new vt({ color: "#39424e", metalness: 0.2, roughness: 0.85, map: gv() }),
    module: new vt({ color: "#464e59", metalness: 0.4, roughness: 0.55 }),
    moduleHandle: new vt({ color: "#8c939b", metalness: 0.75, roughness: 0.3 }),
    vent: new vt({ color: "#4a515a", metalness: 0.6, roughness: 0.45, map: e }),
    port: new vt({ color: "#07080a", metalness: 0.4, roughness: 0.5 }),
    screw: new vt({ color: "#c3c9cf", metalness: 0.9, roughness: 0.25 }),
    drawer: new vt({ color: "#30353d", metalness: 0.55, roughness: 0.4 }),
    led: new Hs({ color: "#ffffff", toneMapped: !1 })
  };
}
function Pa(i, e) {
  return !e || i === "unknown" ? Ra : Tn[i];
}
function qc(i, e) {
  return Pa(i?.state ?? "unknown", e);
}
const Mv = {
  noDiskLocations: "No disk locations reported",
  bayLayoutUnknown: "Bay layout unknown",
  rearUnverified: "Rear layout not verified"
};
class bv {
  constructor(e, t, n, s, r = Mv) {
    this.enclosure = e, this.materials = t, this.portsByNode = n, this.showHealth = s, this.texts = r, this.group = new Xi(), this.pickables = [], this.bayLookup = /* @__PURE__ */ new Map(), this.moduleLookup = /* @__PURE__ */ new Map(), this.bayLeds = null, this.bayLedOrder = [], this.statusLed = null, this.moduleLeds = /* @__PURE__ */ new Map(), this.portLeds = /* @__PURE__ */ new Map(), this.controllerNodes = /* @__PURE__ */ new Map();
    const o = e.baysFromSpec ? void 0 : e.bays.map((l) => l.bay);
    this.front = Ba(e.spec, e.rackUnits, o), this.rear = Bs(e.spec, e.rackUnits), this.front.bays.forEach((l) => this.bayLookup.set(l.bay, l)), this.rear.modules.forEach((l) => this.moduleLookup.set(`${l.kind}:${l.id}`, l)), this.width = this.front.width * je, this.height = this.front.height * je, this.depth = Su(e.spec).depth * je;
    const a = [...e.nodes].sort((l, c) => l.name.localeCompare(c.name));
    this.rear.modules.filter((l) => l.kind === "controller").forEach((l, c) => {
      a[c] && this.controllerNodes.set(l.id, a[c]);
    }), this.group.name = e.id, this.buildChassis(), this.buildEars(), this.front.drawers.length ? this.buildDrawers() : this.buildBays(), this.buildRear();
  }
  nodeForController(e) {
    return this.controllerNodes.get(e);
  }
  frontPosition(e, t) {
    return new R(
      (e.x + e.w / 2 - this.front.width / 2) * je,
      (this.front.height / 2 - e.y - e.h / 2) * je,
      t
    );
  }
  rearPosition(e, t) {
    return new R(
      -(e.x + e.w / 2 - this.rear.width / 2) * je,
      (this.rear.height / 2 - e.y - e.h / 2) * je,
      t
    );
  }
  box(e, t, n, s, r, o = !1) {
    const a = new Ke(new yt(e, t, n), s);
    return a.position.copy(r), a.castShadow = o, a.receiveShadow = o, this.group.add(a), a;
  }
  label(e, t, n, s, r = 0) {
    const o = new Ke(
      new xi(t, n),
      new Hs({ map: e, transparent: !0, toneMapped: !1 })
    );
    return o.position.copy(s), o.rotation.y = r, this.group.add(o), o;
  }
  led(e, t, n) {
    const s = this.materials.led.clone();
    s.color.set(e);
    const r = new Ke(new yt(t, t, 15e-4), s);
    return r.position.copy(n), this.group.add(r), r;
  }
  buildChassis() {
    const e = this.front.body, t = new Ke(
      new Vn(e.w * je, this.height - 6e-4, this.depth - 4e-3, 2, 15e-4),
      this.materials.chassis
    );
    t.position.set(0, 0, -this.depth / 2 - 2e-3), t.castShadow = !0, t.receiveShadow = !0, t.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id }, this.group.add(t), this.pickables.push(t);
    const n = this.box(e.w * je, this.height - 1e-3, 2e-3, this.materials.face, new R(0, 0, -3e-3));
    n.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id }, this.pickables.push(n);
    const s = Math.max(this.front.bayArea.y - 0.6, 1.5) * je;
    [1, -1].forEach((r) => {
      this.box(e.w * je, s, 6e-3, this.materials.chassis, new R(0, r * (this.height / 2 - s / 2), -1e-3));
    });
  }
  buildEars() {
    const [e, t] = this.front.ears;
    [e, t].forEach((a, l) => {
      const c = this.box(a.w * je, a.h * je - 6e-4, 4e-3, this.materials.ear, this.frontPosition(a, -1e-3), !0);
      c.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id }, this.pickables.push(c);
      const h = new Vr(34e-4, 34e-4, 3e-3, 16), d = a.h * je / 2, u = l === 0 ? Math.min(0.018, d - 8e-3) : d - Math.min(0.012, a.h * je * 0.15);
      [u, -u].forEach((m) => {
        const _ = new Ke(h, this.materials.screw);
        _.rotation.x = Math.PI / 2;
        const g = this.frontPosition(a, 25e-4);
        _.position.set(g.x, g.y + m, g.z), this.group.add(_);
      });
    });
    const n = this.frontPosition(e, 12e-4), s = this.height / 2;
    this.statusLed = this.led(Pa(this.enclosure.hardwareHealth, this.showHealth), 35e-4, new R(n.x, s - 0.012, n.z));
    const r = this.enclosure.kind === "disk-shelf" ? this.enclosure.shelfIds[0]?.split(".").pop() : void 0;
    r !== void 0 && this.height > 0.06 && this.label(xv(r), 0.011, 0.016, new R(n.x, s - 0.034, 12e-4));
    const o = this.enclosure.spec?.displayName ?? (this.enclosure.model ? `${this.enclosure.model}?` : "?");
    this.label(
      vr([o], { width: 64, height: 512, vertical: !0, color: "#e5e7eb" }),
      0.0125,
      Math.max(this.height * 0.5, Math.min(this.height - 0.03, 0.1)),
      this.frontPosition(t, 12e-4)
    );
  }
  bayColor(e) {
    const t = this.enclosure.bays.find((n) => n.bay === e);
    return t?.occupancy === "empty" ? "#0b0d10" : t?.occupancy !== "occupied" ? "#39424e" : this.showHealth ? Fr[t.disk?.state ?? "unknown"] : "#64748b";
  }
  buildBays() {
    const e = this.front.bays;
    if (!e.length) {
      if (this.enclosure.kind === "disk-shelf" || this.enclosure.spec === null) {
        const c = this.enclosure.diskMappingKnown ? this.texts.noDiskLocations : this.texts.bayLayoutUnknown;
        this.label(vr([c], { width: 512, height: 64, color: "#94a3b8" }), this.front.bayArea.w * je * 0.6, 0.012, new R(0, 0, 5e-4));
      }
      return;
    }
    const t = e[0], n = this.front.orientation === "vertical", s = (t.w - 0.8) * je, r = (t.h - 0.8) * je, o = new Map(this.enclosure.bays.map((c) => [c.bay, c.occupancy])), a = e.filter((c) => o.get(c.bay) === "occupied"), l = new it();
    if (a.length) {
      const c = new ai(new Vn(s, r, 0.014, 2, Math.min(s, r) * 0.08), this.materials.carrier, a.length), h = s * (n ? 0.42 : 0.64), d = r * (n ? 0.62 : 0.3), u = new ai(new Vn(h, d, 3e-3, 1, 1e-3), this.materials.carrierHandle, a.length), m = new ai(new yt(h * 0.76, d * 0.56, 1e-3), this.materials.module, a.length), _ = new ai(new yt(26e-4, 26e-4, 12e-4), this.materials.led, a.length);
      a.forEach((g, p) => {
        const f = this.frontPosition(g, -5e-3);
        l.makeTranslation(f.x, f.y, f.z), c.setMatrixAt(p, l);
        const E = f.x - (n ? 0 : s * 0.08), w = f.y - r * (n ? 0.01 : 0.13);
        l.makeTranslation(E, w, 35e-4), u.setMatrixAt(p, l), l.makeTranslation(E, w, 51e-4), m.setMatrixAt(p, l);
        const b = n ? new R(0, r / 2 - 4e-3, 0) : new R(s / 2 - 6e-3, r * 0.18, 0);
        l.makeTranslation(f.x + b.x, f.y + b.y, 26e-4), _.setMatrixAt(p, l), _.setColorAt(p, new We(this.bayColor(g.bay)));
      }), c.castShadow = !1, c.receiveShadow = !0, c.userData.pickInstances = a.map((g) => ({ type: "bay", enclosureId: this.enclosure.id, bay: g.bay })), _.userData.pickInstances = c.userData.pickInstances, this.group.add(c, u, m, _), this.pickables.push(c, _), this.bayLeds = _, this.bayLedOrder = a.map((g) => g.bay);
    }
    for (const c of ["empty", "unknown"]) {
      const h = e.filter((m) => o.get(m.bay) === c);
      if (!h.length) continue;
      const d = c === "empty" ? this.materials.blank : this.materials.unknownBay, u = new ai(new yt(s, r, 4e-3), d, h.length);
      h.forEach((m, _) => {
        const g = this.frontPosition(m, c === "empty" ? -35e-4 : -2e-3);
        l.makeTranslation(g.x, g.y, g.z), u.setMatrixAt(_, l);
      }), u.receiveShadow = !0, u.userData.pickInstances = h.map((m) => ({ type: "bay", enclosureId: this.enclosure.id, bay: m.bay })), this.group.add(u), this.pickables.push(u);
    }
  }
  buildDrawers() {
    this.front.drawers.forEach((r) => {
      const o = this.box((r.w - 0.8) * je, (r.h - 0.8) * je, 0.01, this.materials.drawer, this.frontPosition(r, -4e-3), !0);
      o.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id }, this.pickables.push(o);
      const a = this.frontPosition(r, 3e-3);
      this.box(r.w * 0.5 * je, r.h * 0.16 * je, 6e-3, this.materials.moduleHandle, new R(a.x, a.y + r.h * 0.22 * je, a.z));
    });
    const e = this.front.bays;
    if (!e.length) return;
    const t = e[0], n = new ai(new yt((t.w - 0.6) * je, Math.min(t.h, 4) * je, 15e-4), this.materials.led, e.length), s = new it();
    e.forEach((r, o) => {
      const a = this.frontPosition(r, 18e-4);
      s.makeTranslation(a.x, a.y, a.z), n.setMatrixAt(o, s), n.setColorAt(o, new We(this.bayColor(r.bay)));
    }), n.userData.pickInstances = e.map((r) => ({ type: "bay", enclosureId: this.enclosure.id, bay: r.bay })), this.group.add(n), this.pickables.push(n), this.bayLeds = n, this.bayLedOrder = e.map((r) => r.bay);
  }
  buildRear() {
    const e = -this.depth, t = this.box(this.front.body.w * je, this.height - 1e-3, 2e-3, this.materials.face, new R(0, 0, e - 5e-4));
    if (t.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id }, this.pickables.push(t), !this.rear.modules.length) {
      this.label(
        vr([this.texts.rearUnverified], { width: 512, height: 64, color: "#94a3b8" }),
        0.22,
        0.026,
        new R(0, 0, e - 2e-3),
        Math.PI
      );
      return;
    }
    this.rear.modules.forEach((n) => {
      const s = `${n.kind}:${n.id}`, r = (n.w - 1.2) * je, o = (n.h - 1.2) * je, a = this.rearPosition(n, e - 3e-3), l = n.kind === "controller" ? this.controllerNodes.get(n.id) : void 0, c = n.kind === "controller" && !l, h = new Ke(new Vn(r, o, 8e-3, 2, 12e-4), c ? this.materials.unknownBay : this.materials.module);
      h.position.copy(a), h.castShadow = !0, h.receiveShadow = !0, h.userData.pick = { type: "module", enclosureId: this.enclosure.id, moduleId: s }, this.group.add(h), this.pickables.push(h);
      const d = e - 72e-4, u = l ? `${n.label} · ${l.name}` : c ? `${n.label} ?` : n.label, m = Math.min(r * 0.68, 0.15), _ = Math.min(o * 0.2, 0.012);
      if (this.label(
        vr([u], { width: Math.round(64 * m / _), height: 64, align: "left" }),
        m,
        _,
        new R(a.x + (r - m) / 2 - 3e-3, a.y + (o - _) / 2 - 2e-3, d - 8e-4),
        Math.PI
      ), c) return;
      if (this.moduleLeds.set(s, this.led(qc(l, this.showHealth), 34e-4, new R(a.x - r / 2 + 6e-3, a.y + o / 2 - 6e-3, d - 1e-3))), n.kind === "psu") {
        const p = Math.min(r, o) * 0.32, f = new Ke(new Qa(p, 32), this.materials.vent);
        f.position.set(a.x, a.y - o * 0.06, d), f.rotation.y = Math.PI, this.group.add(f), this.box(r * 0.09, o * 0.5, 8e-3, this.materials.moduleHandle, new R(a.x + r * 0.4, a.y - o * 0.1, d - 4e-3));
        return;
      }
      const g = new Ke(new xi(r * 0.28, o * 0.62), this.materials.vent);
      g.position.set(a.x - r * 0.3, a.y, d), g.rotation.y = Math.PI, this.group.add(g), this.box(r * 0.5, Math.min(o * 0.14, 8e-3), 0.01, this.materials.moduleHandle, new R(a.x, a.y - o / 2 + Math.min(o * 0.12, 8e-3), d - 5e-3)), l && this.buildPorts(this.portsByNode.get(l.name.toLowerCase()) ?? [], n, d);
    });
  }
  /** Reported ports drawn in name order. Physical port positions are not reported, so this row is schematic. */
  buildPorts(e, t, n) {
    if (!e.length) return;
    const s = [...e].sort((o, a) => o.name.localeCompare(a.name, void 0, { numeric: !0 })), r = dh(t, s.length);
    s.forEach((o, a) => {
      const l = r[a], c = l.w * je, h = l.h * je, d = this.rearPosition(l, n - 15e-4);
      this.box(c + 16e-4, h + 16e-4, 3e-3, this.materials.screw, d);
      const u = this.box(c, h, 4e-3, this.materials.port, d);
      u.userData.pick = { type: "module", enclosureId: this.enclosure.id, moduleId: `port:${o.uuid}` }, this.pickables.push(u), this.portLeds.set(o.uuid, this.led(this.showHealth ? Pr[o.state] : Ra, 22e-4, new R(d.x - c / 2 + 18e-4, d.y + h / 2 + 24e-4, n - 1e-3)));
    });
  }
  /** Recolors status indicators without rebuilding geometry. */
  updateStatus(e, t) {
    this.enclosure = e;
    const n = [...e.nodes].sort((s, r) => s.name.localeCompare(r.name));
    [...this.controllerNodes.keys()].forEach((s, r) => {
      n[r] && this.controllerNodes.set(s, n[r]);
    }), this.statusLed && this.statusLed.material.color.set(Pa(e.hardwareHealth, this.showHealth)), this.bayLeds && (this.bayLedOrder.forEach((s, r) => this.bayLeds.setColorAt(r, new We(this.bayColor(s)))), this.bayLeds.instanceColor && (this.bayLeds.instanceColor.needsUpdate = !0)), this.controllerNodes.forEach((s, r) => {
      const o = this.moduleLeds.get(`controller:${r}`);
      o && o.material.color.set(qc(s, this.showHealth));
    }), t.forEach((s) => s.forEach((r) => {
      const o = this.portLeds.get(r.uuid);
      o && o.material.color.set(this.showHealth ? Pr[r.state] : Ra);
    }));
  }
  enclosureBox() {
    return { center: new R(0, 0, -this.depth / 2), size: new R(this.width, this.height, this.depth) };
  }
  bayBox(e) {
    const t = this.bayLookup.get(e);
    return t ? { center: this.frontPosition(t, 1e-3), size: new R(t.w * je, t.h * je, 0.016) } : null;
  }
  moduleBox(e) {
    if (e.startsWith("port:")) {
      const n = this.pickables.find((s) => s.userData.pick?.moduleId === e);
      return n ? { center: n.position.clone(), size: new R(0.014, 0.012, 8e-3) } : null;
    }
    const t = this.moduleLookup.get(e);
    return t ? { center: this.rearPosition(t, -this.depth - 3e-3), size: new R(t.w * je, t.h * je, 0.012) } : null;
  }
}
const xr = Kt / 1e3, si = 0.6, ri = 1, Mn = 0.07, zi = Mn + 0.02, Sv = 0.4651, Lo = 0.405, Io = -0.36, wv = 0.095;
function jc(i) {
  const e = /* @__PURE__ */ new Map();
  return i.forEach((t) => {
    if (!t.node_name) return;
    const n = t.node_name.toLowerCase();
    e.set(n, [...e.get(n) || [], t]);
  }), e;
}
class Ev {
  constructor(e, t, n, s, r) {
    this.group = new Xi(), this.pickables = [], this.enclosures = /* @__PURE__ */ new Map(), this.slideTargets = /* @__PURE__ */ new Map(), this.panels = [];
    const o = _v();
    this.materials = yv(o), this.frameMaterial = new vt({ color: "#1b1e23", metalness: 0.55, roughness: 0.5 }), this.rackHeight = zi + t.rackUnits * xr + 0.06, this.buildFrame(t.rackUnits, o);
    const a = jc(n);
    t.placements.forEach((l) => {
      const c = e.enclosures.find((d) => d.id === l.enclosureId);
      if (!c) return;
      const h = new bv(c, this.materials, a, s, r);
      h.group.position.set(0, zi + (l.bottomU - 1) * xr + l.heightU * xr / 2, Lo + 4e-3), h.group.userData.baseZ = h.group.position.z, this.group.add(h.group), this.enclosures.set(c.id, h), this.pickables.push(...h.pickables);
    }), this.selectionOutline = new Fc(
      new Oc(new yt(1, 1, 1)),
      new Ta({ color: fh, toneMapped: !1 })
    ), this.selectionOutline.visible = !1, this.hoverOutline = new Fc(
      new Oc(new yt(1, 1, 1)),
      new Ta({ color: "#e2e8f0", transparent: !0, opacity: 0.55, toneMapped: !1 })
    ), this.hoverOutline.visible = !1, this.group.add(this.selectionOutline, this.hoverOutline);
  }
  buildFrame(e, t) {
    const n = e * xr, s = zi + n + 0.03, r = 0.045, o = si / 2 - r / 2, a = ri / 2 - r / 2, l = (W, O, ee, V, re, he = !0) => {
      const _e = new Ke(W, O);
      return _e.position.set(ee, V, re), _e.castShadow = he, _e.receiveShadow = he, this.group.add(_e), _e;
    }, c = new Vn(r, s - Mn, r, 2, 4e-3);
    [-1, 1].forEach((W) => [-1, 1].forEach((O) => l(c, this.frameMaterial, W * o, Mn + (s - Mn) / 2, O * a)));
    const h = new yt(0.03, 0.03, ri - r * 2), d = new yt(si - r * 2, 0.03, 0.03);
    [Mn + 0.015, s - 0.015].forEach((W) => {
      [-1, 1].forEach((O) => l(h, this.frameMaterial, O * o, W, 0)), [-1, 1].forEach((O) => l(d, this.frameMaterial, 0, W, O * a));
    });
    const u = new vt({ color: "#121418", metalness: 0.4, roughness: 0.7 });
    l(new Vn(si, Mn - 0.012, ri, 2, 4e-3), u, 0, (Mn - 0.012) / 2 + 0.012, 0);
    const m = new Vr(0.018, 0.022, 0.012, 20);
    [-1, 1].forEach((W) => [-1, 1].forEach((O) => l(m, this.materials.screw, W * (o - 0.02), 6e-3, O * (a - 0.02), !1)));
    const _ = t.clone();
    _.repeat.set(30, 50), _.needsUpdate = !0;
    const g = new vt({ color: "#2a2e35", metalness: 0.5, roughness: 0.55, map: _, transparent: !0 }), p = l(new Vn(si + 4e-3, 0.02, ri + 4e-3, 2, 4e-3), g, 0, s + 0.01, 0);
    this.panels.push({ mesh: p, material: g, side: "top" });
    const f = s - Mn, E = f > 1.3 ? 2 : 1, w = f / E, b = new Vn(0.012, w - 4e-3, ri - r * 2 - 4e-3, 2, 3e-3);
    ["left", "right"].forEach((W) => {
      const O = new vt({ color: "#1d2127", metalness: 0.35, roughness: 0.6, transparent: !0 }), ee = (W === "left" ? -1 : 1) * (si / 2 - 8e-3);
      for (let V = 0; V < E; V += 1) {
        const re = l(b, O, ee, Mn + w * (V + 0.5), 0);
        re.userData.occluder = !0, this.panels.push({ mesh: re, material: O, side: W });
      }
    });
    const C = 0.0159, T = Sv / 2, A = zi + n / 2, D = (W) => new vt({ map: W, metalness: 0.6, roughness: 0.4 }), S = D(Yc(e, !0)), y = D(Yc(e, !1)), P = new vt({ color: "#7c838b", metalness: 0.7, roughness: 0.35 }), G = new yt(C + 0.012, n, 25e-4), F = new yt(25e-4, n, 0.05), H = new yt(Math.abs(o - T), 0.02, 0.02);
    [Lo, Io].forEach((W) => {
      [-1, 1].forEach((O) => {
        const V = l(G, W === Lo && O === -1 || W === Io && O === 1 ? S : y, O * T, A, W, !1);
        W === Io && (V.rotation.y = Math.PI), l(F, P, O * (T + C / 2 + 6e-3), A, W - Math.sign(W) * 0.025, !1), l(H, this.frameMaterial, O * (T + o) / 2, zi - 0.01, W, !1), l(H, this.frameMaterial, O * (T + o) / 2, zi + n + 0.01, W, !1);
      });
    });
  }
  enclosureModel(e) {
    return this.enclosures.get(e);
  }
  /** Opaque cabinet panels that block picking of the hardware behind them. */
  occluders() {
    return this.panels.filter((e) => e.side !== "top" && e.mesh.visible && e.material.opacity > 0.5).map((e) => e.mesh);
  }
  /**
   * Fades side panels and the roof when they face the camera, so the hardware stays visible
   * from every orbit angle. Returns true while panels are still fading.
   */
  updateView(e) {
    const t = e.position.clone().sub(new R(0, this.rackHeight / 2, 0)), n = Math.hypot(t.x, t.z), s = (l) => Math.atan2(Math.max(0, l * t.x), Math.abs(t.z)), r = Math.atan2(t.y, n), o = {
      left: 1 - 0.88 * Qi.smoothstep(s(-1), 0.6, 1.05),
      right: 1 - 0.88 * Qi.smoothstep(s(1), 0.6, 1.05),
      top: 1 - 0.85 * Qi.smoothstep(r, 0.75, 1.1)
    };
    let a = !1;
    return this.panels.forEach(({ mesh: l, material: c, side: h }) => {
      const d = o[h], u = d - c.opacity;
      c.opacity = Math.abs(u) > 0.01 ? c.opacity + u * 0.25 : d, c.opacity !== d && (a = !0), c.depthWrite = c.opacity > 0.98, l.castShadow = c.opacity > 0.5;
    }), a;
  }
  updateStatus(e, t) {
    const n = jc(t);
    e.enclosures.forEach((s) => this.enclosures.get(s.id)?.updateStatus(s, n));
  }
  localBox(e) {
    const t = e.enclosureId ? this.enclosures.get(e.enclosureId) : void 0;
    if (!t) return null;
    const n = e.bay !== void 0 ? t.bayBox(e.bay) : e.moduleId ? t.moduleBox(e.moduleId) : t.enclosureBox();
    return n ? { model: t, local: n } : null;
  }
  /** World-space bounding box of a selection target at its final (post-animation) position. */
  targetBox(e) {
    const t = this.localBox(e);
    if (!t) return null;
    const { model: n, local: s } = t, r = n.group.position.clone();
    return r.z = n.group.userData.baseZ + (this.slideTargets.get(e.enclosureId) ?? 0), new Rn().setFromCenterAndSize(s.center.clone().add(r), s.size);
  }
  rackBox() {
    return new Rn(
      new R(-si / 2, 0, -ri / 2),
      new R(si / 2, this.rackHeight, ri / 2)
    );
  }
  placeOutline(e, t, n) {
    const s = t ? this.localBox(t) : null;
    if (!s) {
      e.visible = !1, e.parent !== this.group && this.group.add(e);
      return;
    }
    s.model.group.add(e), e.position.copy(s.local.center), e.scale.set(s.local.size.x + n, s.local.size.y + n, s.local.size.z + n), e.visible = !0;
  }
  setSelection(e, t) {
    this.placeOutline(this.selectionOutline, e, 4e-3), this.enclosures.forEach((n, s) => {
      const r = e?.enclosureId === s && t === "front" && e.moduleId === void 0 ? wv : 0;
      this.slideTargets.set(s, r);
    });
  }
  setHover(e) {
    this.placeOutline(this.hoverOutline, e ? { enclosureId: e.enclosureId, bay: e.bay, moduleId: e.moduleId } : null, 2e-3);
  }
  /** Advances animations. Returns true while something is still moving. */
  tick() {
    let e = !1;
    return this.enclosures.forEach((t, n) => {
      const s = t.group.userData.baseZ + (this.slideTargets.get(n) ?? 0), r = s - t.group.position.z;
      Math.abs(r) > 2e-4 ? (t.group.position.z += r * 0.16, e = !0) : t.group.position.z = s;
    }), e;
  }
  dispose() {
    const e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    this.group.traverse((s) => {
      const r = s;
      r.geometry && e.add(r.geometry), (Array.isArray(r.material) ? r.material : r.material ? [r.material] : []).forEach((a) => {
        t.add(a), Object.values(a).forEach((l) => {
          l instanceof Tt && n.add(l);
        });
      }), s instanceof ai && s.dispose();
    }), e.forEach((s) => s.dispose()), n.forEach((s) => s.dispose()), t.forEach((s) => s.dispose()), this.group.removeFromParent();
  }
}
const Uo = 5, Kc = {
  isometric: new R(0.36, 0.25, 1),
  default: new R(0.36, 0.25, 1),
  front: new R(0, 0.06, 1),
  top: new R(0.35, 1.5, 1)
}, Zh = 5;
function Tv(i) {
  return i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2;
}
function Zc() {
  return { activePointers: /* @__PURE__ */ new Set(), click: null };
}
function Av(i, e) {
  i.activePointers.add(e.pointerId), i.activePointers.size === 1 ? i.click = { pointerId: e.pointerId, x: e.clientX, y: e.clientY } : i.click = null;
}
function Cv(i, e) {
  const t = i.click;
  return i.activePointers.delete(e.pointerId), !t || t.pointerId !== e.pointerId ? !1 : (i.click = null, Lv(t, e));
}
function Rv(i, e) {
  i.activePointers.delete(e), i.click?.pointerId === e && (i.click = null);
}
function Pv(i) {
  i.activePointers.clear(), i.click = null;
}
function Dv(i, e) {
  return !!i && i.pointerId === e.pointerId && Math.hypot(e.clientX - i.x, e.clientY - i.y) > Zh;
}
function Lv(i, e) {
  return !!i && i.pointerId === e.pointerId && e.button === 0 && Math.hypot(e.clientX - i.x, e.clientY - i.y) <= Zh;
}
function Jc(i) {
  return [
    _u(i.inventory),
    i.inventory.enclosures.map((e) => `${e.id}:${e.diskMappingKnown}`).join(","),
    i.layout.rackUnits,
    i.layout.placements.map((e) => `${e.enclosureId}@${e.bottomU}`).join(","),
    i.ports.map((e) => `${e.node_name}/${e.name}/${e.uuid}`).sort().join(","),
    i.showHealth,
    i.texts ? Object.values(i.texts).join("/") : ""
  ].join("|");
}
class Iv {
  constructor(e) {
    this.container = e, this.renderer = null, this.scene = null, this.camera = null, this.controls = null, this.environment = null, this.floor = null, this.keyLight = null, this.rack = null, this.signature = "", this.animFrameId = null, this.listeners = null, this.tween = null, this.selection = null, this.face = "front", this.hovered = null, this.pointerSession = Zc(), this.userMoved = !1, this.raycaster = new Q0(), this.pointer = new Ie(), this.options = {}, this.requestRender = () => {
      this.animFrameId === null && this.renderer && (this.animFrameId = requestAnimationFrame(this.renderFrame));
    }, this.renderFrame = () => {
      if (this.animFrameId = null, !this.renderer || !this.scene || !this.camera || !this.controls) return;
      let t = !1;
      if (this.tween) {
        const s = Math.min(1, (performance.now() - this.tween.start) / this.tween.duration), r = Tv(s);
        this.camera.position.lerpVectors(this.tween.fromPosition, this.tween.toPosition, r), this.controls.target.lerpVectors(this.tween.fromTarget, this.tween.toTarget, r), s >= 1 ? this.tween = null : t = !0;
      }
      this.rack?.tick() && (t = !0, this.renderer.shadowMap.needsUpdate = !0);
      const n = this.controls.update();
      this.rack?.updateView(this.camera) && (t = !0, this.renderer.shadowMap.needsUpdate = !0), this.renderer.render(this.scene, this.camera), (t || n) && this.requestRender();
    };
  }
  init(e, t = {}) {
    this.destroy(), this.pointerSession = Zc(), this.options = t;
    const { width: n, height: s } = this.size();
    this.renderer = new W0({ antialias: !0, alpha: !0, powerPreference: "default" }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), this.renderer.setSize(n, s), this.renderer.outputColorSpace = Ht, this.renderer.toneMapping = xh, this.renderer.toneMappingExposure = 1.05, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = gh, this.renderer.shadowMap.autoUpdate = !1, this.renderer.domElement.className = "viewport-canvas", this.container.appendChild(this.renderer.domElement), this.scene = new qh(), this.scene.background = null;
    const r = new wa(this.renderer), o = new mv();
    this.environment = r.fromScene(o, 0.04).texture, o.traverse((c) => {
      const h = c;
      h.geometry?.dispose(), h.material?.dispose();
    }), r.dispose(), this.scene.environment = this.environment, this.scene.environmentIntensity = 0.55, this.camera = new Wt(32, n / s, 0.02, 30), this.keyLight = new Vc(16777215, 1.9), this.keyLight.castShadow = !0, this.keyLight.shadow.mapSize.set(2048, 2048), this.keyLight.shadow.radius = 4, this.keyLight.shadow.bias = -4e-4, this.keyLight.shadow.normalBias = 0.02, this.scene.add(this.keyLight, this.keyLight.target);
    const a = new Vc(14478079, 2.1);
    a.position.set(1.3, 1.4, -2.8), this.scene.add(a, new j0(14870768, 724756, 0.35));
    const l = vv(Uo);
    this.floor = new Ke(
      new xi(Uo, Uo),
      new vt({ map: l, transparent: !0, roughness: 0.92, metalness: 0, depthWrite: !1 })
    ), this.floor.rotation.x = -Math.PI / 2, this.floor.receiveShadow = !0, this.scene.add(this.floor), this.controls = new nv(this.camera, this.renderer.domElement), this.controls.enableDamping = !0, this.controls.dampingFactor = 0.09, this.controls.screenSpacePanning = !0, this.controls.minDistance = 0.18, this.controls.maxDistance = 7, this.controls.maxPolarAngle = Math.PI * 0.62, this.controls.rotateSpeed = 0.7, this.controls.zoomSpeed = 0.9, this.controls.addEventListener("change", this.requestRender), this.controls.addEventListener("start", () => {
      this.tween = null, this.userMoved = !0;
    }), this.build(e), this.setupInteraction(), this.resetView(!1);
  }
  size() {
    return { width: this.container.clientWidth || 500, height: this.container.clientHeight || 420 };
  }
  build(e) {
    this.scene && (this.rack?.dispose(), this.rack = new Ev(e.inventory, e.layout, e.ports, e.showHealth, e.texts), this.scene.add(this.rack.group), this.signature = Jc(e), this.hovered = null, this.rack.setSelection(this.selection, this.face), this.updateShadowFrustum());
  }
  updateShadowFrustum() {
    if (!this.keyLight || !this.rack || !this.renderer) return;
    const e = this.rack.rackHeight;
    this.keyLight.position.set(1.6, e + 1.8, 2.4), this.keyLight.target.position.set(0, e / 2, 0);
    const t = this.keyLight.shadow.camera, n = Math.max(1.2, e * 0.9);
    t.left = -n, t.right = n, t.top = n, t.bottom = -n, t.near = 0.5, t.far = e + 6, t.updateProjectionMatrix(), this.renderer.shadowMap.needsUpdate = !0;
  }
  /** Rebuilds geometry only when the detected hardware changes; otherwise recolors status indicators. */
  update(e) {
    this.scene && (Jc(e) !== this.signature ? (this.build(e), this.selection?.enclosureId && !this.rack?.targetBox(this.selection) && (this.selection = null), this.userMoved || this.focus(this.selection, this.face, !1)) : this.rack?.updateStatus(e.inventory, e.ports), this.requestRender());
  }
  setupInteraction() {
    if (!this.renderer) return;
    this.listeners = new AbortController();
    const e = this.listeners.signal, t = this.renderer.domElement;
    t.tabIndex = 0, t.setAttribute("role", "img"), t.setAttribute("aria-label", this.options.ariaLabel || "NetApp storage rack. Drag to rotate, scroll to zoom, click hardware to inspect."), t.addEventListener("pointerdown", (n) => {
      Av(this.pointerSession, n), t.setPointerCapture && t.setPointerCapture(n.pointerId);
    }, { signal: e }), t.addEventListener("pointerup", (n) => {
      Cv(this.pointerSession, n) && this.options.onSelect?.(this.pick(n)), t.hasPointerCapture?.(n.pointerId) && t.releasePointerCapture(n.pointerId);
    }, { signal: e }), t.addEventListener("pointercancel", (n) => {
      Rv(this.pointerSession, n.pointerId), t.hasPointerCapture?.(n.pointerId) && t.releasePointerCapture(n.pointerId);
    }, { signal: e }), t.addEventListener("pointermove", (n) => {
      if (this.pointerSession.click) {
        Dv(this.pointerSession.click, n) && (this.pointerSession.click = null);
        return;
      }
      if (n.pointerType === "touch") return;
      const s = this.pick(n);
      JSON.stringify(s) !== JSON.stringify(this.hovered) && (this.hovered = s, t.style.cursor = s ? "pointer" : "grab", this.rack?.setHover(s), this.requestRender());
    }, { signal: e }), t.addEventListener("pointerleave", () => {
      Pv(this.pointerSession), this.hovered && (this.hovered = null, this.rack?.setHover(null), this.requestRender());
    }, { signal: e }), t.addEventListener("keydown", (n) => this.handleKey(n), { signal: e });
  }
  handleKey(e) {
    if (!this.camera || !this.controls) return;
    const t = e.shiftKey ? 0.25 : 0.1, n = this.camera.position.clone().sub(this.controls.target), s = new Ca().setFromVector3(n);
    if (e.key === "ArrowLeft") s.theta -= t;
    else if (e.key === "ArrowRight") s.theta += t;
    else if (e.key === "ArrowUp") s.phi = Math.max(0.15, s.phi - t);
    else if (e.key === "ArrowDown") s.phi = Math.min(this.controls.maxPolarAngle, s.phi + t);
    else if (e.key === "+" || e.key === "=") s.radius = Math.max(this.controls.minDistance, s.radius * 0.88);
    else if (e.key === "-") s.radius = Math.min(this.controls.maxDistance, s.radius * 1.12);
    else return;
    e.preventDefault(), this.tween = null, this.userMoved = !0, this.camera.position.copy(this.controls.target).add(new R().setFromSpherical(s)), this.controls.update(), this.requestRender();
  }
  pick(e) {
    if (!this.renderer || !this.camera || !this.rack) return null;
    const t = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set((e.clientX - t.left) / t.width * 2 - 1, -((e.clientY - t.top) / t.height) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.camera);
    const n = this.raycaster.intersectObjects([...this.rack.pickables, ...this.rack.occluders()], !1);
    for (const s of n) {
      const r = s.object.userData;
      if (r.occluder) return null;
      if (s.instanceId !== void 0 && Array.isArray(r.pickInstances)) {
        const o = r.pickInstances[s.instanceId];
        if (o) return o;
      }
      if (r.pick) return r.pick;
    }
    return null;
  }
  /** Highlights a selection and animates the camera to inspect it. */
  focus(e, t = "front", n = !0) {
    if (this.selection = e, this.face = t, this.rack?.setSelection(e, t), !e?.enclosureId) {
      this.resetView(n);
      return;
    }
    const s = this.rack?.targetBox(e);
    if (!s || !this.camera) {
      this.requestRender();
      return;
    }
    const r = s.getSize(new R()), o = s.getCenter(new R()), a = t === "rear" || !!e.moduleId, l = a ? o.z - r.z / 2 : o.z + r.z / 2, c = new R(o.x, o.y, l), h = e.bay !== void 0, d = h || e.moduleId !== void 0, u = d ? Math.max(r.x * (h ? 3 : 1.7), 0.18) : r.x, m = d ? Math.max(r.y * (h ? 5 : 2.2), 0.1) : r.y, _ = this.fitDistance(u, m, d ? 1.15 : 1.12), g = new R(a ? -0.16 : 0.16, 0.1, a ? -1 : 1).normalize();
    this.moveCamera(c.clone().add(g.multiplyScalar(_)), c, n);
  }
  resetView(e = !0) {
    if (!this.camera || !this.rack) return;
    this.selection = null, this.rack.setSelection(null, this.face);
    const t = this.rack.rackBox(), n = t.getCenter(new R()), s = t.getBoundingSphere(new Mi()), r = Qi.degToRad(this.camera.fov), o = 2 * Math.atan(Math.tan(r / 2) * this.camera.aspect), a = s.radius / Math.sin(Math.min(r, o) / 2) * 0.98, l = String(this.options.cameraPreset || "isometric"), c = (Kc[l] || Kc.isometric).clone().normalize();
    this.moveCamera(n.clone().add(c.multiplyScalar(a)), n, e);
  }
  /** Applies a camera-preset change made while the 3D scene remains mounted. */
  setCameraPreset(e) {
    this.options.cameraPreset = e || "isometric", this.selection?.enclosureId || this.resetView(!0);
  }
  fitDistance(e, t, n) {
    if (!this.camera) return 1;
    const s = Qi.degToRad(this.camera.fov), r = t / 2 / Math.tan(s / 2), o = e / 2 / (Math.tan(s / 2) * this.camera.aspect);
    return Math.max(r, o) * n;
  }
  moveCamera(e, t, n) {
    if (!(!this.camera || !this.controls)) {
      if (this.userMoved = !1, !n) {
        this.tween = null, this.camera.position.copy(e), this.controls.target.copy(t), this.controls.update(), this.requestRender();
        return;
      }
      this.tween = {
        fromPosition: this.camera.position.clone(),
        toPosition: e,
        fromTarget: this.controls.target.clone(),
        toTarget: t,
        start: performance.now(),
        duration: 750
      }, this.requestRender();
    }
  }
  resize() {
    if (!this.renderer || !this.camera) return;
    const { width: e, height: t } = this.size();
    this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), this.renderer.setSize(e, t), this.userMoved || this.focus(this.selection, this.face, !!this.tween), this.requestRender();
  }
  destroy() {
    if (this.animFrameId !== null && cancelAnimationFrame(this.animFrameId), this.animFrameId = null, this.listeners?.abort(), this.listeners = null, this.controls?.removeEventListener("change", this.requestRender), this.controls?.dispose(), this.controls = null, this.rack?.dispose(), this.rack = null, this.floor) {
      this.floor.geometry.dispose();
      const e = this.floor.material;
      e.map?.dispose(), e.dispose(), this.floor = null;
    }
    this.keyLight?.shadow.map?.dispose(), this.keyLight = null, this.environment?.dispose(), this.environment = null, this.scene = null, this.camera = null, this.tween = null, this.hovered = null, this.signature = "", this.renderer && (this.renderer.dispose(), this.renderer.forceContextLoss(), this.renderer.domElement.remove(), this.renderer = null);
  }
}
const Jh = { name: "NetApp ONTAP Card", description: "Enterprise Storage Monitoring Card", healthy: "Healthy", warning: "Warning", critical: "Critical", unknown: "Unknown", nodes: "Nodes", controllers: "Controllers", aggregates: "Aggregates", volumes: "Volumes", disks: "Disks", ports: "Ports", svms: "Storage VMs", shares: "CIFS Shares", capacity: "Capacity", used: "Used", total: "Total", free: "Available", iops: "IOPS", latency: "Latency", throughput: "Throughput", read: "Read", write: "Write", online: "Online", offline: "Offline" }, Qh = { switch_2d: "2D View", switch_3d: "3D Overview", physical: "Physical Hardware", logical: "Logical Topology", no_cluster_found: "No NetApp ONTAP Cluster detected. Check integration or entity_prefix.", webgl_unavailable: "WebGL unavailable – showing the 2D hardware view" }, ed = { cpu_load: "CPU Utilization", mem_load: "Memory Usage", temperature: "Temperature", efficiency: "Efficiency Ratio", active_alerts: "Active Alerts" }, td = { general: "General Settings", title: "Title", mode: "Render Mode", cluster_name: "Cluster Filter", entity_prefix: "Entity Prefix", topology_sensor: "Topology Sensor Entity ID", cluster_health: "Cluster Health Entity ID", disk_overview: "Disk Count Entity ID", performance_iops: "IOPS Entity ID", performance_latency: "Latency Entity ID", performance_throughput: "Throughput Entity ID", auto_discovery: "Dynamic Entity Auto-Discovery", layers: "Visible Layers", show_header: "Show Header", show_topology: "Show Topology Browser", show_performance: "Show Performance Gauges", show_capacity: "Show Capacity Bars", show_health: "Show Health & Component Glow", show_network: "Show Network Ports", show_alerts: "Show EMS Alerts Banner", rendering_3d: "3D View Options", camera_preset: "Camera Angle Preset", hardware: "Physical Hardware", rack_units: "Rack height (U)", rack_units_hint: "Empty = smallest standard rack that fits the detected hardware", internal_shelf: "Internal shelf ID (stack.shelf)", internal_shelf_hint: "Shelf ID of the disks inside the controller chassis, e.g. 1.0", yaml_hint: "rack_positions and shelf_models can be set in YAML. Enclosure IDs are shown in the hardware detail panel." }, nd = { rack: "Rack", rack_title: "Rack elevation · front", layout_automatic: "Automatic layout – rack positions are not reported by ONTAP", layout_configured: "Rack positions from card configuration", layout_mixed: "Partly configured rack positions; others placed automatically", back: "Back", back_to_rack: "Back to rack", front: "Front", rear: "Rear", reset_view: "Reset view", hint_3d: "Drag to rotate · Scroll to zoom · Right-drag to pan · Click hardware to inspect", hint_2d: "Click hardware to inspect", controller_chassis: "Controller chassis", disk_shelf: "Disk shelf", unidentified_controller: "Unidentified controller chassis", unidentified_shelf: "Unidentified disk shelf", unverified_model: "{model} (no verified definition)", identification_reported: "Model reported by ONTAP", identification_configured: "Model from card configuration", identification_unidentified: "Model not identified – generic representation", enclosure_id: "Enclosure ID", rack_position: "Rack position", position_automatic: "automatic, not the physical position", position_configured: "configured", height: "Height", height_placeholder: "placeholder, height not verified", bays: "Drive bays", bays_reported_only: "{count} reported bay positions (model bay count unknown)", disks_reported: "Individual disk records", shelf_disk_count: "Reported shelf disk count", shelf: "Shelf", shelf_id: "Shelf ID", module_type: "Module type", serial: "Serial number", state: "State", model: "Model", vendor: "Vendor", firmware: "Firmware", type: "Type", class: "Class", container: "Container", aggregate: "Aggregate", owner: "Owner node", home_node: "Home node", location_source: "Location source", location_reported: "reported by ONTAP", location_disk_name: "derived from disk name", capacity: "Capacity", rpm: "RPM", system_id: "System ID", version: "Version", uptime: "Uptime", ha_partner: "HA partner", takeover: "Takeover", giveback: "Giveback", location: "Location", over_temperature: "Temperature status", failed_fans: "Failed fans", failed_psus: "Failed power supplies", nvram_battery: "NVRAM battery", service_processor: "Service processor", frus: "Field-replaceable units", speed: "Speed", mtu: "MTU", mac: "MAC address", broadcast_domain: "Broadcast domain", port_type: "Port type", ports_schematic: "Port positions are schematic – ONTAP does not report physical port locations", bay: "Bay", bay_occupied: "Bay occupied", disk: "Disk", drawer: "Drawer", no_disk_in_bay: "Empty bay", disk_no_telemetry: "Bay occupied – no individual disk details reported", bay_assignment_unknown: "Occupancy is unknown for bays without sufficient shelf or disk data", module_no_telemetry: "The integration reports no telemetry for this module", evidence: "How this was determined", not_verified: "Not verified for this model", sources: "Sources", schematic_bays: "Bay arrangement is schematic – not verified for this model", schematic_rear: "Rear module positions are schematic – not verified for this model", documented_rear: "Rear module arrangement follows NetApp documentation; module proportions are approximate", rear_unverified: "Rear layout not verified", no_disk_locations: "No disk locations reported", bay_layout_unknown: "Bay layout unknown", unplaced_disks: "Disks without a confirmed enclosure", internal_unassigned: "Internal shelf {shelf} could not be matched to a single controller chassis", physical_location_not_reported: "Physical location not reported", disk_inventory_not_reported: "Disk inventory not reported by the integration (requires the advanced/all detail level)", enclosures: "Detected enclosures", no_enclosures: "No hardware enclosures detected", legend: "Legend", disk_states: { present: "In use", spare: "Spare", transitional: "Transitional", degraded: "Degraded", broken: "Broken", unknown: "Unknown" }, legend_empty: "Empty bay", legend_unknown_bay: "Occupancy unknown", warnings: { "position-invalid": "Configured rack position for {id} is invalid; placed automatically", "position-overlap": "Configured rack position for {id} overlaps another enclosure; placed automatically", "rack-too-small": "Configured rack_units is smaller than the installed hardware; rack enlarged" }, evidence_codes: { "model-reported": "Model {model} reported by ONTAP", "model-configured": "Model {model} set in card configuration (shelf_models)", "model-not-in-registry": "Model {model} has no verified hardware definition; generic representation shown", "model-not-reported": "Model not reported; generic representation shown", "ha-pair-reported": "HA pair reported by ONTAP: {nodes}", "ha-pair-inferred": "HA partners not reported; {nodes} shown in one chassis because this model houses both controllers", "ha-pairing-not-reported": "HA partner not reported; controller shown in its own chassis", "internal-shelf-reported": "Internal shelf {shelf} reported by ONTAP", "internal-shelf-configured": "Internal shelf {shelf} set in card configuration (internal_shelf)", "internal-shelf-documented": "Shelf {shelf} assumed internal based on NetApp's shelf 0 guidance", "internal-shelf-unknown": "Internal disks cannot be identified; set internal_shelf to map them", "shelf-reported": "Shelf {shelf} reported by ONTAP", "shelf-from-disk-names": "Shelf {shelf} derived from disk names (stack.shelf.bay)", "bays-out-of-range": "{count} disk record(s) have conflicting or out-of-range bay locations", "controller-slots-not-reported": "Controller slots are not reported; nodes are assigned to slots in name order" } }, Uv = {
  common: Jh,
  views: Qh,
  metrics: ed,
  editor: td,
  hardware: nd
}, Nv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  common: Jh,
  default: Uv,
  editor: td,
  hardware: nd,
  metrics: ed,
  views: Qh
}, Symbol.toStringTag, { value: "Module" })), id = { name: "NetApp ONTAP Karte", description: "Enterprise Storage Monitoring Karte", healthy: "Fehlerfrei", warning: "Warnung", critical: "Kritisch", unknown: "Unbekannt", nodes: "Knoten", controllers: "Controller", aggregates: "Aggregate", volumes: "Volumes", disks: "Festplatten", ports: "Ports", svms: "Storage VMs", shares: "CIFS Freigaben", capacity: "Kapazität", used: "Belegt", total: "Gesamt", free: "Verfügbar", iops: "IOPS", latency: "Latenz", throughput: "Durchsatz", read: "Lesen", write: "Schreiben", online: "Online", offline: "Offline" }, sd = { switch_2d: "2D Rack Ansicht", switch_3d: "3D-Übersicht", physical: "Physische Ansicht", logical: "Logische Topologie", no_cluster_found: "Kein NetApp ONTAP Cluster gefunden. Bitte Integration prüfen.", webgl_unavailable: "WebGL nicht verfügbar – 2D-Hardwareansicht wird angezeigt" }, rd = { cpu_load: "CPU Auslastung", mem_load: "Speicherauslastung", temperature: "Temperatur", efficiency: "Effizienzrate", active_alerts: "Aktive Warnungen" }, od = { general: "Allgemeine Einstellungen", title: "Titel", mode: "Render-Modus", cluster_name: "Cluster Filter", entity_prefix: "Entitäts-Präfix", topology_sensor: "Entitäts-ID des Topologie-Sensors", cluster_health: "Entitäts-ID für Cluster-Status", disk_overview: "Entitäts-ID für Festplattenanzahl", performance_iops: "Entitäts-ID für IOPS", performance_latency: "Entitäts-ID für Latenz", performance_throughput: "Entitäts-ID für Durchsatz", auto_discovery: "Automatische Entitätserkennung", layers: "Sichtbare Ebenen", show_header: "Kopfzeile anzeigen", show_topology: "Topologie-Browser anzeigen", show_performance: "Performance-Metriken anzeigen", show_capacity: "Kapazitätsbalken anzeigen", show_health: "Status & Hardware-Leuchten anzeigen", show_network: "Netzwerk-Ports anzeigen", show_alerts: "EMS-Warnungsbanner anzeigen", rendering_3d: "3D-Ansichtsoptionen", camera_preset: "Kamera-Voreinstellung", hardware: "Physische Hardware", rack_units: "Rackhöhe (HE)", rack_units_hint: "Leer = kleinstes Standardrack, das die erkannte Hardware aufnimmt", internal_shelf: "Interne Shelf-ID (stack.shelf)", internal_shelf_hint: "Shelf-ID der Festplatten im Controller-Gehäuse, z. B. 1.0", yaml_hint: "rack_positions und shelf_models können in YAML gesetzt werden. Die Gehäuse-IDs stehen im Hardware-Detailbereich." }, ad = { rack: "Rack", rack_title: "Rackansicht · Vorderseite", layout_automatic: "Automatische Anordnung – ONTAP meldet keine Rackpositionen", layout_configured: "Rackpositionen aus der Kartenkonfiguration", layout_mixed: "Teilweise konfigurierte Rackpositionen; übrige automatisch angeordnet", back: "Zurück", back_to_rack: "Zurück zum Rack", front: "Vorderseite", rear: "Rückseite", reset_view: "Ansicht zurücksetzen", hint_3d: "Ziehen zum Drehen · Scrollen zum Zoomen · Rechts ziehen zum Verschieben · Hardware anklicken", hint_2d: "Hardware zum Prüfen anklicken", controller_chassis: "Controller-Gehäuse", disk_shelf: "Disk-Shelf", unidentified_controller: "Nicht identifiziertes Controller-Gehäuse", unidentified_shelf: "Nicht identifiziertes Disk-Shelf", unverified_model: "{model} (keine verifizierte Definition)", identification_reported: "Modell von ONTAP gemeldet", identification_configured: "Modell aus der Kartenkonfiguration", identification_unidentified: "Modell nicht identifiziert – generische Darstellung", enclosure_id: "Gehäuse-ID", rack_position: "Rackposition", position_automatic: "automatisch, nicht die physische Position", position_configured: "konfiguriert", height: "Höhe", height_placeholder: "Platzhalter, Höhe nicht verifiziert", bays: "Laufwerksschächte", bays_reported_only: "{count} gemeldete Schachtpositionen (Schachtanzahl des Modells unbekannt)", disks_reported: "Einzelne Festplattenmeldungen", shelf_disk_count: "Gemeldete Festplattenanzahl im Shelf", shelf: "Shelf", shelf_id: "Shelf-ID", module_type: "Modultyp", serial: "Seriennummer", state: "Status", model: "Modell", vendor: "Hersteller", firmware: "Firmware", type: "Typ", class: "Klasse", container: "Container", aggregate: "Aggregat", owner: "Besitzer-Knoten", home_node: "Home-Knoten", location_source: "Herkunft der Position", location_reported: "von ONTAP gemeldet", location_disk_name: "aus dem Festplattennamen abgeleitet", capacity: "Kapazität", rpm: "U/min", system_id: "System-ID", version: "Version", uptime: "Laufzeit", ha_partner: "HA-Partner", takeover: "Takeover", giveback: "Giveback", location: "Standort", over_temperature: "Temperaturstatus", failed_fans: "Ausgefallene Lüfter", failed_psus: "Ausgefallene Netzteile", nvram_battery: "NVRAM-Batterie", service_processor: "Service-Prozessor", frus: "Austauschbare Einheiten (FRU)", speed: "Geschwindigkeit", mtu: "MTU", mac: "MAC-Adresse", broadcast_domain: "Broadcast-Domäne", port_type: "Port-Typ", ports_schematic: "Portpositionen sind schematisch – ONTAP meldet keine physischen Portpositionen", bay: "Schacht", bay_occupied: "Schacht belegt", disk: "Festplatte", drawer: "Schublade", no_disk_in_bay: "Leerer Schacht", disk_no_telemetry: "Schacht belegt – keine Details zur Festplatte gemeldet", bay_assignment_unknown: "Ohne ausreichende Shelf- oder Festplattendaten bleibt die Schachtbelegung unbekannt", module_no_telemetry: "Die Integration meldet keine Telemetrie für dieses Modul", evidence: "Herkunft der Angaben", not_verified: "Für dieses Modell nicht verifiziert", sources: "Quellen", schematic_bays: "Schachtanordnung ist schematisch – für dieses Modell nicht verifiziert", schematic_rear: "Positionen der rückseitigen Module sind schematisch – für dieses Modell nicht verifiziert", documented_rear: "Anordnung der rückseitigen Module laut NetApp-Dokumentation; Modulproportionen sind angenähert", rear_unverified: "Rückseite nicht verifiziert", no_disk_locations: "Keine Laufwerkspositionen gemeldet", bay_layout_unknown: "Schachtanordnung unbekannt", unplaced_disks: "Festplatten ohne eindeutige Gehäusezuordnung", internal_unassigned: "Internes Shelf {shelf} konnte keinem einzelnen Controller-Gehäuse zugeordnet werden", physical_location_not_reported: "Physische Position nicht gemeldet", disk_inventory_not_reported: "Festplatteninventar wird von der Integration nicht gemeldet (erfordert die Detailstufe advanced/all)", enclosures: "Erkannte Gehäuse", no_enclosures: "Keine Hardware-Gehäuse erkannt", legend: "Legende", disk_states: { present: "In Verwendung", spare: "Spare", transitional: "Im Übergang", degraded: "Beeinträchtigt", broken: "Defekt", unknown: "Unbekannt" }, legend_empty: "Leerer Schacht", legend_unknown_bay: "Belegung unbekannt", warnings: { "position-invalid": "Konfigurierte Rackposition für {id} ist ungültig; automatisch angeordnet", "position-overlap": "Konfigurierte Rackposition für {id} überschneidet sich mit einem anderen Gehäuse; automatisch angeordnet", "rack-too-small": "Konfiguriertes rack_units ist kleiner als die installierte Hardware; Rack vergrößert" }, evidence_codes: { "model-reported": "Modell {model} von ONTAP gemeldet", "model-configured": "Modell {model} aus der Kartenkonfiguration (shelf_models)", "model-not-in-registry": "Für Modell {model} gibt es keine verifizierte Hardwaredefinition; generische Darstellung", "model-not-reported": "Modell nicht gemeldet; generische Darstellung", "ha-pair-reported": "HA-Paar von ONTAP gemeldet: {nodes}", "ha-pair-inferred": "HA-Partner nicht gemeldet; {nodes} in einem Gehäuse dargestellt, da dieses Modell beide Controller enthält", "ha-pairing-not-reported": "HA-Partner nicht gemeldet; Controller in eigenem Gehäuse dargestellt", "internal-shelf-reported": "Internes Shelf {shelf} von ONTAP gemeldet", "internal-shelf-configured": "Internes Shelf {shelf} aus der Kartenkonfiguration (internal_shelf)", "internal-shelf-documented": "Shelf {shelf} gemäß NetApps Empfehlung für Shelf 0 als intern angenommen", "internal-shelf-unknown": "Interne Festplatten nicht identifizierbar; internal_shelf setzen, um sie zuzuordnen", "shelf-reported": "Shelf {shelf} von ONTAP gemeldet", "shelf-from-disk-names": "Shelf {shelf} aus Festplattennamen abgeleitet (stack.shelf.bay)", "bays-out-of-range": "{count} Festplattenmeldungen mit widersprüchlichen oder ungültigen Schachtpositionen", "controller-slots-not-reported": "Controller-Steckplätze werden nicht gemeldet; Knoten werden den Steckplätzen in Namensreihenfolge zugeordnet" } }, kv = {
  common: id,
  views: sd,
  metrics: rd,
  editor: od,
  hardware: ad
}, Fv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  common: id,
  default: kv,
  editor: od,
  hardware: ad,
  metrics: rd,
  views: sd
}, Symbol.toStringTag, { value: "Module" })), No = {
  en: Nv,
  de: Fv
};
function Ce(i, e = "", t = "", n = "en") {
  const s = n.startsWith("de") ? "de" : "en", r = i.split(".");
  let o = No[s] || No.en;
  for (const l of r)
    if (o && o[l] !== void 0)
      o = o[l];
    else {
      o = void 0;
      break;
    }
  if (o === void 0 && s !== "en") {
    o = No.en;
    for (const l of r)
      if (o && o[l] !== void 0)
        o = o[l];
      else {
        o = void 0;
        break;
      }
  }
  let a = typeof o == "string" ? o : i;
  return e !== "" && t !== "" && (a = a.replace(e, t)), a;
}
function ld(i, e = "en", t = {}) {
  return Ce(i, "", "", e).replace(
    /\{(\w+)\}/g,
    (n, s) => t[s] === void 0 ? n : String(t[s])
  );
}
function Ov(i, e) {
  const t = e.kind === "back" ? i.querySelector("[data-hardware-back]") : Array.from(i.querySelectorAll("g.enclosure[role='button'][data-enclosure-id]")).find(
    (n) => n.getAttribute("data-enclosure-id") === e.enclosureId
  );
  return t ? (t.focus(), !0) : !1;
}
const ne = (i, e, t) => ld(`hardware.${i}`, e, t);
function Gn(i, e) {
  return i.spec ? i.spec.displayName : i.model ? ne("unverified_model", e, { model: i.model }) : ne(i.kind === "controller-chassis" ? "unidentified_controller" : "unidentified_shelf", e);
}
function cd(i) {
  if (!i) return "—";
  const e = i.bottomU + i.heightU - 1;
  return i.heightU > 1 ? `U${i.bottomU}–U${e}` : `U${i.bottomU}`;
}
function hd(i, e, t) {
  const n = ne(i.kind === "controller-chassis" ? "controller_chassis" : "disk_shelf", t), s = i.kind === "controller-chassis" ? i.nodes.map((r) => r.name).join(", ") : `${ne("shelf", t)} ${i.shelfIds.join(", ")}`;
  return [cd(e), n, s].filter(Boolean).join(" · ");
}
function Qc(i, e, t) {
  const n = [];
  if (e === "front")
    (i.spec ? !i.spec.bays.grid || !!i.spec.bays.drawers : i.bays.length > 0) && n.push(ne("schematic_bays", t)), i.bays.some((r) => r.occupancy === "unknown") && n.push(ne("bay_assignment_unknown", t));
  else {
    const s = Bs(i.spec, i.rackUnits);
    s.modules.length && n.push(ne(s.arrangementVerified ? "documented_rear" : "schematic_rear", t)), i.kind === "controller-chassis" && i.nodes.length && n.push(ne("ports_schematic", t));
  }
  return n;
}
function Bv(i, e) {
  return i.evidence.map((t) => ne(`evidence_codes.${t.code}`, e, t.params));
}
function zv(i, e, t) {
  if (!t) return Ye;
  const n = Ce(i === "healthy" ? "common.healthy" : i === "degraded" ? "common.warning" : i === "error" ? "common.critical" : "common.unknown", "", "", e);
  return ge`<span class="chip" style="--chip-color:${Tn[i]}"><span class="dot"></span>${n}</span>`;
}
function Gr(i) {
  const e = i.filter(([, t]) => t != null && t !== "");
  return ge`<dl class="facts">${e.map(([t, n]) => ge`<dt>${t}</dt><dd>${n}</dd>`)}</dl>`;
}
function Hv(i) {
  if (i === void 0) return;
  const e = Math.floor(i / 86400), t = Math.floor(i % 86400 / 3600);
  return e ? `${e} d ${t} h` : `${t} h ${Math.floor(i % 3600 / 60)} min`;
}
function eh(i) {
  return i === void 0 ? void 0 : `${i}%`;
}
function $r(i) {
  const e = [...i.nodes].sort((t, n) => t.name.localeCompare(n.name));
  return Bs(i.spec, i.rackUnits).modules.filter((t) => t.kind === "controller").map((t, n) => ({ moduleId: `controller:${t.id}`, node: e[n] })).filter((t) => !!t.node);
}
function dd(i, e) {
  const t = i.controller;
  return Gr([
    [ne("model", e), i.model],
    [ne("serial", e), i.serial_number],
    [ne("system_id", e), i.system_id],
    [ne("version", e), i.version],
    [ne("state", e), i.operational_state],
    [ne("uptime", e), Hv(i.uptime_seconds)],
    [Ce("metrics.cpu_load", "", "", e), eh(i.cpu_percent)],
    [Ce("metrics.mem_load", "", "", e), eh(i.memory_used_percent)],
    [Ce("metrics.temperature", "", "", e), i.temperature_c === void 0 ? void 0 : `${i.temperature_c} °C`],
    [ne("ha_partner", e), i.ha_partner_names?.join(", ")],
    [ne("takeover", e), i.takeover_state],
    [ne("giveback", e), i.giveback_state],
    [ne("location", e), i.location],
    [ne("over_temperature", e), t?.over_temperature],
    [ne("failed_fans", e), t?.failed_fan_count === void 0 ? void 0 : `${t.failed_fan_count}${t.failed_fan_message ? ` – ${t.failed_fan_message}` : ""}`],
    [ne("failed_psus", e), t?.failed_power_supply_count === void 0 ? void 0 : `${t.failed_power_supply_count}${t.failed_power_supply_message ? ` – ${t.failed_power_supply_message}` : ""}`],
    [ne("nvram_battery", e), t?.nvram_battery_state],
    [ne("service_processor", e), t?.service_processor_state],
    [ne("frus", e), t?.frus?.length ? t.frus.map((n) => [n.id, n.type, n.state].filter(Boolean).join(" · ")).join("; ") : void 0]
  ]);
}
function Vv(i, e) {
  const t = i.location;
  return [
    [ne("disk", e), i.name],
    [ne("state", e), i.raw_state ?? i.state],
    [ne("type", e), i.type],
    [ne("class", e), i.class],
    [ne("container", e), i.container_type],
    [ne("capacity", e), i.capacity_gb === void 0 ? void 0 : `${i.capacity_gb} GB`],
    [ne("model", e), i.model],
    [ne("vendor", e), i.vendor],
    [ne("serial", e), i.serial_number],
    [ne("firmware", e), i.firmware_version],
    [ne("rpm", e), i.rpm],
    [ne("aggregate", e), i.aggregate_names?.join(", ")],
    [ne("owner", e), i.node_name],
    [ne("home_node", e), i.home_node_name],
    [ne("location_source", e), t ? ne(t.source === "reported" ? "location_reported" : "location_disk_name", e) : void 0]
  ];
}
function Gv(i, e) {
  return Gr([
    [ne("state", e), i.state],
    [ne("type", e), i.type],
    [ne("port_type", e), i.port_type],
    [ne("speed", e), i.speed_gbps === void 0 ? void 0 : `${i.speed_gbps} Gbps`],
    [ne("mtu", e), i.mtu],
    [ne("mac", e), i.mac_address],
    [ne("broadcast_domain", e), i.broadcast_domain],
    [ne("owner", e), i.node_name]
  ]);
}
function $v(i, e) {
  const t = i.bays.map((r) => r.disk).filter((r) => !!r).concat(i.unmappedDisks);
  if (!t.length) return;
  const n = /* @__PURE__ */ new Map();
  t.forEach((r) => n.set(r.state, (n.get(r.state) || 0) + 1));
  const s = [...n.entries()].map(([r, o]) => `${o} ${ne(`disk_states.${r}`, e)}`);
  return `${t.length} (${s.join(", ")})`;
}
function Wv(i, e) {
  if (!e) return ge``;
  const t = ["present", "spare", "transitional", "degraded", "broken", "unknown"];
  return ge`
    <div class="legend" aria-label=${ne("legend", i)}>
      ${t.map((n) => ge`<span><i style="background:${Fr[n]}"></i>${ne(`disk_states.${n}`, i)}</span>`)}
      <span><i class="empty"></i>${ne("legend_empty", i)}</span>
      <span><i class="unknown"></i>${ne("legend_unknown_bay", i)}</span>
    </div>
  `;
}
function ud(i) {
  const { lang: e, inventory: t, rack: n } = i, s = (r) => n.placements.find((o) => o.enclosureId === r);
  return ge`
    <div class="hardware-panel">
      <div class="panel-heading">${ne("enclosures", e)}</div>
      ${t.enclosures.length ? ge`<div class="enclosure-list">
            ${[...t.enclosures].sort((r, o) => (s(o.id)?.bottomU ?? 0) - (s(r.id)?.bottomU ?? 0)).map((r) => ge`
                <button class="enclosure-item" @click=${() => i.select({ enclosureId: r.id })}>
                  <span class="enclosure-dot" style="background:${i.showHealth ? Tn[r.health] : Tn.unknown}"></span>
                  <span class="enclosure-text">
                    <strong>${Gn(r, e)}</strong>
                    <small>${hd(r, s(r.id), e)}</small>
                  </span>
                  <span class="enclosure-chevron">›</span>
                </button>
              `)}
          </div>` : ge`<div class="panel-note">${ne("no_enclosures", e)}</div>`}
      ${n.warnings.map((r) => ge`<div class="panel-warning">${ne(`warnings.${r.code}`, e, { id: r.enclosureId ?? "" })}</div>`)}
      ${t.unassignedInternalShelves.map((r) => ge`<div class="panel-warning">${ne("internal_unassigned", e, { shelf: r })}</div>`)}
      ${t.diskInventoryReported ? Ye : ge`<div class="panel-note">${ne("disk_inventory_not_reported", e)}</div>`}
      ${t.unplacedDisks.length ? ge`
            <details class="unplaced">
              <summary>${ne("unplaced_disks", e)} (${t.unplacedDisks.length})</summary>
              <ul>
                ${t.unplacedDisks.map((r) => ge`
                  <li>
                    <span class="enclosure-dot" style="background:${i.showHealth ? Fr[r.state] : Tn.unknown}"></span>
                    <span>${r.name}</span>
                    <small>${[r.raw_state ?? r.state, r.type, r.node_name, r.location?.shelf ?? ne("physical_location_not_reported", e)].filter(Boolean).join(" · ")}</small>
                  </li>
                `)}
              </ul>
            </details>
          ` : Ye}
    </div>
  `;
}
function Xv(i, e) {
  const { lang: t } = i, n = i.rack.placements.find((l) => l.enclosureId === e.id), s = e.spec, r = s ? `${s.bays.count}${s.bays.formFactor ? ` × ${s.bays.formFactor}"` : ""}${s.bays.drawers ? ` (${s.bays.drawers.count} × ${s.bays.drawers.slotsPerDrawer})` : ""}` : e.bays.length ? ne("bays_reported_only", t, { count: e.bays.length }) : void 0, o = e.shelf, a = $r(e);
  return ge`
    ${Gr([
    [ne("enclosure_id", t), ge`<code>${e.id}</code>`],
    [ne("rack_position", t), n ? `${cd(n)} (${ne(n.source === "configured" ? "position_configured" : "position_automatic", t)})` : void 0],
    [ne("height", t), `${e.rackUnits}U${e.rackUnitsVerified ? "" : ` (${ne("height_placeholder", t)})`}`],
    [ne("bays", t), r],
    [ne("shelf_disk_count", t), o?.disk_count],
    [ne("disks_reported", t), $v(e, t)],
    [ne("shelf_id", t), e.shelfIds.join(", ") || void 0],
    [ne("module_type", t), o?.module_type],
    [ne("serial", t), o?.serial_number],
    [ne("state", t), o?.raw_state]
  ])}
    ${e.nodes.length ? ge`
          <div class="panel-subheading">${Ce("common.controllers", "", "", t)}</div>
          <div class="enclosure-list">
            ${[...e.nodes].sort((l, c) => l.name.localeCompare(c.name)).map((l) => {
    const c = a.find((h) => h.node === l);
    return c ? ge`
                <button class="enclosure-item" @click=${() => i.select({ enclosureId: e.id, moduleId: c.moduleId })}>
                  <span class="enclosure-dot" style="background:${i.showHealth ? Tn[l.state] : Tn.unknown}"></span>
                  <span class="enclosure-text">
                    <strong>${l.name}</strong>
                    <small>${[l.model, l.operational_state, l.version].filter(Boolean).join(" · ")}</small>
                  </span>
                  <span class="enclosure-chevron">›</span>
                </button>
              ` : ge`<details><summary>${l.name}</summary>${dd(l, t)}</details>`;
  })}
          </div>
        ` : Ye}
    ${Yv(e, t)}
  `;
}
function Yv(i, e) {
  const t = i.spec;
  return ge`
    <div class="panel-subheading">${ne("evidence", e)}</div>
    <ul class="evidence">${Bv(i, e).map((n) => ge`<li>${n}</li>`)}</ul>
    ${t?.unverified.length ? ge`<div class="panel-subheading">${ne("not_verified", e)}</div>
          <ul class="evidence muted">${t.unverified.map((n) => ge`<li>${n}</li>`)}</ul>` : Ye}
    ${t?.sources.length ? ge`<div class="panel-subheading">${ne("sources", e)}</div>
          <ul class="sources">${t.sources.map((n) => ge`<li><a href=${n.url} target="_blank" rel="noopener noreferrer">${n.title}</a></li>`)}</ul>` : Ye}
  `;
}
function qv(i, e, t) {
  const { lang: n } = i, s = e.bays.find((a) => a.bay === t), r = s?.disk?.location?.drawer, o = s?.occupancy === "empty" ? "no_disk_in_bay" : s?.occupancy === "occupied" ? "disk_no_telemetry" : "legend_unknown_bay";
  return ge`
    ${Gr([
    [ne("bay", n), t],
    [ne("drawer", n), r],
    [ne("shelf_id", n), s?.disk?.location?.shelf ?? (e.shelfIds.join(", ") || void 0)],
    ...s?.disk ? Vv(s.disk, n) : []
  ])}
    ${s?.disk ? Ye : ge`<div class="panel-note">${ne(o, n)}</div>`}
  `;
}
function jv(i, e, t) {
  const { lang: n } = i;
  if (t.startsWith("port:")) {
    const r = i.ports.find((o) => `port:${o.uuid}` === t);
    return r ? ge`${Gv(r, n)}<div class="panel-note">${ne("ports_schematic", n)}</div>` : ge`<div class="panel-note">—</div>`;
  }
  const s = $r(e).find((r) => r.moduleId === t);
  if (s) {
    const r = i.showNetwork ? i.ports.filter((o) => o.node_name?.toLowerCase() === s.node.name.toLowerCase()).sort((o, a) => o.name.localeCompare(a.name, void 0, { numeric: !0 })) : [];
    return ge`
      ${dd(s.node, n)}
      ${r.length ? ge`
            <div class="panel-subheading">${Ce("common.ports", "", "", n)}</div>
            <div class="port-grid">
              ${r.map((o) => ge`
                <button class="port-chip" @click=${() => i.select({ enclosureId: e.id, moduleId: `port:${o.uuid}` })}>
                  <span class="enclosure-dot" style="background:${i.showHealth ? Pr[o.state] : Tn.unknown}"></span>
                  ${o.name}<small>${o.speed_gbps === void 0 ? o.state : `${o.speed_gbps} Gbps`}</small>
                </button>
              `)}
            </div>
            <div class="panel-note">${ne("ports_schematic", n)}</div>
          ` : Ye}
      ${e.evidence.some((o) => o.code === "controller-slots-not-reported") ? ge`<div class="panel-note">${ne("evidence_codes.controller-slots-not-reported", n)}</div>` : Ye}
    `;
  }
  return ge`<div class="panel-note">${ne("module_no_telemetry", n)}</div>`;
}
function fd(i, e) {
  const t = i.selection;
  if (!t) return Gn(e, i.lang);
  if (t.bay !== void 0) return `${ne("bay", i.lang)} ${t.bay}`;
  if (t.moduleId) {
    if (t.moduleId.startsWith("port:"))
      return i.ports.find((r) => `port:${r.uuid}` === t.moduleId)?.name ?? t.moduleId;
    const n = Bs(e.spec, e.rackUnits).modules.find((r) => `${r.kind}:${r.id}` === t.moduleId), s = $r(e).find((r) => r.moduleId === t.moduleId)?.node;
    return [n?.label ?? t.moduleId, s?.name].filter(Boolean).join(" · ");
  }
  return Gn(e, i.lang);
}
function Kv(i) {
  const e = i.selection, t = e ? i.inventory.enclosures.find((o) => o.id === e.enclosureId) : void 0;
  if (!e || !t) return ud(i);
  const { lang: n } = i, s = e.bay !== void 0 || e.moduleId !== void 0, r = e.bay !== void 0 ? void 0 : e.moduleId?.startsWith("controller:") ? $r(t).find((o) => o.moduleId === e.moduleId)?.node.state : s ? void 0 : t.health;
  return ge`
    <div class="hardware-panel">
      <div class="detail-header">
        <div>
          <div class="detail-title">${fd(i, t)}</div>
          <div class="detail-sub">
            ${s ? Gn(t, n) : ne(t.kind === "controller-chassis" ? "controller_chassis" : "disk_shelf", n)}
            · ${ne(`identification_${t.identification}`, n)}
          </div>
        </div>
        ${r ? zv(r, n, i.showHealth) : Ye}
      </div>
      ${e.bay !== void 0 ? qv(i, t, e.bay) : e.moduleId ? jv(i, t, e.moduleId) : Xv(i, t)}
    </div>
  `;
}
const Zv = nh`
  :host {
    --ontap-primary: #0284c7;
    --ontap-primary-dark: #0369a1;
    --ontap-accent: #38bdf8;
    --ontap-bg-dark: #090d16;
    --ontap-bg-card: var(--ha-card-background, var(--card-background-color, #0f172a));
    --ontap-border: var(--divider-color, rgba(56, 189, 248, 0.2));
    --ontap-border-glow: rgba(56, 189, 248, 0.4);
    --ontap-healthy: #10b981;
    --ontap-warning: #f59e0b;
    --ontap-critical: #ef4444;
    --ontap-text-main: var(--primary-text-color, #f8fafc);
    --ontap-text-muted: var(--secondary-text-color, #94a3b8);
    --ontap-font: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: block;
  }

  ha-card {
    position: relative;
    overflow: hidden;
    background: var(--ontap-bg-card);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--ontap-border);
    border-radius: 16px;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05);
    color: var(--ontap-text-main);
    font-family: var(--ontap-font);
    transition: all 0.3s ease;
  }

  .card-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
    padding: 16px;
    gap: 16px;
  }

  /* Header styles */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 12px;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .netapp-logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
    color: white;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: -0.5px;
  }

  .cluster-meta {
    display: flex;
    flex-direction: column;
  }

  .cluster-title {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: var(--ontap-text-main);
    margin: 0;
  }

  .cluster-sub {
    font-size: 11px;
    color: var(--ontap-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-weight: 500;
  }

  .header-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .health-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .health-pill.healthy {
    background: rgba(16, 185, 129, 0.15);
    color: var(--ontap-healthy);
    border: 1px solid rgba(16, 185, 129, 0.3);
  }

  .health-pill.critical {
    background: rgba(239, 68, 68, 0.15);
    color: var(--ontap-critical);
    border: 1px solid rgba(239, 68, 68, 0.3);
  }

  .health-pill.unknown {
    background: rgba(148, 163, 184, 0.12);
    color: var(--ontap-text-muted);
    border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.25));
  }

  .health-pill.unknown .pulse-dot {
    animation: none;
    box-shadow: none;
  }

  .pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 8px currentColor;
    animation: pulseGlow 2s infinite ease-in-out;
  }

  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }

  .mode-switch-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--ontap-text-main);
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .mode-switch-btn:hover {
    background: rgba(56, 189, 248, 0.2);
    border-color: var(--ontap-accent);
  }

  /* Metric KPI Grid */
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
  }

  .metric-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    overflow: hidden;
  }

  .metric-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--ontap-accent), transparent);
    opacity: 0.4;
  }

  .metric-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--ontap-text-muted);
    font-weight: 600;
  }

  .metric-value {
    font-size: 19px;
    font-weight: 700;
    color: var(--ontap-text-main);
    letter-spacing: -0.3px;
  }

  .metric-sub {
    font-size: 10px;
    color: var(--ontap-text-muted);
    display: flex;
    justify-content: space-between;
  }

  /* Physical hardware section */
  .hardware-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
    container-type: inline-size;
  }

  .viewport-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    min-height: 32px;
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
    font-size: 13px;
    min-width: 0;
  }

  .crumb {
    background: none;
    border: 0;
    padding: 4px 6px;
    border-radius: 6px;
    color: var(--ontap-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  button.crumb:hover,
  button.crumb:focus-visible {
    background: rgba(56, 189, 248, 0.12);
    outline: none;
  }

  .crumb.current {
    color: var(--ontap-text-main);
    cursor: default;
  }

  .crumb-sep {
    color: var(--ontap-text-muted);
  }

  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .tool-btn,
  .segmented button {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--ontap-text-main);
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
  }

  .tool-btn:hover,
  .segmented button:hover {
    border-color: var(--ontap-accent);
  }

  .segmented {
    display: inline-flex;
  }

  .segmented button {
    border-radius: 0;
  }

  .segmented button:first-child {
    border-radius: 8px 0 0 8px;
  }

  .segmented button:last-child {
    border-radius: 0 8px 8px 0;
    border-left: 0;
  }

  .segmented button.active {
    background: rgba(56, 189, 248, 0.22);
    border-color: var(--ontap-accent);
    color: var(--ontap-text-main);
  }

  .viewport-wrapper {
    position: relative;
    width: 100%;
    border-radius: 12px;
    background:
      radial-gradient(ellipse at 50% 35%, rgba(56, 72, 96, 0.35), transparent 70%),
      var(--secondary-background-color, #060911);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .three-host {
    width: 100%;
    height: 480px;
    position: relative;
  }

  @container (max-width: 520px) {
    .three-host {
      height: 380px;
    }

    .mode-3d .viewport-hint {
      display: none;
    }
  }

  .viewport-canvas {
    width: 100%;
    height: 100%;
    display: block;
    cursor: grab;
    touch-action: none;
    outline: none;
  }

  .viewport-canvas:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ontap-accent);
  }

  .viewport-canvas:active {
    cursor: grabbing;
  }

  .svg-viewport {
    padding: 12px;
    display: flex;
    justify-content: center;
  }

  .svg-viewport svg {
    width: 100%;
    height: auto;
    display: block;
  }

  .svg-viewport svg.rack-svg {
    max-height: 560px;
  }

  .svg-viewport [role="button"] {
    cursor: pointer;
    outline: none;
  }

  .svg-viewport .enclosure:hover > rect:first-of-type,
  .svg-viewport .enclosure:focus-visible > rect:first-of-type {
    stroke: var(--ontap-accent);
  }

  .svg-viewport .drive-bay:hover rect:first-of-type,
  .svg-viewport .bay-empty:hover rect:first-of-type,
  .svg-viewport .bay-unknown:hover rect:first-of-type,
  .svg-viewport .rear-module:hover rect:first-of-type,
  .svg-viewport .port:hover rect:first-of-type,
  .svg-viewport [role="button"]:focus-visible rect:first-of-type {
    stroke: var(--ontap-accent);
    stroke-width: 1;
  }

  .svg-viewport .selected rect:first-of-type {
    stroke: #38bdf8;
    stroke-width: 1.6;
  }

  .viewport-caption {
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 8px;
    pointer-events: none;
    font-size: 11px;
  }

  .mode-2d .viewport-caption {
    position: static;
    padding: 0 12px 10px;
  }

  .layout-badge,
  .viewport-hint {
    background: rgba(15, 23, 42, 0.82);
    backdrop-filter: blur(8px);
    padding: 4px 9px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--ontap-text-muted);
  }

  .layout-badge.automatic,
  .layout-badge.mixed {
    color: #fbbf24;
    border-color: rgba(251, 191, 36, 0.35);
  }

  .viewport-hint {
    text-align: right;
  }

  .viewport-overlay {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.85);
    padding: 4px 10px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .legend i {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    display: inline-block;
  }

  .legend i.empty {
    background: #0b0d10;
    border: 1px solid #2b313a;
  }

  .legend i.unknown {
    background: repeating-linear-gradient(45deg, #1c2128 0 2px, #3a424d 2px 4px);
  }

  /* Hardware panel */
  .hardware-panel {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 12px;
  }

  .panel-heading,
  .panel-subheading {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--ontap-text-muted);
  }

  .panel-subheading {
    margin-top: 6px;
  }

  .enclosure-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .enclosure-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    text-align: left;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 8px;
    padding: 8px 10px;
    color: var(--ontap-text-main);
    font: inherit;
    cursor: pointer;
  }

  .enclosure-item:hover:not([disabled]),
  .enclosure-item:focus-visible {
    border-color: var(--ontap-accent);
    outline: none;
  }

  .enclosure-item[disabled] {
    cursor: default;
  }

  .enclosure-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex: none;
  }

  .enclosure-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    flex: 1;
  }

  .enclosure-text small,
  .unplaced small {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .enclosure-chevron {
    color: var(--ontap-text-muted);
    font-size: 16px;
  }

  .panel-note {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .panel-warning {
    color: #fbbf24;
    font-size: 11px;
  }

  .unplaced summary {
    cursor: pointer;
    color: var(--ontap-text-muted);
  }

  .unplaced ul {
    list-style: none;
    padding: 0;
    margin: 6px 0 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .unplaced li {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }

  .detail-title {
    font-size: 15px;
    font-weight: 700;
  }

  .detail-sub {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 600;
    color: var(--chip-color);
    border: 1px solid color-mix(in srgb, var(--chip-color) 40%, transparent);
    background: color-mix(in srgb, var(--chip-color) 14%, transparent);
    white-space: nowrap;
  }

  .chip .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .facts {
    display: grid;
    grid-template-columns: minmax(110px, max-content) 1fr;
    gap: 4px 14px;
    margin: 0;
  }

  .facts dt {
    color: var(--ontap-text-muted);
  }

  .facts dd {
    margin: 0;
    word-break: break-word;
  }

  .facts code {
    font-size: 11px;
    background: rgba(255, 255, 255, 0.06);
    padding: 1px 5px;
    border-radius: 4px;
  }

  .evidence,
  .sources {
    margin: 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .evidence.muted {
    color: var(--ontap-text-muted);
  }

  .sources a {
    color: var(--ontap-accent);
  }

  .port-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .port-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 4px 8px;
    color: var(--ontap-text-main);
    font: inherit;
    font-size: 11px;
    cursor: pointer;
  }

  .port-chip small {
    color: var(--ontap-text-muted);
  }

  .port-chip:hover {
    border-color: var(--ontap-accent);
  }
  /* Alert banner */
  .alert-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 12px;
    color: #fca5a5;
  }

  /* Topology drawer */
  .topology-section {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
  }

  .topology-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ontap-text-muted);
    text-align: left;
    cursor: pointer;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
    color: var(--ontap-text-muted);
  }

  .tree-node {
    margin-left: 12px;
    padding: 4px 0;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-left: 1px dashed rgba(255, 255, 255, 0.15);
    padding-left: 8px;
  }
`;
var Jv = Object.defineProperty, jn = (i, e, t, n) => {
  for (var s = void 0, r = i.length - 1, o; r >= 0; r--)
    (o = i[r]) && (s = o(e, t, s) || s);
  return s && Jv(e, t, s), s;
};
const Qv = 520;
class Pn extends Yi {
  constructor() {
    super(...arguments), this._viewMode = "3d", this._isTopologyExpanded = !1, this._webglUnavailable = !1, this._selection = null, this._face = "front", this._compact = !1, this._discovery = null, this._inventory = null, this._rack = null, this.sceneManager = null, this.sceneContainer = null, this.resizeObserver = null, this.hostResizeObserver = null, this.sceneSetupFrameId = null, this.pendingHardwareFocus = null;
  }
  static {
    this.styles = Zv;
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => nx), document.createElement("netapp-ontap-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:netapp-ontap-card",
      title: "NetApp ONTAP Storage",
      mode: "3d",
      show_header: !0,
      show_performance: !0,
      show_capacity: !0,
      show_health: !0,
      show_network: !0,
      show_topology: !0,
      show_alerts: !0,
      auto_discovery: !0
    };
  }
  setConfig(e) {
    if (!e)
      throw new Error("Invalid configuration");
    this._config = { ...ah, ...e }, this._viewMode = this._webglUnavailable ? "2d" : this._config.mode || "3d";
  }
  getCardSize() {
    return 12;
  }
  get language() {
    return this.hass?.language || "en";
  }
  t(e, t) {
    return ld(`hardware.${e}`, this.language, t);
  }
  willUpdate(e) {
    super.willUpdate(e), (e.has("hass") || e.has("_config")) && this._config && (this._discovery = this.hass ? su.discover(this.hass, this._config) : null, this._inventory = this._discovery ? mu(this._discovery, this._config) : null, this._rack = this._inventory ? Mu(this._inventory.enclosures, this._config) : null, this.validateSelection());
  }
  /** Drops selections whose hardware disappeared from the reported inventory. */
  validateSelection() {
    const e = this._selection;
    if (!e) return;
    const t = this._inventory?.enclosures.find((r) => r.id === e.enclosureId);
    if (!t) {
      this._selection = null, this._face = "front";
      return;
    }
    const n = e.bay !== void 0 && !t.bays.some((r) => r.bay === e.bay), s = e.moduleId?.startsWith("port:") && !this._discovery?.ports.some((r) => `port:${r.uuid}` === e.moduleId);
    (n || s) && (this._selection = { enclosureId: t.id });
  }
  updated(e) {
    if (super.updated(e), e.has("_selection") && this.pendingHardwareFocus) {
      if (this._viewMode === "2d") {
        const n = this.shadowRoot?.querySelector(".hardware-section");
        n && Ov(n, this.pendingHardwareFocus);
      }
      this.pendingHardwareFocus = null;
    }
    const t = this.shadowRoot?.querySelector("#three-viewport") ?? null;
    if (this._viewMode !== "3d" || !t || !this._inventory) {
      this.teardownScene();
      return;
    }
    if (!this.sceneManager || this.sceneContainer !== t) {
      if (this.sceneSetupFrameId !== null && this.sceneContainer === t) return;
      this.setupScene(t);
      return;
    }
    if (e.has("hass") || e.has("_config")) {
      this.sceneManager.update(this.sceneData());
      const n = e.get("_config");
      e.has("_config") && n?.camera_preset !== this._config.camera_preset && this.sceneManager.setCameraPreset(this._config.camera_preset);
    }
    (e.has("_selection") || e.has("_face")) && this.sceneManager.focus(this._selection, this._face, !0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.hostResizeObserver?.disconnect(), this.hostResizeObserver = null, this.teardownScene();
  }
  connectedCallback() {
    super.connectedCallback(), window.ResizeObserver && !this.hostResizeObserver && (this.hostResizeObserver = new ResizeObserver((e) => {
      const t = e[0]?.contentRect.width ?? 0;
      t > 0 && (this._compact = t < Qv);
    }), this.hostResizeObserver.observe(this)), this.hasUpdated && this.requestUpdate();
  }
  sceneData() {
    return {
      inventory: this._inventory,
      layout: this._rack,
      ports: this._config.show_network !== !1 ? this._discovery?.ports ?? [] : [],
      showHealth: this._config.show_health !== !1,
      texts: {
        noDiskLocations: this.t("no_disk_locations"),
        bayLayoutUnknown: this.t("bay_layout_unknown"),
        rearUnverified: this.t("rear_unverified")
      }
    };
  }
  setupScene(e) {
    this.teardownScene(), this.sceneContainer = e, this.sceneSetupFrameId = requestAnimationFrame(() => {
      if (this.sceneSetupFrameId = null, !this.isConnected || this._viewMode !== "3d" || !this._inventory || !e.isConnected) return;
      const t = new Iv(e);
      try {
        t.init(this.sceneData(), {
          cameraPreset: this._config.camera_preset,
          onSelect: (n) => this.handlePick(n),
          ariaLabel: `${this.t("rack")}: ${this.t("hint_3d")}`
        }), this.sceneManager = t, this._webglUnavailable = !1, this._selection && t.focus(this._selection, this._face, !1), window.ResizeObserver && (this.resizeObserver = new ResizeObserver(() => this.sceneManager?.resize()), this.resizeObserver.observe(e));
      } catch (n) {
        t.destroy(), this.sceneContainer = null, this._webglUnavailable = !0, this._viewMode = "2d", console.error("NetApp ONTAP Card could not initialize the WebGL renderer; using the 2D hardware view.", n);
      }
    });
  }
  teardownScene() {
    this.sceneSetupFrameId !== null && (cancelAnimationFrame(this.sceneSetupFrameId), this.sceneSetupFrameId = null), this.resizeObserver?.disconnect(), this.resizeObserver = null, this.sceneManager?.destroy(), this.sceneManager = null, this.sceneContainer = null;
  }
  select(e) {
    const t = this._selection;
    this.pendingHardwareFocus = e ? { kind: "back" } : t ? { kind: "enclosure", enclosureId: t.enclosureId } : null, e ? e.moduleId ? this._face = "rear" : e.bay !== void 0 ? this._face = "front" : (!t || t.enclosureId !== e.enclosureId) && (this._face = "front") : this._face = "front", this._selection = e;
  }
  /**
   * Drill-down: in the rack overview any click selects the enclosure; once an enclosure is selected,
   * clicks on its bays or modules select the component.
   */
  handlePick(e) {
    if (!e) return;
    const t = this._selection;
    !t || t.enclosureId !== e.enclosureId ? this.select({ enclosureId: e.enclosureId }) : e.type === "bay" && e.bay !== void 0 ? this.select({ enclosureId: e.enclosureId, bay: e.bay }) : e.type === "module" && e.moduleId ? this.select({ enclosureId: e.enclosureId, moduleId: e.moduleId }) : this.select({ enclosureId: e.enclosureId });
  }
  back() {
    const e = this._selection;
    e && this.select(e.bay !== void 0 || e.moduleId ? { enclosureId: e.enclosureId } : null);
  }
  handleSvgEvent(e) {
    if (e instanceof KeyboardEvent && e.key !== "Enter" && e.key !== " ") return;
    const t = e.target, n = t?.closest("[data-enclosure-id]")?.getAttribute("data-enclosure-id");
    if (!t || !n) return;
    if (e.preventDefault(), !this._selection) {
      this.select({ enclosureId: n });
      return;
    }
    const s = t.closest("[data-module]")?.getAttribute("data-module"), r = t.closest("[data-bay]")?.getAttribute("data-bay");
    s ? this.select({ enclosureId: n, moduleId: s }) : r != null ? this.select({ enclosureId: n, bay: Number(r) }) : this.select({ enclosureId: n });
  }
  handleHardwareKeydown(e) {
    e.key === "Escape" && this._selection && (e.preventDefault(), e.stopPropagation(), this.back());
  }
  resetView() {
    this.sceneManager && (this._selection ? this.sceneManager.focus(this._selection, this._face, !0) : this.sceneManager.resetView(!0));
  }
  toggleViewMode() {
    this._viewMode = this._viewMode === "3d" ? "2d" : "3d";
  }
  toggleTopology() {
    this._isTopologyExpanded = !this._isTopologyExpanded;
  }
  panelContext() {
    return {
      lang: this.language,
      inventory: this._inventory,
      rack: this._rack,
      ports: this._discovery?.ports ?? [],
      selection: this._selection,
      showHealth: this._config.show_health !== !1,
      showNetwork: this._config.show_network !== !1,
      select: (e) => this.select(e)
    };
  }
  noBaysText(e) {
    return this.t(e.diskMappingKnown ? "no_disk_locations" : "bay_layout_unknown");
  }
  renderSvg(e) {
    const t = this.language, n = this._config.show_health !== !1;
    return e && this._selection ? Pu(e, {
      showHealth: n,
      showNetwork: this._config.show_network !== !1,
      face: this._face,
      ports: this._discovery?.ports ?? [],
      selection: this._selection,
      labels: {
        title: `${Gn(e, t)} · ${this.t(this._face)}`,
        notes: this._compact ? [] : Qc(e, this._face, t),
        noBays: this.noBaysText(e),
        rearUnverified: this.t("rear_unverified"),
        bay: this.t("bay"),
        drawer: this.t("drawer"),
        occupied: this.t("bay_occupied"),
        empty: this.t("no_disk_in_bay"),
        unknown: this.t("legend_unknown_bay")
      }
    }) : Ru(this._inventory.enclosures, this._rack, {
      showHealth: n,
      selection: this._selection,
      compact: this._compact,
      labels: {
        title: this.t("rack_title"),
        layoutNote: this.t(`layout_${this._rack.mode}`),
        enclosureName: (s) => Gn(s, t),
        enclosureSub: (s, r) => hd(s, r, t),
        noBays: (s) => this.noBaysText(s)
      }
    });
  }
  renderHardware() {
    const e = this.panelContext(), t = this._selection, n = t ? this._inventory.enclosures.find((a) => a.id === t.enclosureId) : void 0, s = t && (t.bay !== void 0 || t.moduleId !== void 0), r = this._viewMode === "3d", o = this._rack;
    return ge`
      <section class="hardware-section" @keydown=${this.handleHardwareKeydown}>
        <div class="viewport-toolbar">
          <nav class="breadcrumb" aria-label=${this.t("rack")}>
            ${t ? ge`<button class="crumb" @click=${() => this.select(null)}>${this.t("rack")}</button>` : ge`<span class="crumb current">${this.t("rack")}</span>`}
            ${n ? ge`
                  <span class="crumb-sep">›</span>
                  ${s ? ge`<button class="crumb" @click=${() => this.select({ enclosureId: n.id })}>${Gn(n, this.language)}</button>
                        <span class="crumb-sep">›</span>
                        <span class="crumb current">${fd(e, n)}</span>` : ge`<span class="crumb current">${Gn(n, this.language)}</span>`}
                ` : Ye}
          </nav>
          <div class="toolbar-actions">
            ${t ? ge`
                  <div class="segmented" role="group">
                    ${["front", "rear"].map((a) => ge`
                      <button class=${this._face === a ? "active" : ""} aria-pressed=${this._face === a} @click=${() => {
      this._face !== a && s && this.select({ enclosureId: t.enclosureId }), this._face = a;
    }}>
                        ${this.t(a)}
                      </button>
                    `)}
                  </div>
                  <button class="tool-btn" data-hardware-back @click=${this.back}>‹ ${this.t("back")}</button>
                ` : Ye}
            ${r ? ge`<button class="tool-btn" @click=${this.resetView}>${this.t("reset_view")}</button>` : Ye}
          </div>
        </div>

        <div class="viewport-wrapper ${r ? "mode-3d" : "mode-2d"}">
          ${r ? ge`<div id="three-viewport" class="three-host"></div>` : ge`<div class="svg-viewport ${t ? "detail" : "overview"}" @click=${this.handleSvgEvent} @keydown=${this.handleSvgEvent}>
                ${Wd(this.renderSvg(n))}
              </div>`}
          <div class="viewport-caption">
            ${o.mode !== "configured" ? ge`<span class="layout-badge ${o.mode}" title=${this.t(`layout_${o.mode}`)}>${this.t(`layout_${o.mode}`)}</span>` : ge`<span class="layout-badge configured">${this.t("layout_configured")}</span>`}
            <span class="viewport-hint">${r ? this.t("hint_3d") : this.t("hint_2d")}</span>
          </div>
          ${this._webglUnavailable && !r ? ge`<div class="viewport-overlay">${Ce("views.webgl_unavailable", "", "", this.language)}</div>` : Ye}
        </div>

        ${(r || this._compact) && n ? Qc(n, this._face, this.language).map((a) => ge`<div class="panel-note">${a}</div>`) : Ye}
        ${Wv(this.language, this._config.show_health !== !1)}
        ${t ? Kv(e) : ud(e)}
      </section>
    `;
  }
  render() {
    if (!this._config) return ge``;
    const e = this.language, t = this._discovery;
    if (!t || !this._inventory || !this._rack)
      return ge`
        <ha-card>
          <div class="card-container" style="padding: 24px; text-align: center; color: #94a3b8;">
            <p>${Ce("views.no_cluster_found", "", "", e)}</p>
          </div>
        </ha-card>
      `;
    const n = this._config.title || t.cluster_name, s = t.healthy;
    return ge`
      <ha-card>
        <div class="card-container">
          ${this._config.show_header !== !1 ? ge`
                <div class="header">
                  <div class="header-left">
                    <div class="netapp-logo-badge">N</div>
                    <div class="cluster-meta">
                      <h2 class="cluster-title">${n}</h2>
                      <span class="cluster-sub">${t.version || "ONTAP version unknown"} • ${t.nodes.length} ${Ce("common.nodes", "", "", e)}</span>
                    </div>
                  </div>

                  <div class="header-controls">
                    <div class="health-pill ${s === !0 ? "healthy" : s === !1 ? "critical" : "unknown"}">
                      <span class="pulse-dot"></span>
                      ${Ce(s === !0 ? "common.healthy" : s === !1 ? "common.critical" : "common.unknown", "", "", e)}
                    </div>

                    <button class="mode-switch-btn" aria-label=${this._viewMode === "3d" ? "Switch to 2D view" : "Switch to 3D view"} @click=${this.toggleViewMode}>
                      ${this._viewMode === "3d" ? "📐 " + Ce("views.switch_2d", "", "", e) : "🧊 " + Ce("views.switch_3d", "", "", e)}
                    </button>
                  </div>
                </div>
              ` : ""}

          ${this._config.show_performance !== !1 ? ge`
                <div class="metrics-grid">
                  <div class="metric-card">
                    <span class="metric-label">${Ce("common.iops", "", "", e)}</span>
                    <span class="metric-value">${ln.formatMetric(t.total_iops)}</span>
                    <div class="metric-sub">
                      <span>R: ${ln.formatMetric(t.read_iops)}</span>
                      <span>W: ${ln.formatMetric(t.write_iops)}</span>
                    </div>
                  </div>

                  <div class="metric-card">
                    <span class="metric-label">${Ce("common.latency", "", "", e)}</span>
                    <span class="metric-value">${t.avg_latency_ms === null ? "—" : `${t.avg_latency_ms} ms`}</span>
                    <div class="metric-sub">
                      <span>R: ${t.read_latency_ms === null ? "—" : `${t.read_latency_ms}ms`}</span>
                      <span>W: ${t.write_latency_ms === null ? "—" : `${t.write_latency_ms}ms`}</span>
                    </div>
                  </div>

                  <div class="metric-card">
                    <span class="metric-label">${Ce("common.throughput", "", "", e)}</span>
                    <span class="metric-value">${ln.formatThroughput(t.total_throughput_bps)}</span>
                    <div class="metric-sub">
                      <span>R: ${ln.formatThroughput(t.read_throughput_bps)}</span>
                      <span>W: ${ln.formatThroughput(t.write_throughput_bps)}</span>
                    </div>
                  </div>

                  ${this._config.show_capacity !== !1 ? ge`
                        <div class="metric-card">
                          <span class="metric-label">${Ce("common.capacity", "", "", e)}</span>
                          <span class="metric-value">${t.overall_used_percent === null ? "—" : `${t.overall_used_percent}%`}</span>
                          <div class="metric-sub">
                            <span>${ln.formatBytes(t.used_capacity_bytes)}</span>
                            <span>/ ${ln.formatBytes(t.total_capacity_bytes)}</span>
                          </div>
                        </div>
                      ` : ""}
                </div>
              ` : ""}

          ${this._config.show_alerts !== !1 && t.alerts.length > 0 ? ge`
                <div class="alert-banner">
                  <span>⚠️</span>
                  <span>${t.alerts[0]}</span>
                </div>
              ` : ""}

          ${this.renderHardware()}

          ${this._config.show_topology !== !1 ? ge`
                <div class="topology-section">
                  <button class="topology-title" aria-expanded=${this._isTopologyExpanded} @click=${this.toggleTopology}>
                    <span>🗂️ ${Ce("views.logical", "", "", e)}</span>
                    <span>${this._isTopologyExpanded ? "▲" : "▼"}</span>
                  </button>

                  ${this._isTopologyExpanded ? ge`
                        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px;">
                          <div style="font-weight: 700; color: #38bdf8;">🌐 Cluster: ${t.cluster_name}</div>
                          ${t.nodes.map(
      (r) => ge`
                              <div class="tree-node">
                                <span>🖥️ Node: ${r.name} (${r.model})</span>
                                <span style="color: ${r.state === "healthy" ? "#10b981" : r.state === "degraded" ? "#f59e0b" : r.state === "unknown" ? "var(--secondary-text-color, #94a3b8)" : "#ef4444"}; font-weight: 600;">${r.state.toUpperCase()}</span>
                              </div>
                            `
    )}
                          ${t.aggregates.map(
      (r) => ge`
                              <div class="tree-node">
                                <span>🗄️ Aggregate: ${r.name} (${r.raid_type})</span>
                                <span>${r.used_percent === null ? "—" : `${r.used_percent}%`} used (${ln.formatBytes(r.size_total_bytes)})</span>
                              </div>
                            `
    )}
                          ${t.volumes.map(
      (r) => ge`
                              <div class="tree-node" style="margin-left: 24px;">
                                <span>📦 Volume: ${r.name} (SVM ${r.svm_name ?? "—"})</span>
                                <span>${r.used_percent === null ? "—" : `${r.used_percent}%`} used | ${ln.formatMetric(r.iops)} IOPS</span>
                              </div>
                            `
    )}
                        </div>
                      ` : ""}
                </div>
              ` : ""}
        </div>
      </ha-card>
    `;
  }
}
jn([
  Oa({ attribute: !1 })
], Pn.prototype, "hass");
jn([
  qn()
], Pn.prototype, "_config");
jn([
  qn()
], Pn.prototype, "_viewMode");
jn([
  qn()
], Pn.prototype, "_isTopologyExpanded");
jn([
  qn()
], Pn.prototype, "_webglUnavailable");
jn([
  qn()
], Pn.prototype, "_selection");
jn([
  qn()
], Pn.prototype, "_face");
jn([
  qn()
], Pn.prototype, "_compact");
const ex = nh`
  .editor-container {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 8px 0;
    font-family: var(--paper-font-body1_-_font-family, sans-serif);
    color: var(--primary-text-color);
  }

  .editor-section {
    background: var(--card-background-color, rgba(255, 255, 255, 0.05));
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    border-radius: 10px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--primary-color, #0284c7);
    text-transform: uppercase;
    letter-spacing: 0.6px;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }

  .form-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .form-row label {
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color, #94a3b8);
  }

  .form-row input[type="text"],
  .form-row input[type="number"],
  .form-row select {
    background: var(--input-fill-color, rgba(0, 0, 0, 0.2));
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
    border-radius: 6px;
    padding: 8px 12px;
    color: var(--primary-text-color, #fff);
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .form-row input[type="text"]:focus,
  .form-row input[type="number"]:focus,
  .form-row select:focus {
    border-color: var(--primary-color, #0284c7);
  }

  .form-hint {
    font-size: 11px;
    color: var(--secondary-text-color, #94a3b8);
  }

  .checkbox-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
  }

  .checkbox-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    cursor: pointer;
  }

  .checkbox-item input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: var(--primary-color, #0284c7);
    cursor: pointer;
  }

  .range-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .range-row input[type="range"] {
    flex: 1;
    accent-color: var(--primary-color, #0284c7);
  }

  .range-val {
    font-size: 12px;
    font-weight: 700;
    min-width: 36px;
    text-align: right;
  }
`;
var tx = Object.defineProperty, pd = (i, e, t, n) => {
  for (var s = void 0, r = i.length - 1, o; r >= 0; r--)
    (o = i[r]) && (s = o(e, t, s) || s);
  return s && tx(e, t, s), s;
};
class Wr extends Yi {
  static {
    this.styles = ex;
  }
  setConfig(e) {
    this._config = { ...ah, ...e };
  }
  _valueChanged(e) {
    if (!this._config || !this.hass) return;
    const t = e.target, n = t.configValue;
    if (!n) return;
    let s = t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value;
    if ((t.type === "range" || t.type === "number") && (s = parseFloat(t.value)), n.startsWith("entities.")) {
      const o = n.slice(9);
      this._config = {
        ...this._config,
        entities: { ...this._config.entities, [o]: s }
      };
    } else
      this._config = {
        ...this._config,
        [n]: s
      };
    const r = new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: !0,
      composed: !0
    });
    this.dispatchEvent(r);
  }
  /** Optional settings are removed from the config when cleared so that automatic behaviour applies. */
  _optionalChanged(e, t, n) {
    if (!this._config || !this.hass) return;
    const s = t.trim(), r = { ...this._config }, o = n ? Number.parseInt(s, 10) : s;
    s === "" || n && !Number.isFinite(o) ? delete r[e] : r[e] = o, this._config = r, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: !0, composed: !0 }));
  }
  render() {
    if (!this.hass || !this._config) return ge``;
    const e = this.hass.language || "en";
    return ge`
      <div class="editor-container">
        <!-- Section 1: General & Mode Selection -->
        <div class="editor-section">
          <div class="section-title">⚙️ ${Ce("editor.general", "", "", e)}</div>
          
          <div class="form-row">
            <label>${Ce("editor.title", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.title || ""}
              .configValue=${"title"}
              @input=${this._valueChanged}
              placeholder="NetApp Cluster"
            />
          </div>

          <div class="form-row">
            <label>${Ce("editor.mode", "", "", e)}</label>
            <select .value=${this._config.mode || "3d"} .configValue=${"mode"} @change=${this._valueChanged}>
              <option value="3d">3D WebGL Overview</option>
              <option value="2d">2D SVG Rack View</option>
            </select>
          </div>

          <div class="form-row">
            <label>${Ce("editor.cluster_name", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.cluster_name || ""}
              .configValue=${"cluster_name"}
              @input=${this._valueChanged}
              placeholder="e.g. cluster01 (optional filter)"
            />
          </div>

          <div class="form-row">
            <label>${Ce("editor.entity_prefix", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.entity_prefix || ""}
              .configValue=${"entity_prefix"}
              @input=${this._valueChanged}
              placeholder="e.g. sensor.netapp_ (optional)"
            />
          </div>

          <div class="form-row">
            <label for="topology-sensor">${Ce("editor.topology_sensor", "", "", e)}</label>
            <input id="topology-sensor" type="text" .value=${this._config.entities?.topology_sensor || ""} .configValue=${"entities.topology_sensor"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="cluster-health">${Ce("editor.cluster_health", "", "", e)}</label>
            <input id="cluster-health" type="text" .value=${this._config.entities?.cluster_health || ""} .configValue=${"entities.cluster_health"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="disk-overview">${Ce("editor.disk_overview", "", "", e)}</label>
            <input id="disk-overview" type="text" .value=${this._config.entities?.disk_overview || ""} .configValue=${"entities.disk_overview"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-iops">${Ce("editor.performance_iops", "", "", e)}</label>
            <input id="performance-iops" type="text" .value=${this._config.entities?.performance_iops || ""} .configValue=${"entities.performance_iops"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-latency">${Ce("editor.performance_latency", "", "", e)}</label>
            <input id="performance-latency" type="text" .value=${this._config.entities?.performance_latency || ""} .configValue=${"entities.performance_latency"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-throughput">${Ce("editor.performance_throughput", "", "", e)}</label>
            <input id="performance-throughput" type="text" .value=${this._config.entities?.performance_throughput || ""} .configValue=${"entities.performance_throughput"} @input=${this._valueChanged} />
          </div>
        </div>

        <!-- Section 2: Visible Layers Toggles -->
        <div class="editor-section">
          <div class="section-title">📊 ${Ce("editor.layers", "", "", e)}</div>
          <div class="checkbox-grid">
            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_header !== !1}
                .configValue=${"show_header"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_header", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_performance !== !1}
                .configValue=${"show_performance"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_performance", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_topology !== !1}
                .configValue=${"show_topology"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_topology", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_capacity !== !1}
                .configValue=${"show_capacity"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_capacity", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_health !== !1}
                .configValue=${"show_health"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_health", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_network !== !1}
                .configValue=${"show_network"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_network", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_alerts !== !1}
                .configValue=${"show_alerts"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.show_alerts", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.auto_discovery !== !1}
                .configValue=${"auto_discovery"}
                @change=${this._valueChanged}
              />
              ${Ce("editor.auto_discovery", "", "", e)}
            </label>
          </div>
        </div>

        <!-- Section 3: 3D Visualization & Telemetry Streams -->
        <div class="editor-section">
          <div class="section-title">✨ ${Ce("editor.rendering_3d", "", "", e)}</div>

          <div class="form-row">
            <label>${Ce("editor.camera_preset", "", "", e)}</label>
            <select .value=${this._config.camera_preset || "isometric"} .configValue=${"camera_preset"} @change=${this._valueChanged}>
              <option value="isometric">Isometric 3D</option>
              <option value="front">Direct Front View</option>
              <option value="top">Top Down View</option>
            </select>
          </div>

        </div>

        <div class="editor-section">
          <div class="section-title">🗄️ ${Ce("editor.hardware", "", "", e)}</div>

          <div class="form-row">
            <label for="rack-units">${Ce("editor.rack_units", "", "", e)}</label>
            <input
              id="rack-units"
              type="number"
              min="4"
              max="60"
              step="1"
              .value=${this._config.rack_units === void 0 ? "" : String(this._config.rack_units)}
              aria-describedby="rack-units-hint"
              @change=${(t) => this._optionalChanged("rack_units", t.target.value, !0)}
            />
            <span class="form-hint" id="rack-units-hint">${Ce("editor.rack_units_hint", "", "", e)}</span>
          </div>

          <div class="form-row">
            <label for="internal-shelf">${Ce("editor.internal_shelf", "", "", e)}</label>
            <input
              id="internal-shelf"
              type="text"
              .value=${this._config.internal_shelf || ""}
              placeholder="1.0"
              aria-describedby="internal-shelf-hint"
              @change=${(t) => this._optionalChanged("internal_shelf", t.target.value, !1)}
            />
            <span class="form-hint" id="internal-shelf-hint">${Ce("editor.internal_shelf_hint", "", "", e)}</span>
          </div>

          <span class="form-hint">${Ce("editor.yaml_hint", "", "", e)}</span>
        </div>
      </div>
    `;
  }
}
pd([
  Oa({ attribute: !1 })
], Wr.prototype, "hass");
pd([
  qn()
], Wr.prototype, "_config");
const nx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  NetAppOntapCardEditor: Wr
}, Symbol.toStringTag, { value: "Module" }));
customElements.get("netapp-ontap-card") || customElements.define("netapp-ontap-card", Pn);
customElements.get("netapp-ontap-card-editor") || customElements.define("netapp-ontap-card-editor", Wr);
const Da = window;
Da.customCards = Da.customCards || [];
Da.customCards.push({
  type: "netapp-ontap-card",
  name: "NetApp ONTAP Card",
  description: "NetApp ONTAP monitoring with an interactive 3D server rack and matching 2D hardware views.",
  preview: !0
});
console.info(
  `%c ${Yd.toUpperCase()} %c v${Xd} `,
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #0f172a; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  Pn as NetAppOntapCard,
  Wr as NetAppOntapCardEditor
};
