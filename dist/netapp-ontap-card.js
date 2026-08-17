/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pr = globalThis, ia = pr.ShadowRoot && (pr.ShadyCSS === void 0 || pr.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ra = Symbol(), Ra = /* @__PURE__ */ new WeakMap();
let $o = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== ra) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ia && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Ra.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Ra.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Vl = (i) => new $o(typeof i == "string" ? i : i + "", void 0, ra), Wo = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, r, s) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[s + 1], i[0]);
  return new $o(t, i, ra);
}, Gl = (i, e) => {
  if (ia) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), r = pr.litNonce;
    r !== void 0 && n.setAttribute("nonce", r), n.textContent = t.cssText, i.appendChild(n);
  }
}, Pa = ia ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return Vl(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: $l, defineProperty: Wl, getOwnPropertyDescriptor: Xl, getOwnPropertyNames: ql, getOwnPropertySymbols: Yl, getPrototypeOf: jl } = Object, Tr = globalThis, Da = Tr.trustedTypes, Kl = Da ? Da.emptyScript : "", Zl = Tr.reactiveElementPolyfillSupport, Ui = (i, e) => i, yr = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Kl : null;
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
} }, sa = (i, e) => !$l(i, e), La = { attribute: !0, type: String, converter: yr, reflect: !1, useDefault: !1, hasChanged: sa };
Symbol.metadata ??= Symbol("metadata"), Tr.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ai = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = La) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
      r !== void 0 && Wl(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: r, set: s } = Xl(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: r, set(a) {
      const o = r?.call(this);
      s?.call(this, a), this.requestUpdate(e, o, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? La;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ui("elementProperties"))) return;
    const e = jl(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ui("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ui("properties"))) {
      const t = this.properties, n = [...ql(t), ...Yl(t)];
      for (const r of n) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, r] of t) this.elementProperties.set(n, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const r = this._$Eu(t, n);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const r of n) t.unshift(Pa(r));
    } else e !== void 0 && t.push(Pa(e));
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
    return Gl(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
    if (r !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : yr).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, r = n._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const s = n.getPropertyOptions(r), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : yr;
      this._$Em = r;
      const o = a.fromAttribute(t, s.type);
      this[r] = o ?? this._$Ej?.get(r) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, r = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (s = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? sa)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: r, wrapped: s }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [r, s] of this._$Ep) this[r] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, s] of n) {
        const { wrapped: a } = s, o = this[r];
        a !== !0 || this._$AL.has(r) || o === void 0 || this.C(r, void 0, s, o);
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
ai.elementStyles = [], ai.shadowRootOptions = { mode: "open" }, ai[Ui("elementProperties")] = /* @__PURE__ */ new Map(), ai[Ui("finalized")] = /* @__PURE__ */ new Map(), Zl?.({ ReactiveElement: ai }), (Tr.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const aa = globalThis, Ua = (i) => i, Sr = aa.trustedTypes, Ia = Sr ? Sr.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Xo = "$lit$", pn = `lit$${Math.random().toFixed(9).slice(2)}$`, qo = "?" + pn, Jl = `<${qo}>`, Bn = document, Ni = () => Bn.createComment(""), Fi = (i) => i === null || typeof i != "object" && typeof i != "function", oa = Array.isArray, Ql = (i) => oa(i) || typeof i?.[Symbol.iterator] == "function", Ur = `[ 	
\f\r]`, Ti = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Na = /-->/g, Fa = />/g, Sn = RegExp(`>|${Ur}(?:([^\\s"'>=/]+)(${Ur}*=${Ur}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Oa = /'/g, Ba = /"/g, Yo = /^(?:script|style|textarea|title)$/i, ec = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), dt = ec(1), zn = Symbol.for("lit-noChange"), ot = Symbol.for("lit-nothing"), za = /* @__PURE__ */ new WeakMap(), In = Bn.createTreeWalker(Bn, 129);
function jo(i, e) {
  if (!oa(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ia !== void 0 ? Ia.createHTML(e) : e;
}
const tc = (i, e) => {
  const t = i.length - 1, n = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ti;
  for (let o = 0; o < t; o++) {
    const l = i[o];
    let c, d, u = -1, f = 0;
    for (; f < l.length && (a.lastIndex = f, d = a.exec(l), d !== null); ) f = a.lastIndex, a === Ti ? d[1] === "!--" ? a = Na : d[1] !== void 0 ? a = Fa : d[2] !== void 0 ? (Yo.test(d[2]) && (r = RegExp("</" + d[2], "g")), a = Sn) : d[3] !== void 0 && (a = Sn) : a === Sn ? d[0] === ">" ? (a = r ?? Ti, u = -1) : d[1] === void 0 ? u = -2 : (u = a.lastIndex - d[2].length, c = d[1], a = d[3] === void 0 ? Sn : d[3] === '"' ? Ba : Oa) : a === Ba || a === Oa ? a = Sn : a === Na || a === Fa ? a = Ti : (a = Sn, r = void 0);
    const m = a === Sn && i[o + 1].startsWith("/>") ? " " : "";
    s += a === Ti ? l + Jl : u >= 0 ? (n.push(c), l.slice(0, u) + Xo + l.slice(u) + pn + m) : l + pn + (u === -2 ? o : m);
  }
  return [jo(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Oi {
  constructor({ strings: e, _$litType$: t }, n) {
    let r;
    this.parts = [];
    let s = 0, a = 0;
    const o = e.length - 1, l = this.parts, [c, d] = tc(e, t);
    if (this.el = Oi.createElement(c, n), In.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (r = In.nextNode()) !== null && l.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const u of r.getAttributeNames()) if (u.endsWith(Xo)) {
          const f = d[a++], m = r.getAttribute(u).split(pn), g = /([.?@])?(.*)/.exec(f);
          l.push({ type: 1, index: s, name: g[2], strings: m, ctor: g[1] === "." ? ic : g[1] === "?" ? rc : g[1] === "@" ? sc : Ar }), r.removeAttribute(u);
        } else u.startsWith(pn) && (l.push({ type: 6, index: s }), r.removeAttribute(u));
        if (Yo.test(r.tagName)) {
          const u = r.textContent.split(pn), f = u.length - 1;
          if (f > 0) {
            r.textContent = Sr ? Sr.emptyScript : "";
            for (let m = 0; m < f; m++) r.append(u[m], Ni()), In.nextNode(), l.push({ type: 2, index: ++s });
            r.append(u[f], Ni());
          }
        }
      } else if (r.nodeType === 8) if (r.data === qo) l.push({ type: 2, index: s });
      else {
        let u = -1;
        for (; (u = r.data.indexOf(pn, u + 1)) !== -1; ) l.push({ type: 7, index: s }), u += pn.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = Bn.createElement("template");
    return n.innerHTML = e, n;
  }
}
function fi(i, e, t = i, n) {
  if (e === zn) return e;
  let r = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Fi(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== s && (r?._$AO?.(!1), s === void 0 ? r = void 0 : (r = new s(i), r._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = r : t._$Cl = r), r !== void 0 && (e = fi(i, r._$AS(i, e.values), r, n)), e;
}
class nc {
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
    const { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? Bn).importNode(t, !0);
    In.currentNode = r;
    let s = In.nextNode(), a = 0, o = 0, l = n[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let c;
        l.type === 2 ? c = new zi(s, s.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(s, l.name, l.strings, this, e) : l.type === 6 && (c = new ac(s, this, e)), this._$AV.push(c), l = n[++o];
      }
      a !== l?.index && (s = In.nextNode(), a++);
    }
    return In.currentNode = Bn, r;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class zi {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, r) {
    this.type = 2, this._$AH = ot, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    e = fi(this, e, t), Fi(e) ? e === ot || e == null || e === "" ? (this._$AH !== ot && this._$AR(), this._$AH = ot) : e !== this._$AH && e !== zn && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ql(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== ot && Fi(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Bn.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Oi.createElement(jo(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === r) this._$AH.p(t);
    else {
      const s = new nc(r, this), a = s.u(this.options);
      s.p(t), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = za.get(e.strings);
    return t === void 0 && za.set(e.strings, t = new Oi(e)), t;
  }
  k(e) {
    oa(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, r = 0;
    for (const s of e) r === t.length ? t.push(n = new zi(this.O(Ni()), this.O(Ni()), this, this.options)) : n = t[r], n._$AI(s), r++;
    r < t.length && (this._$AR(n && n._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Ua(e).nextSibling;
      Ua(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Ar {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, r, s) {
    this.type = 1, this._$AH = ot, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = ot;
  }
  _$AI(e, t = this, n, r) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = fi(this, e, t, 0), a = !Fi(e) || e !== this._$AH && e !== zn, a && (this._$AH = e);
    else {
      const o = e;
      let l, c;
      for (e = s[0], l = 0; l < s.length - 1; l++) c = fi(this, o[n + l], t, l), c === zn && (c = this._$AH[l]), a ||= !Fi(c) || c !== this._$AH[l], c === ot ? e = ot : e !== ot && (e += (c ?? "") + s[l + 1]), this._$AH[l] = c;
    }
    a && !r && this.j(e);
  }
  j(e) {
    e === ot ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ic extends Ar {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === ot ? void 0 : e;
  }
}
class rc extends Ar {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== ot);
  }
}
class sc extends Ar {
  constructor(e, t, n, r, s) {
    super(e, t, n, r, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = fi(this, e, t, 0) ?? ot) === zn) return;
    const n = this._$AH, r = e === ot && n !== ot || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== ot && (n === ot || r);
    r && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ac {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    fi(this, e);
  }
}
const oc = aa.litHtmlPolyfillSupport;
oc?.(Oi, zi), (aa.litHtmlVersions ??= []).push("3.3.3");
const lc = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let r = n._$litPart$;
  if (r === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = r = new zi(e.insertBefore(Ni(), s), s, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const la = globalThis;
let ci = class extends ai {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = lc(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return zn;
  }
};
ci._$litElement$ = !0, ci.finalized = !0, la.litElementHydrateSupport?.({ LitElement: ci });
const cc = la.litElementPolyfillSupport;
cc?.({ LitElement: ci });
(la.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const hc = { attribute: !0, type: String, converter: yr, reflect: !1, hasChanged: sa }, dc = (i = hc, e, t) => {
  const { kind: n, metadata: r } = t;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), n === "setter" && ((i = Object.create(i)).wrapped = !0), s.set(t.name, i), n === "accessor") {
    const { name: a } = t;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(a, l, i, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(a, void 0, i, o), o;
    } };
  }
  if (n === "setter") {
    const { name: a } = t;
    return function(o) {
      const l = this[a];
      e.call(this, o), this.requestUpdate(a, l, i, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function ca(i) {
  return (e, t) => typeof t == "object" ? dc(i, e, t) : ((n, r, s) => {
    const a = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, n), a ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Vn(i) {
  return ca({ ...i, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const uc = { CHILD: 2 }, fc = (i) => (...e) => ({ _$litDirective$: i, values: e });
class pc {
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
class fs extends pc {
  constructor(e) {
    if (super(e), this.it = ot, e.type !== uc.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(e) {
    if (e === ot || e == null) return this._t = void 0, this.it = e;
    if (e === zn) return e;
    if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (e === this.it) return this._t;
    this.it = e;
    const t = [e];
    return t.raw = t, this._t = { _$litType$: this.constructor.resultType, strings: t, values: [] };
  }
}
fs.directiveName = "unsafeHTML", fs.resultType = 1;
const mc = fc(fs), _c = "1.0.0", gc = "er-ha-netapp-ontap-card", Ko = {
  mode: "3d",
  auto_discovery: !0,
  show_header: !0,
  show_topology: !0,
  show_performance: !0,
  show_capacity: !0,
  show_health: !0,
  show_network: !0,
  show_alerts: !0,
  camera_preset: "isometric",
  animation_speed: 1,
  particle_density: 1,
  particle_stream_type: "mixed",
  enable_glow: !0,
  enable_heat_overlay: !0,
  enable_particles: !0,
  theme_mode: "auto"
}, En = {
  ledGreen: "#22c55e",
  ledAmber: "#eab308",
  ledRed: "#ef4444"
};
class ka {
  /**
   * Discovers and aggregates all NetApp ONTAP entities and topology from Home Assistant states.
   */
  static discover(e, t) {
    if (!e || !e.states) return null;
    const n = Object.values(e.states), r = n.find((A) => {
      if (t.entities?.topology_sensor && A.entity_id === t.entities.topology_sensor) return !0;
      if (t.entity_prefix && !A.entity_id.startsWith(t.entity_prefix)) return !1;
      const Q = A.entity_id.includes("topology") || A.attributes.friendly_name?.toLowerCase().includes("topology"), N = A.attributes.nodes || A.attributes.aggregates || A.attributes.cluster;
      return Q || N;
    }), s = r?.attributes || {}, a = s.cluster || {}, o = t.cluster_name || a.name || s.cluster_name || s.name || this.detectClusterName(n, t.entity_prefix) || "NetApp ONTAP Cluster", l = a.uuid || s.cluster_uuid || s.uuid || "cluster_01";
    let c = "ONTAP 9.x";
    a.version ? c = typeof a.version == "object" ? a.version.full || a.version.generation || "ONTAP 9.x" : a.version : s.version && (c = typeof s.version == "object" ? s.version.full || "ONTAP 9.x" : s.version);
    const d = [], u = s.nodes || [];
    Array.isArray(u) && u.length > 0 && u.forEach((A, Q) => {
      const N = typeof A.version == "object" ? A.version.full : A.version || c;
      d.push({
        uuid: A.uuid || `node_${Q + 1}`,
        name: A.name || `Node-${Q + 1}`,
        model: A.model || "AFF A400",
        serial_number: A.serial_number || `SN-ONTAP-${1e3 + Q}`,
        version: N,
        firmware_version: A.firmware_version || N,
        state: A.state === "healthy" || A.is_healthy !== !1 ? "healthy" : "degraded",
        cpu_percent: typeof A.cpu_percent == "number" ? A.cpu_percent : Math.floor(15 + Math.sin(Q + Date.now() / 5e3) * 10 + 10),
        memory_used_percent: typeof A.memory_used_percent == "number" ? A.memory_used_percent : 42,
        temperature_c: typeof A.temperature_c == "number" ? A.temperature_c : 38,
        alerts: A.alerts || []
      });
    }), n.filter((A) => A.entity_id.startsWith("binary_sensor.") && (A.entity_id.includes("node_health") || A.attributes.friendly_name?.toLowerCase().includes("node") && A.attributes.friendly_name?.toLowerCase().includes("health"))).forEach((A) => {
      const Q = A.attributes.node_state || (A.state === "off" ? "healthy" : "degraded"), N = A.attributes.friendly_name?.replace(/NetApp Node | Health|Node: /gi, "").trim() || "Node", $ = d.find((ie) => ie.name.toLowerCase() === N.toLowerCase());
      $ ? ($.state = Q === "healthy" && A.state === "off" ? "healthy" : "degraded", $.health_entity_id = A.entity_id, $.entity_id = A.entity_id, A.attributes.recent_alerts && Array.isArray(A.attributes.recent_alerts) && ($.alerts = A.attributes.recent_alerts)) : d.length < 2 && d.push({
        uuid: A.entity_id,
        name: N,
        model: "ONTAP Node",
        version: c,
        firmware_version: c,
        state: A.state === "off" ? "healthy" : "degraded",
        health_entity_id: A.entity_id,
        entity_id: A.entity_id,
        cpu_percent: 28,
        memory_used_percent: 45,
        alerts: A.attributes.recent_alerts || []
      });
    }), d.length === 0 && d.push(
      { uuid: "node_a", name: `${o}-01`, model: "FAS8300", version: c, firmware_version: c, state: "healthy", cpu_percent: 24, memory_used_percent: 42, temperature_c: 36, alerts: [] },
      { uuid: "node_b", name: `${o}-02`, model: "FAS8300", version: c, firmware_version: c, state: "healthy", cpu_percent: 22, memory_used_percent: 40, temperature_c: 35, alerts: [] }
    );
    const m = [], g = s.aggregates || [];
    Array.isArray(g) && g.length > 0 && g.forEach((A, Q) => {
      const N = A.space || {}, $ = N.block_storage || A.block_storage || {};
      let ie = N.size || $.size || A.size || 0, te = N.used || $.used || A.used || 0, pe = A.used_percent;
      pe === void 0 && (N.percent_used !== void 0 ? pe = parseFloat(N.percent_used) : $.percent_used !== void 0 ? pe = parseFloat($.percent_used) : ie > 0 ? pe = Math.round(te / ie * 100) : pe = 0), ie > 0 && ie < 1e5 && (ie = ie * 1024 * 1024 * 1024, te = te * 1024 * 1024 * 1024), m.push({
        uuid: A.uuid || `aggr_${Q + 1}`,
        name: A.name || `aggr0${Q + 1}_data`,
        state: A.state || "online",
        size_total_bytes: ie,
        size_used_bytes: te,
        size_available_bytes: Math.max(0, ie - te),
        used_percent: Math.round(pe),
        raid_type: A.raid_type || A.raid?.type || "raid_dp",
        disk_count: A.disk_count || 24,
        node_name: A.home_node?.name || A.node?.name || d[Q % d.length]?.name
      });
    }), n.filter((A) => A.entity_id.includes("aggregate") && (A.entity_id.includes("used") || A.entity_id.includes("capacity"))).forEach((A) => {
      const Q = A.attributes.friendly_name?.match(/NetApp Aggregate (.*?) Storage (Used|Capacity|Space Used)/i), N = Q ? Q[1] : A.attributes.friendly_name?.replace(/NetApp Aggregate | Storage.*$/gi, "").trim() || "aggr";
      let $ = m.find((te) => te.name.toLowerCase() === N.toLowerCase());
      $ || ($ = {
        uuid: A.entity_id,
        name: N,
        state: "online",
        size_total_bytes: 0,
        size_used_bytes: 0,
        size_available_bytes: 0,
        used_percent: 0,
        raid_type: "raid_dp",
        disk_count: 24,
        entity_id: A.entity_id
      }, m.push($));
      const ie = parseFloat(A.state);
      isNaN(ie) || (A.attributes.unit_of_measurement === "%" || A.entity_id.includes("aggr_used_") ? $.used_percent = Math.round(ie) : A.attributes.unit_of_measurement === "GB" && A.entity_id.includes("capacity") ? $.size_total_bytes = ie * 1024 * 1024 * 1024 : A.attributes.unit_of_measurement === "GB" && A.entity_id.includes("used_gb") && ($.size_used_bytes = ie * 1024 * 1024 * 1024));
    }), m.forEach((A) => {
      A.size_total_bytes > 0 && A.size_used_bytes === 0 && A.used_percent > 0 && (A.size_used_bytes = A.size_total_bytes * A.used_percent / 100), A.size_available_bytes = Math.max(0, A.size_total_bytes - A.size_used_bytes);
    }), m.length === 0 && m.push(
      { uuid: "aggr1", name: "aggr1_sas", state: "online", size_total_bytes: 43980465111040, size_used_bytes: 26388279066624, size_available_bytes: 17592186044416, used_percent: 60, raid_type: "raid_dp", disk_count: 24, node_name: d[0]?.name },
      { uuid: "aggr2", name: "aggr2_sas", state: "online", size_total_bytes: 43980465111040, size_used_bytes: 21990232555520, size_available_bytes: 21990232555520, used_percent: 50, raid_type: "raid_dp", disk_count: 24, node_name: d[1]?.name }
    );
    const p = [], h = s.volumes || [];
    Array.isArray(h) && h.length > 0 && h.forEach((A, Q) => {
      const N = A.space || {};
      let $ = N.size || A.size || 1073741824e3, ie = N.used || A.used || $ * 0.5, te = A.used_percent ?? (N.percent_used ? parseFloat(N.percent_used) : Math.round(ie / $ * 100));
      p.push({
        uuid: A.uuid || `vol_${Q + 1}`,
        name: A.name || `vol_prod_${Q + 1}`,
        state: A.state || "online",
        size_total_bytes: $,
        size_used_bytes: ie,
        size_available_bytes: Math.max(0, $ - ie),
        used_percent: Math.round(te),
        aggregate_name: A.aggregate?.name || m[0]?.name,
        svm_name: A.svm?.name || "svm_prod",
        type: A.type || "rw",
        efficiency_ratio: N.efficiency_ratio || 2.4,
        iops: A.metric?.iops?.total || Math.floor(250 + Math.random() * 400),
        latency_ms: A.metric?.latency?.total ? +(A.metric.latency.total / 1e3).toFixed(2) : 1.2,
        throughput_bps: A.metric?.throughput?.total ? A.metric.throughput.total : 45 * 1024 * 1024
      });
    }), p.length === 0 && p.push(
      { uuid: "vol1", name: "vol_vmware_datastore", state: "online", size_total_bytes: 536870912e4, size_used_bytes: 3758096384e3, size_available_bytes: 1610612736e3, used_percent: 70, aggregate_name: m[0]?.name, svm_name: "svm_vmware", efficiency_ratio: 2.8, iops: 1250, latency_ms: 0.9, throughput_bps: 145 * 1024 * 1024 },
      { uuid: "vol2", name: "vol_backup_archive", state: "online", size_total_bytes: 8589934592e3, size_used_bytes: 6871947673600, size_available_bytes: 1717986918400, used_percent: 80, aggregate_name: m[1]?.name, svm_name: "svm_backup", efficiency_ratio: 3.5, iops: 340, latency_ms: 2.4, throughput_bps: 210 * 1024 * 1024 }
    );
    const T = [], b = s.disks || [], S = n.find((A) => A.entity_id.includes("disks_total") || A.entity_id.includes("disk_overview")), R = (S?.attributes || {}).disks || b;
    Array.isArray(R) && R.length > 0 && R.forEach((A, Q) => {
      const N = (A.type || A.class || "HDD").toUpperCase();
      let $ = "HDD";
      N.includes("SSD") ? $ = "SSD" : N.includes("NVME") ? $ = "NVMe" : N.includes("SAS") && ($ = "SAS");
      let ie = 0, te = Q % 24;
      const pe = (A.name || "").split(".");
      if (pe.length >= 2) {
        const Re = parseInt(pe[0].replace(/\D/g, ""), 10);
        isNaN(Re) || (ie = Re);
        const Xe = parseInt(pe[1], 10);
        isNaN(Xe) || (te = Xe);
      } else
        ie = Math.floor(Q / 24);
      const Te = $ === "HDD" || A.rpm && A.rpm > 0;
      T.push({
        name: A.name || `0.${Q}`,
        uid: A.serial_number || A.uid || `SN-DISK-${Q}`,
        shelf_id: ie,
        bay: te,
        state: (A.state || "present").toLowerCase() === "spare" ? "spare" : (A.state || "present").toLowerCase() === "broken" ? "broken" : "present",
        type: $,
        form_factor: Te ? '3.5"' : '2.5"',
        model: A.model || ($ === "HDD" ? "X357_HVIPC10TA07" : "X371_S163A960ATE"),
        vendor: A.vendor || "NETAPP",
        serial_number: A.serial_number,
        firmware_version: A.firmware_version || "NA04",
        node_name: typeof A.node == "string" ? A.node : A.node?.name
      });
    });
    const C = S ? parseInt(S.state, 10) : T.length, I = C > 0 ? C : T.length > 0 ? T.length : 48;
    if (T.length < I) {
      const A = T.length;
      for (let Q = A; Q < I; Q++) {
        const N = Math.floor(Q / 24), $ = Q % 24;
        T.push({
          name: `${N}.${$}`,
          uid: `SN-DISK-HDD-${2e3 + Q}`,
          shelf_id: N,
          bay: $,
          state: Q === 23 || Q === 47 ? "spare" : "present",
          type: "HDD",
          form_factor: '3.5"',
          model: "X357_HVIPC10TA07",
          vendor: "NETAPP",
          serial_number: `NAHD-${88e3 + Q}`,
          firmware_version: "NA04",
          node_name: Q < 24 ? d[0]?.name : d[1]?.name
        });
      }
    }
    const y = /* @__PURE__ */ new Map();
    T.forEach((A) => {
      const Q = y.get(A.shelf_id) || [];
      Q.push(A), y.set(A.shelf_id, Q);
    });
    const x = [];
    y.forEach((A, Q) => {
      const N = A.some((te) => te.form_factor === '3.5"'), $ = N ? 4 : 2, ie = Q === 0 ? N ? "DS460C" : "DS224C" : N ? "DS460C (Expansion)" : "DS224C (Expansion)";
      x.push({
        id: Q,
        name: `Shelf ${Q}`,
        model: ie,
        height_u: $,
        form_factor: N ? '3.5"' : '2.5"',
        disk_count: A.length,
        disks: A.sort((te, pe) => te.bay - pe.bay),
        is_internal: Q === 0
      });
    });
    const w = [];
    n.filter((A) => A.entity_id.includes("ethernet_port") || A.entity_id.includes("fc_port")).forEach((A) => {
      const Q = A.attributes || {}, N = A.entity_id.includes("fc_port"), $ = A.attributes.friendly_name?.replace(/NetApp (Ethernet|FC) Port | State/gi, "").trim() || "e0a";
      w.push({
        uuid: A.entity_id,
        name: $,
        type: N ? "fc" : "ethernet",
        state: A.state === "up" || A.state === "online" ? "up" : "down",
        speed_gbps: parseInt(Q.speed, 10) || (N ? 32 : 10),
        node_name: Q.node,
        mac_address: Q.mac_address,
        mtu: Q.mtu || 1500,
        broadcast_domain: Q.broadcast_domain,
        entity_id: A.entity_id
      });
    }), w.length === 0 && ["e0a", "e0b", "e0c", "e0d", "e0M", "0a", "0b"].forEach((A, Q) => {
      w.push({
        uuid: `port_${Q}`,
        name: A,
        type: A.startsWith("e") ? "ethernet" : "fc",
        state: Q === 4 ? "degraded" : "up",
        speed_gbps: A === "e0M" ? 1 : A.startsWith("e") ? 25 : 32,
        node_name: Q % 2 === 0 ? d[0]?.name : d[1]?.name,
        mac_address: `00:A0:98:${(10 + Q).toString(16)}:4F:2A`,
        mtu: 9e3
      });
    });
    const B = m.reduce((A, Q) => A + (Q.size_total_bytes || 0), 0), q = m.reduce((A, Q) => A + (Q.size_used_bytes || 0), 0), J = Math.max(0, B - q), G = B > 0 ? Math.round(q / B * 100) : m[0]?.used_percent || 55, Z = p.reduce((A, Q) => A + (Q.iops || 0), 0) || 2410, V = p.length > 0 ? +(p.reduce((A, Q) => A + (Q.latency_ms || 0), 0) / p.length).toFixed(2) : 1.3, se = p.reduce((A, Q) => A + (Q.throughput_bps || 0), 0) || 433 * 1024 * 1024, ae = n.find((A) => A.entity_id.startsWith("binary_sensor.") && (A.entity_id.includes("cluster_health") || A.attributes.friendly_name?.toLowerCase().includes("cluster health"))), fe = [];
    return d.forEach((A) => {
      A.alerts && A.alerts.length > 0 && A.alerts.forEach((Q) => {
        !fe.includes(Q) && Q !== "No active alerts detected" && fe.push(`${A.name}: ${Q}`);
      });
    }), {
      cluster_name: o,
      cluster_uuid: l,
      version: c,
      healthy: ae ? ae.state === "off" : !0,
      health_entity_id: ae?.entity_id,
      topology_entity_id: r?.entity_id,
      disk_overview_entity_id: S?.entity_id,
      nodes: d,
      aggregates: m,
      volumes: p,
      disks: T,
      shelves: x,
      ports: w,
      cifs_shares_count: s.cifs_shares?.length || 4,
      svms_count: s.svms?.length || 3,
      total_capacity_bytes: B,
      used_capacity_bytes: q,
      available_capacity_bytes: J,
      overall_used_percent: G,
      total_iops: Z,
      read_iops: Math.round(Z * 0.65),
      write_iops: Math.round(Z * 0.35),
      avg_latency_ms: V,
      read_latency_ms: +(V * 0.85).toFixed(2),
      write_latency_ms: +(V * 1.25).toFixed(2),
      total_throughput_bps: se,
      read_throughput_bps: Math.round(se * 0.6),
      write_throughput_bps: Math.round(se * 0.4),
      alerts: fe
    };
  }
  static detectClusterName(e, t) {
    for (const n of e)
      if (!(t && !n.entity_id.startsWith(t)) && n.attributes?.cluster_name)
        return n.attributes.cluster_name;
    return null;
  }
}
class yt {
  /**
   * Formats raw bytes to human readable format (KB, MB, GB, TB, PB)
   */
  static formatBytes(e, t = 1) {
    if (!e || e === 0) return "0 B";
    const n = 1024, r = t < 0 ? 0 : t, s = ["B", "KB", "MB", "GB", "TB", "PB", "EB"], a = Math.floor(Math.log(e) / Math.log(n));
    return `${parseFloat((e / Math.pow(n, a)).toFixed(r))} ${s[a]}`;
  }
  /**
   * Formats bits/bytes per second to throughput rate string (KB/s, MB/s, GB/s)
   */
  static formatThroughput(e, t = 1) {
    if (!e || e === 0) return "0 B/s";
    const n = 1024, r = t < 0 ? 0 : t, s = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"], a = Math.floor(Math.log(e) / Math.log(n));
    return `${parseFloat((e / Math.pow(n, a)).toFixed(r))} ${s[a]}`;
  }
  /**
   * Formats integer number to abbreviated metric string (e.g. 12.4k IOPS)
   */
  static formatMetric(e, t = 1) {
    return e == null ? "0" : e >= 1e6 ? `${(e / 1e6).toFixed(t)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(t)}k` : e.toString();
  }
  /**
   * Returns a normalized heat factor 0.0 -> 1.0 based on CPU or load
   */
  static calculateHeatFactor(e) {
    return Math.min(1, Math.max(0, e / 100));
  }
  /**
   * Returns particle velocity and density based on throughput and IOPS
   */
  static calculateParticleDynamics(e, t, n = 1, r = 1) {
    const o = (0.015 + Math.min(0.08, t / 524288e3 * 0.05)) * n, l = 60, c = Math.min(240, e / 5e3 * 180), d = Math.round((l + c) * r);
    return {
      speed: o,
      count: d
    };
  }
}
class vc {
  /**
   * Renders high-fidelity responsive SVG 2D NetApp appliance with variable shelves, controllers, LEDs, ports, and interactive click triggers.
   */
  static render(e, t = !0, n = !0) {
    const r = e.nodes[0] || { name: "Node-A", model: "FAS8300", version: e.version, cpu_percent: 25, memory_used_percent: 45, state: "healthy" }, s = e.nodes[1] || { name: "Node-B", model: "FAS8300", version: e.version, cpu_percent: 22, memory_used_percent: 40, state: "healthy" }, a = r.cpu_percent || 25, o = s.cpu_percent || 22, l = r.state === "healthy", c = s.state === "healthy", d = e.overall_used_percent || 55, u = e.shelves.length > 0 ? e.shelves : [
      { id: 0, name: "Shelf 0 (Internal)", model: "DS460C", height_u: 4, form_factor: '3.5"', disk_count: 24, disks: [], is_internal: !0 },
      { id: 1, name: "Shelf 1 (Expansion)", model: "DS460C (Expansion)", height_u: 4, form_factor: '3.5"', disk_count: 24, disks: [], is_internal: !1 }
    ];
    let f = 70, m = "";
    u.forEach((T, b) => {
      const k = T.form_factor === '3.5"' ? '3.5" SAS HDD Array' : '2.5" SSD/NVMe Array', R = 100;
      let C = "";
      for (let I = 0; I < 24; I++) {
        const y = Math.floor(I / 12), w = 70 + I % 12 * 36, X = f + 22 + y * 36, B = T.disks[I] || { name: `${T.id}.${I}`, state: "present" }, q = B.state === "spare", J = B.state === "broken", G = J ? En.ledRed : q ? En.ledAmber : En.ledGreen;
        C += `
          <g class="interactive-elem drive-bay" data-type="disk" data-shelf="${T.id}" data-bay="${I}" style="cursor: pointer;">
            <!-- Drive Caddy Bezel -->
            <rect x="${w}" y="${X}" width="32" height="32" rx="3" fill="#1e293b" stroke="#334155" stroke-width="1"/>
            <rect x="${w + 3}" y="${X + 12}" width="26" height="3" rx="1" fill="#0f172a"/>
            <rect x="${w + 3}" y="${X + 18}" width="26" height="3" rx="1" fill="#0f172a"/>
            <rect x="${w + 4}" y="${X + 25}" width="24" height="4" rx="1" fill="#090d16"/>
            
            <!-- Activity LED -->
            <circle cx="${w + 7}" cy="${X + 6}" r="2.2" fill="${G}" ${J ? "" : 'class="led-blink"'}/>
            <circle cx="${w + 14}" cy="${X + 6}" r="1.5" fill="#38bdf8"/>
            
            <!-- Bay Index -->
            <text x="${w + 28}" y="${X + 8}" fill="#64748b" font-size="6" font-family="monospace" text-anchor="end">${I}</text>
          </g>
        `;
      }
      m += `
        <!-- Shelf Block ${T.id} -->
        <g class="interactive-elem shelf-enclosure" data-type="shelf" data-shelf="${T.id}" transform="translate(0, 0)">
          <rect x="55" y="${f}" width="470" height="${R}" rx="4" fill="#0b1120" stroke="#1e293b" stroke-width="1.2"/>
          <text x="65" y="${f + 14}" fill="#38bdf8" font-size="8" font-weight="bold" font-family="sans-serif">${T.name.toUpperCase()} • ${T.model} (${T.height_u}U • ${k})</text>
          <text x="515" y="${f + 14}" fill="#64748b" font-size="7" font-family="monospace" text-anchor="end">FW: ${e.version.substring(0, 16)}</text>
          ${C}
        </g>
      `, f += R + 10;
    });
    const g = f, M = f + 54, p = M + 85;
    let h = "";
    return t && (e.ports.length > 0 ? e.ports.slice(0, 6) : [
      { name: "e0a", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0b", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0c", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0d", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "0a", type: "fc", state: "up", speed_gbps: 32 },
      { name: "0b", type: "fc", state: "up", speed_gbps: 32 }
    ]).forEach((b, S) => {
      const k = 140 + S * 24, R = g + 16, C = M + 16, I = b.state === "up", y = I ? "#22c55e" : "#ef4444";
      h += `
          <!-- Port ${b.name} on Controller A -->
          <g class="interactive-elem" data-type="port" data-name="${b.name}" data-node="${r.name}" style="cursor: pointer;">
            <rect x="${k}" y="${R}" width="18" height="15" rx="2" fill="#090d16" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${k + 5}" cy="${R + 6}" r="1.8" fill="${y}" ${I ? 'class="led-blink"' : ""}/>
            <text x="${k + 9}" y="${R + 23}" fill="#94a3b8" font-size="6" font-family="sans-serif" text-anchor="middle">${b.name}</text>
          </g>
          <!-- Port ${b.name} on Controller B -->
          <g class="interactive-elem" data-type="port" data-name="${b.name}" data-node="${s.name}" style="cursor: pointer;">
            <rect x="${k}" y="${C}" width="18" height="15" rx="2" fill="#090d16" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${k + 5}" cy="${C + 6}" r="1.8" fill="${y}" ${I ? 'class="led-blink"' : ""}/>
            <text x="${k + 9}" y="${C + 23}" fill="#94a3b8" font-size="6" font-family="sans-serif" text-anchor="middle">${b.name}</text>
          </g>
        `;
    }), `
      <svg viewBox="0 0 580 ${p}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 480px;">
        <defs>
          <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#243048"/>
            <stop offset="100%" stop-color="#111827"/>
          </linearGradient>
          <linearGradient id="metalBezel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#64748b"/>
            <stop offset="50%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
          <linearGradient id="capBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="70%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
          <linearGradient id="heatGradA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="${a}%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <linearGradient id="heatGradB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="${o}%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <style>
            .led-blink { animation: blink 1.2s infinite ease-in-out; }
            .interactive-elem:hover { opacity: 0.85; filter: brightness(1.25); }
            @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          </style>
        </defs>

        <!-- 19-inch Server Rack Mounting Rails Left & Right -->
        <rect x="10" y="10" width="30" height="${p - 20}" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>
        <rect x="540" y="10" width="30" height="${p - 20}" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>

        <!-- Rack Screws -->
        ${[25, 75, 125, 175, 225, 275, 325, 375, 425].map((T) => `
          <circle cx="25" cy="${T}" r="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="22" y1="${T}" x2="28" y2="${T}" stroke="#94a3b8"/>
          <circle cx="555" cy="${T}" r="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="552" y1="${T}" x2="558" y2="${T}" stroke="#94a3b8"/>
        `).join("")}

        <!-- Main Enclosure Outer Chassis Frame -->
        <rect x="45" y="15" width="490" height="${p - 30}" rx="6" fill="url(#chassisGrad)" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.5"/>

        <!-- Top Header Bezel: Hardware & Firmware Info -->
        <path d="M 45 22 Q 45 15 51 15 L 529 15 Q 535 15 535 22 L 535 60 L 45 60 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>
        
        <g class="interactive-elem" data-type="cluster" style="cursor: pointer;">
          <rect x="60" y="22" width="26" height="26" rx="5" fill="#0284c7"/>
          <text x="73" y="39" fill="#ffffff" font-size="14" font-weight="900" font-family="sans-serif" text-anchor="middle">N</text>
          <text x="96" y="34" fill="#f8fafc" font-size="13" font-weight="700" font-family="sans-serif">NetApp ${r.model}</text>
          <text x="96" y="46" fill="#38bdf8" font-size="8" font-family="monospace">FW: ${e.version} • ${e.disks.length} Drives (${e.shelves.length} Shelves)</text>
        </g>

        <!-- Chassis Aggregate Capacity Bar -->
        <g class="interactive-elem" data-type="aggregate" transform="translate(310, 22)" style="cursor: pointer;">
          <text x="0" y="10" fill="#94a3b8" font-size="8" font-family="sans-serif">STORAGE CAPACITY (${d}%)</text>
          <rect x="0" y="14" width="205" height="10" rx="4" fill="#090d16" stroke="#334155" stroke-width="0.8"/>
          <rect x="0" y="14" width="${d / 100 * 205}" height="10" rx="4" fill="url(#capBarGrad)"/>
        </g>

        <!-- Physical Drive Shelves -->
        ${m}

        <!-- Controller Module A -->
        <g class="interactive-elem" data-type="node" data-node="${r.name}" transform="translate(55, ${g})" style="cursor: pointer;">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${l ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">A</text>
          
          <text x="32" y="17" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">Controller A: ${r.name} (${r.model})</text>
          <text x="32" y="30" fill="#94a3b8" font-size="7.5" font-family="sans-serif">FW: ${r.firmware_version || e.version} | CPU: ${a}% | MEM: ${r.memory_used_percent || 42}%</text>
          <circle cx="118" cy="14" r="3" fill="${l ? En.ledGreen : En.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${a / 100 * 150}" height="8" rx="3" fill="url(#heatGradA)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">CPU HEAT (${a}%)</text>
        </g>

        <!-- Controller Module B -->
        <g class="interactive-elem" data-type="node" data-node="${s.name}" transform="translate(55, ${M})" style="cursor: pointer;">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${c ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">B</text>
          
          <text x="32" y="17" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">Controller B: ${s.name} (${s.model})</text>
          <text x="32" y="30" fill="#94a3b8" font-size="7.5" font-family="sans-serif">FW: ${s.firmware_version || e.version} | CPU: ${o}% | MEM: ${s.memory_used_percent || 40}%</text>
          <circle cx="118" cy="14" r="3" fill="${c ? En.ledGreen : En.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${o / 100 * 150}" height="8" rx="3" fill="url(#heatGradB)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">CPU HEAT (${o}%)</text>
        </g>

        <!-- Network Port Matrix -->
        ${h}

        <!-- Status Footer -->
        <g transform="translate(55, ${p - 20})">
          <text x="5" y="10" fill="#64748b" font-size="8" font-family="monospace">IOPS: ${yt.formatMetric(e.total_iops)}</text>
          <text x="120" y="10" fill="#64748b" font-size="8" font-family="monospace">LATENCY: ${e.avg_latency_ms} ms</text>
          <text x="240" y="10" fill="#64748b" font-size="8" font-family="monospace">THROUGHPUT: ${yt.formatThroughput(e.total_throughput_bps)}</text>
          <text x="390" y="10" fill="#38bdf8" font-size="8" font-family="monospace">STATE: HEALTHY</text>
        </g>
      </svg>
    `;
  }
}
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const ha = "170", xc = 0, Ha = 1, Mc = 2, Zo = 1, yc = 2, Qt = 3, vn = 0, Et = 1, en = 2, _n = 0, hi = 1, Va = 2, Ga = 3, $a = 4, Sc = 5, Ln = 100, Ec = 101, bc = 102, Tc = 103, Ac = 104, wc = 200, Cc = 201, Rc = 202, Pc = 203, ps = 204, ms = 205, Dc = 206, Lc = 207, Uc = 208, Ic = 209, Nc = 210, Fc = 211, Oc = 212, Bc = 213, zc = 214, _s = 0, gs = 1, vs = 2, pi = 3, xs = 4, Ms = 5, ys = 6, Ss = 7, Jo = 0, kc = 1, Hc = 2, gn = 0, Vc = 1, Gc = 2, $c = 3, Wc = 4, Xc = 5, qc = 6, Yc = 7, Qo = 300, mi = 301, _i = 302, Es = 303, bs = 304, wr = 306, Ts = 1e3, Nn = 1001, As = 1002, zt = 1003, jc = 1004, qi = 1005, Gt = 1006, Ir = 1007, Fn = 1008, sn = 1009, el = 1010, tl = 1011, Bi = 1012, da = 1013, kn = 1014, tn = 1015, ki = 1016, ua = 1017, fa = 1018, gi = 1020, nl = 35902, il = 1021, rl = 1022, Bt = 1023, sl = 1024, al = 1025, di = 1026, vi = 1027, ol = 1028, pa = 1029, ll = 1030, ma = 1031, _a = 1033, mr = 33776, _r = 33777, gr = 33778, vr = 33779, ws = 35840, Cs = 35841, Rs = 35842, Ps = 35843, Ds = 36196, Ls = 37492, Us = 37496, Is = 37808, Ns = 37809, Fs = 37810, Os = 37811, Bs = 37812, zs = 37813, ks = 37814, Hs = 37815, Vs = 37816, Gs = 37817, $s = 37818, Ws = 37819, Xs = 37820, qs = 37821, xr = 36492, Ys = 36494, js = 36495, cl = 36283, Ks = 36284, Zs = 36285, Js = 36286, Kc = 3200, Zc = 3201, hl = 0, Jc = 1, mn = "", Pt = "srgb", Mi = "srgb-linear", Cr = "linear", Ye = "srgb", Xn = 7680, Wa = 519, Qc = 512, eh = 513, th = 514, dl = 515, nh = 516, ih = 517, rh = 518, sh = 519, Xa = 35044, qa = "300 es", nn = 2e3, Er = 2001;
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
    const r = this._listeners[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  dispatchEvent(e) {
    if (this._listeners === void 0) return;
    const n = this._listeners[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, a = r.length; s < a; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const ft = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Nr = Math.PI / 180, Qs = 180 / Math.PI;
function Hi() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ft[i & 255] + ft[i >> 8 & 255] + ft[i >> 16 & 255] + ft[i >> 24 & 255] + "-" + ft[e & 255] + ft[e >> 8 & 255] + "-" + ft[e >> 16 & 15 | 64] + ft[e >> 24 & 255] + "-" + ft[t & 63 | 128] + ft[t >> 8 & 255] + "-" + ft[t >> 16 & 255] + ft[t >> 24 & 255] + ft[n & 255] + ft[n >> 8 & 255] + ft[n >> 16 & 255] + ft[n >> 24 & 255]).toLowerCase();
}
function St(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function ah(i, e) {
  return (i % e + e) % e;
}
function Fr(i, e, t) {
  return (1 - t) * i + t * e;
}
function Ai(i, e) {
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
function Mt(i, e) {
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
class Ge {
  constructor(e = 0, t = 0) {
    Ge.prototype.isVector2 = !0, this.x = e, this.y = t;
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
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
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
    return Math.acos(St(n, -1, 1));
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
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, a = this.y - e.y;
    return this.x = s * n - a * r + e.x, this.y = s * r + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Le {
  constructor(e, t, n, r, s, a, o, l, c) {
    Le.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, a, o, l, c);
  }
  set(e, t, n, r, s, a, o, l, c) {
    const d = this.elements;
    return d[0] = e, d[1] = r, d[2] = o, d[3] = t, d[4] = s, d[5] = l, d[6] = n, d[7] = a, d[8] = c, this;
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
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], d = n[4], u = n[7], f = n[2], m = n[5], g = n[8], M = r[0], p = r[3], h = r[6], T = r[1], b = r[4], S = r[7], k = r[2], R = r[5], C = r[8];
    return s[0] = a * M + o * T + l * k, s[3] = a * p + o * b + l * R, s[6] = a * h + o * S + l * C, s[1] = c * M + d * T + u * k, s[4] = c * p + d * b + u * R, s[7] = c * h + d * S + u * C, s[2] = f * M + m * T + g * k, s[5] = f * p + m * b + g * R, s[8] = f * h + m * S + g * C, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], d = e[8];
    return t * a * d - t * o * c - n * s * d + n * o * l + r * s * c - r * a * l;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], d = e[8], u = d * a - o * c, f = o * l - d * s, m = c * s - a * l, g = t * u + n * f + r * m;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const M = 1 / g;
    return e[0] = u * M, e[1] = (r * c - d * n) * M, e[2] = (o * n - r * a) * M, e[3] = f * M, e[4] = (d * t - r * l) * M, e[5] = (r * s - o * t) * M, e[6] = m * M, e[7] = (n * l - c * t) * M, e[8] = (a * t - n * s) * M, this;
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
  setUvTransform(e, t, n, r, s, a, o) {
    const l = Math.cos(s), c = Math.sin(s);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + e,
      -r * c,
      r * l,
      -r * (-c * a + l * o) + o + t,
      0,
      0,
      1
    ), this;
  }
  //
  scale(e, t) {
    return this.premultiply(Or.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(Or.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(Or.makeTranslation(e, t)), this;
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
    for (let r = 0; r < 9; r++)
      if (t[r] !== n[r]) return !1;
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
const Or = /* @__PURE__ */ new Le();
function ul(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function br(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function oh() {
  const i = br("canvas");
  return i.style.display = "block", i;
}
const Ya = {};
function Di(i) {
  i in Ya || (Ya[i] = !0, console.warn(i));
}
function lh(i, e, t) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          n();
      }
    }
    setTimeout(s, t);
  });
}
function ch(i) {
  const e = i.elements;
  e[2] = 0.5 * e[2] + 0.5 * e[3], e[6] = 0.5 * e[6] + 0.5 * e[7], e[10] = 0.5 * e[10] + 0.5 * e[11], e[14] = 0.5 * e[14] + 0.5 * e[15];
}
function hh(i) {
  const e = i.elements;
  e[11] === -1 ? (e[10] = -e[10] - 1, e[14] = -e[14]) : (e[10] = -e[10], e[14] = -e[14] + 1);
}
const He = {
  enabled: !0,
  workingColorSpace: Mi,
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
    return this.enabled === !1 || e === t || !e || !t || (this.spaces[e].transfer === Ye && (i.r = rn(i.r), i.g = rn(i.g), i.b = rn(i.b)), this.spaces[e].primaries !== this.spaces[t].primaries && (i.applyMatrix3(this.spaces[e].toXYZ), i.applyMatrix3(this.spaces[t].fromXYZ)), this.spaces[t].transfer === Ye && (i.r = ui(i.r), i.g = ui(i.g), i.b = ui(i.b))), i;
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
    return i === mn ? Cr : this.spaces[i].transfer;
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
function rn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function ui(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const ja = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Ka = [0.2126, 0.7152, 0.0722], Za = [0.3127, 0.329], Ja = /* @__PURE__ */ new Le().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), Qa = /* @__PURE__ */ new Le().set(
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
He.define({
  [Mi]: {
    primaries: ja,
    whitePoint: Za,
    transfer: Cr,
    toXYZ: Ja,
    fromXYZ: Qa,
    luminanceCoefficients: Ka,
    workingColorSpaceConfig: { unpackColorSpace: Pt },
    outputColorSpaceConfig: { drawingBufferColorSpace: Pt }
  },
  [Pt]: {
    primaries: ja,
    whitePoint: Za,
    transfer: Ye,
    toXYZ: Ja,
    fromXYZ: Qa,
    luminanceCoefficients: Ka,
    outputColorSpaceConfig: { drawingBufferColorSpace: Pt }
  }
});
let qn;
class dh {
  static getDataURL(e) {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let t;
    if (e instanceof HTMLCanvasElement)
      t = e;
    else {
      qn === void 0 && (qn = br("canvas")), qn.width = e.width, qn.height = e.height;
      const n = qn.getContext("2d");
      e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = qn;
    }
    return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", 0.6)) : t.toDataURL("image/png");
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = br("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let a = 0; a < s.length; a++)
        s[a] = rn(s[a] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(rn(t[n] / 255) * 255) : t[n] = rn(t[n]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let uh = 0;
class fl {
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: uh++ }), this.uuid = Hi(), this.data = e, this.dataReady = !0, this.version = 0;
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
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let a = 0, o = r.length; a < o; a++)
          r[a].isDataTexture ? s.push(Br(r[a].image)) : s.push(Br(r[a]));
      } else
        s = Br(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function Br(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? dh.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let fh = 0;
class bt extends yi {
  constructor(e = bt.DEFAULT_IMAGE, t = bt.DEFAULT_MAPPING, n = Nn, r = Nn, s = Gt, a = Fn, o = Bt, l = sn, c = bt.DEFAULT_ANISOTROPY, d = mn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: fh++ }), this.uuid = Hi(), this.name = "", this.source = new fl(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new Ge(0, 0), this.repeat = new Ge(1, 1), this.center = new Ge(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Le(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = d, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
    if (this.mapping !== Qo) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case Ts:
          e.x = e.x - Math.floor(e.x);
          break;
        case Nn:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case As:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case Ts:
          e.y = e.y - Math.floor(e.y);
          break;
        case Nn:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case As:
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
bt.DEFAULT_IMAGE = null;
bt.DEFAULT_MAPPING = Qo;
bt.DEFAULT_ANISOTROPY = 1;
class st {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    st.prototype.isVector4 = !0, this.x = e, this.y = t, this.z = n, this.w = r;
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
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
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
    const t = this.x, n = this.y, r = this.z, s = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * s, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * s, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * s, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * s, this;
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
    let t, n, r, s;
    const l = e.elements, c = l[0], d = l[4], u = l[8], f = l[1], m = l[5], g = l[9], M = l[2], p = l[6], h = l[10];
    if (Math.abs(d - f) < 0.01 && Math.abs(u - M) < 0.01 && Math.abs(g - p) < 0.01) {
      if (Math.abs(d + f) < 0.1 && Math.abs(u + M) < 0.1 && Math.abs(g + p) < 0.1 && Math.abs(c + m + h - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const b = (c + 1) / 2, S = (m + 1) / 2, k = (h + 1) / 2, R = (d + f) / 4, C = (u + M) / 4, I = (g + p) / 4;
      return b > S && b > k ? b < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(b), r = R / n, s = C / n) : S > k ? S < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(S), n = R / r, s = I / r) : k < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(k), n = C / s, r = I / s), this.set(n, r, s, t), this;
    }
    let T = Math.sqrt((p - g) * (p - g) + (u - M) * (u - M) + (f - d) * (f - d));
    return Math.abs(T) < 1e-3 && (T = 1), this.x = (p - g) / T, this.y = (u - M) / T, this.z = (f - d) / T, this.w = Math.acos((c + m + h - 1) / 2), this;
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
class ph extends yi {
  constructor(e = 1, t = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = 1, this.scissor = new st(0, 0, e, t), this.scissorTest = !1, this.viewport = new st(0, 0, e, t);
    const r = { width: e, height: t, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Gt,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const s = new bt(r, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    s.flipY = !1, s.generateMipmaps = n.generateMipmaps, s.internalFormat = n.internalFormat, this.textures = [];
    const a = n.count;
    for (let o = 0; o < a; o++)
      this.textures[o] = s.clone(), this.textures[o].isRenderTargetTexture = !0;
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
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let n = 0, r = e.textures.length; n < r; n++)
      this.textures[n] = e.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const t = Object.assign({}, e.texture.image);
    return this.texture.source = new fl(t), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Hn extends ph {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class pl extends bt {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = zt, this.minFilter = zt, this.wrapR = Nn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class mh extends bt {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = zt, this.minFilter = zt, this.wrapR = Nn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Vi {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  static slerpFlat(e, t, n, r, s, a, o) {
    let l = n[r + 0], c = n[r + 1], d = n[r + 2], u = n[r + 3];
    const f = s[a + 0], m = s[a + 1], g = s[a + 2], M = s[a + 3];
    if (o === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = d, e[t + 3] = u;
      return;
    }
    if (o === 1) {
      e[t + 0] = f, e[t + 1] = m, e[t + 2] = g, e[t + 3] = M;
      return;
    }
    if (u !== M || l !== f || c !== m || d !== g) {
      let p = 1 - o;
      const h = l * f + c * m + d * g + u * M, T = h >= 0 ? 1 : -1, b = 1 - h * h;
      if (b > Number.EPSILON) {
        const k = Math.sqrt(b), R = Math.atan2(k, h * T);
        p = Math.sin(p * R) / k, o = Math.sin(o * R) / k;
      }
      const S = o * T;
      if (l = l * p + f * S, c = c * p + m * S, d = d * p + g * S, u = u * p + M * S, p === 1 - o) {
        const k = 1 / Math.sqrt(l * l + c * c + d * d + u * u);
        l *= k, c *= k, d *= k, u *= k;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = d, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, n, r, s, a) {
    const o = n[r], l = n[r + 1], c = n[r + 2], d = n[r + 3], u = s[a], f = s[a + 1], m = s[a + 2], g = s[a + 3];
    return e[t] = o * g + d * u + l * m - c * f, e[t + 1] = l * g + d * f + c * u - o * m, e[t + 2] = c * g + d * m + o * f - l * u, e[t + 3] = d * g - o * u - l * f - c * m, e;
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
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const n = e._x, r = e._y, s = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), d = o(r / 2), u = o(s / 2), f = l(n / 2), m = l(r / 2), g = l(s / 2);
    switch (a) {
      case "XYZ":
        this._x = f * d * u + c * m * g, this._y = c * m * u - f * d * g, this._z = c * d * g + f * m * u, this._w = c * d * u - f * m * g;
        break;
      case "YXZ":
        this._x = f * d * u + c * m * g, this._y = c * m * u - f * d * g, this._z = c * d * g - f * m * u, this._w = c * d * u + f * m * g;
        break;
      case "ZXY":
        this._x = f * d * u - c * m * g, this._y = c * m * u + f * d * g, this._z = c * d * g + f * m * u, this._w = c * d * u - f * m * g;
        break;
      case "ZYX":
        this._x = f * d * u - c * m * g, this._y = c * m * u + f * d * g, this._z = c * d * g - f * m * u, this._w = c * d * u + f * m * g;
        break;
      case "YZX":
        this._x = f * d * u + c * m * g, this._y = c * m * u + f * d * g, this._z = c * d * g - f * m * u, this._w = c * d * u - f * m * g;
        break;
      case "XZY":
        this._x = f * d * u - c * m * g, this._y = c * m * u - f * d * g, this._z = c * d * g + f * m * u, this._w = c * d * u + f * m * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], a = t[1], o = t[5], l = t[9], c = t[2], d = t[6], u = t[10], f = n + o + u;
    if (f > 0) {
      const m = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / m, this._x = (d - l) * m, this._y = (s - c) * m, this._z = (a - r) * m;
    } else if (n > o && n > u) {
      const m = 2 * Math.sqrt(1 + n - o - u);
      this._w = (d - l) / m, this._x = 0.25 * m, this._y = (r + a) / m, this._z = (s + c) / m;
    } else if (o > u) {
      const m = 2 * Math.sqrt(1 + o - n - u);
      this._w = (s - c) / m, this._x = (r + a) / m, this._y = 0.25 * m, this._z = (l + d) / m;
    } else {
      const m = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - r) / m, this._x = (s + c) / m, this._y = (l + d) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(St(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
    return this.slerp(e, r), this;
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
    const n = e._x, r = e._y, s = e._z, a = e._w, o = t._x, l = t._y, c = t._z, d = t._w;
    return this._x = n * d + a * o + r * c - s * l, this._y = r * d + a * l + s * o - n * c, this._z = s * d + a * c + n * l - r * o, this._w = a * d - n * o - r * l - s * c, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    const n = this._x, r = this._y, s = this._z, a = this._w;
    let o = a * e._w + n * e._x + r * e._y + s * e._z;
    if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1)
      return this._w = a, this._x = n, this._y = r, this._z = s, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const m = 1 - t;
      return this._w = m * a + t * this._w, this._x = m * n + t * this._x, this._y = m * r + t * this._y, this._z = m * s + t * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), d = Math.atan2(c, o), u = Math.sin((1 - t) * d) / c, f = Math.sin(t * d) / c;
    return this._w = a * u + this._w * f, this._x = n * u + this._x * f, this._y = r * u + this._y * f, this._z = s * u + this._z * f, this._onChangeCallback(), this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t)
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
class H {
  constructor(e = 0, t = 0, n = 0) {
    H.prototype.isVector3 = !0, this.x = e, this.y = t, this.z = n;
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
    return this.applyQuaternion(eo.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(eo.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, a = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * a, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * a, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * a, this;
  }
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * r - o * n), d = 2 * (o * t - s * r), u = 2 * (s * n - a * t);
    return this.x = t + l * c + a * u - o * d, this.y = n + l * d + o * c - s * u, this.z = r + l * u + s * d - a * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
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
    const n = e.x, r = e.y, s = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = r * l - s * o, this.y = s * a - n * l, this.z = n * o - r * a, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return zr.copy(this).projectOnVector(e), this.sub(zr);
  }
  reflect(e) {
    return this.sub(zr.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(St(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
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
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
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
const zr = /* @__PURE__ */ new H(), eo = /* @__PURE__ */ new Vi();
class Gi {
  constructor(e = new H(1 / 0, 1 / 0, 1 / 0), t = new H(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(It.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(It.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const n = It.copy(t).multiplyScalar(0.5);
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
      const s = n.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let a = 0, o = s.count; a < o; a++)
          e.isMesh === !0 ? e.getVertexPosition(a, It) : It.fromBufferAttribute(s, a), It.applyMatrix4(e.matrixWorld), this.expandByPoint(It);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Yi.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Yi.copy(n.boundingBox)), Yi.applyMatrix4(e.matrixWorld), this.union(Yi);
    }
    const r = e.children;
    for (let s = 0, a = r.length; s < a; s++)
      this.expandByObject(r[s], t);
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
    return this.clampPoint(e.center, It), It.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(wi), ji.subVectors(this.max, wi), Yn.subVectors(e.a, wi), jn.subVectors(e.b, wi), Kn.subVectors(e.c, wi), ln.subVectors(jn, Yn), cn.subVectors(Kn, jn), bn.subVectors(Yn, Kn);
    let t = [
      0,
      -ln.z,
      ln.y,
      0,
      -cn.z,
      cn.y,
      0,
      -bn.z,
      bn.y,
      ln.z,
      0,
      -ln.x,
      cn.z,
      0,
      -cn.x,
      bn.z,
      0,
      -bn.x,
      -ln.y,
      ln.x,
      0,
      -cn.y,
      cn.x,
      0,
      -bn.y,
      bn.x,
      0
    ];
    return !kr(t, Yn, jn, Kn, ji) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !kr(t, Yn, jn, Kn, ji)) ? !1 : (Ki.crossVectors(ln, cn), t = [Ki.x, Ki.y, Ki.z], kr(t, Yn, jn, Kn, ji));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, It).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(It).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Yt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Yt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Yt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Yt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Yt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Yt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Yt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Yt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Yt), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const Yt = [
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H(),
  /* @__PURE__ */ new H()
], It = /* @__PURE__ */ new H(), Yi = /* @__PURE__ */ new Gi(), Yn = /* @__PURE__ */ new H(), jn = /* @__PURE__ */ new H(), Kn = /* @__PURE__ */ new H(), ln = /* @__PURE__ */ new H(), cn = /* @__PURE__ */ new H(), bn = /* @__PURE__ */ new H(), wi = /* @__PURE__ */ new H(), ji = /* @__PURE__ */ new H(), Ki = /* @__PURE__ */ new H(), Tn = /* @__PURE__ */ new H();
function kr(i, e, t, n, r) {
  for (let s = 0, a = i.length - 3; s <= a; s += 3) {
    Tn.fromArray(i, s);
    const o = r.x * Math.abs(Tn.x) + r.y * Math.abs(Tn.y) + r.z * Math.abs(Tn.z), l = e.dot(Tn), c = t.dot(Tn), d = n.dot(Tn);
    if (Math.max(-Math.max(l, c, d), Math.min(l, c, d)) > o)
      return !1;
  }
  return !0;
}
const _h = /* @__PURE__ */ new Gi(), Ci = /* @__PURE__ */ new H(), Hr = /* @__PURE__ */ new H();
class ga {
  constructor(e = new H(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : _h.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, a = e.length; s < a; s++)
      r = Math.max(r, n.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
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
    Ci.subVectors(e, this.center);
    const t = Ci.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ci, r / n), this.radius += r;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Hr.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Ci.copy(e.center).add(Hr)), this.expandByPoint(Ci.copy(e.center).sub(Hr))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const jt = /* @__PURE__ */ new H(), Vr = /* @__PURE__ */ new H(), Zi = /* @__PURE__ */ new H(), hn = /* @__PURE__ */ new H(), Gr = /* @__PURE__ */ new H(), Ji = /* @__PURE__ */ new H(), $r = /* @__PURE__ */ new H();
class ml {
  constructor(e = new H(), t = new H(0, 0, -1)) {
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
    return this.origin.copy(this.at(e, jt)), this;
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
    const t = jt.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (jt.copy(this.origin).addScaledVector(this.direction, t), jt.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, r) {
    Vr.copy(e).add(t).multiplyScalar(0.5), Zi.copy(t).sub(e).normalize(), hn.copy(this.origin).sub(Vr);
    const s = e.distanceTo(t) * 0.5, a = -this.direction.dot(Zi), o = hn.dot(this.direction), l = -hn.dot(Zi), c = hn.lengthSq(), d = Math.abs(1 - a * a);
    let u, f, m, g;
    if (d > 0)
      if (u = a * l - o, f = a * o - l, g = s * d, u >= 0)
        if (f >= -g)
          if (f <= g) {
            const M = 1 / d;
            u *= M, f *= M, m = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c;
          } else
            f = s, u = Math.max(0, -(a * f + o)), m = -u * u + f * (f + 2 * l) + c;
        else
          f = -s, u = Math.max(0, -(a * f + o)), m = -u * u + f * (f + 2 * l) + c;
      else
        f <= -g ? (u = Math.max(0, -(-a * s + o)), f = u > 0 ? -s : Math.min(Math.max(-s, -l), s), m = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0, f = Math.min(Math.max(-s, -l), s), m = f * (f + 2 * l) + c) : (u = Math.max(0, -(a * s + o)), f = u > 0 ? s : Math.min(Math.max(-s, -l), s), m = -u * u + f * (f + 2 * l) + c);
    else
      f = a > 0 ? -s : s, u = Math.max(0, -(a * f + o)), m = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(Vr).addScaledVector(Zi, f), m;
  }
  intersectSphere(e, t) {
    jt.subVectors(e.center, this.origin);
    const n = jt.dot(this.direction), r = jt.dot(jt) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const a = Math.sqrt(s - r), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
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
    let n, r, s, a, o, l;
    const c = 1 / this.direction.x, d = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (e.min.x - f.x) * c, r = (e.max.x - f.x) * c) : (n = (e.max.x - f.x) * c, r = (e.min.x - f.x) * c), d >= 0 ? (s = (e.min.y - f.y) * d, a = (e.max.y - f.y) * d) : (s = (e.max.y - f.y) * d, a = (e.min.y - f.y) * d), n > a || s > r || ((s > n || isNaN(n)) && (n = s), (a < r || isNaN(r)) && (r = a), u >= 0 ? (o = (e.min.z - f.z) * u, l = (e.max.z - f.z) * u) : (o = (e.max.z - f.z) * u, l = (e.min.z - f.z) * u), n > l || o > r) || ((o > n || n !== n) && (n = o), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, jt) !== null;
  }
  intersectTriangle(e, t, n, r, s) {
    Gr.subVectors(t, e), Ji.subVectors(n, e), $r.crossVectors(Gr, Ji);
    let a = this.direction.dot($r), o;
    if (a > 0) {
      if (r) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    hn.subVectors(this.origin, e);
    const l = o * this.direction.dot(Ji.crossVectors(hn, Ji));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(Gr.cross(hn));
    if (c < 0 || l + c > a)
      return null;
    const d = -o * hn.dot($r);
    return d < 0 ? null : this.at(d / a, s);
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
  constructor(e, t, n, r, s, a, o, l, c, d, u, f, m, g, M, p) {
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
    ], e !== void 0 && this.set(e, t, n, r, s, a, o, l, c, d, u, f, m, g, M, p);
  }
  set(e, t, n, r, s, a, o, l, c, d, u, f, m, g, M, p) {
    const h = this.elements;
    return h[0] = e, h[4] = t, h[8] = n, h[12] = r, h[1] = s, h[5] = a, h[9] = o, h[13] = l, h[2] = c, h[6] = d, h[10] = u, h[14] = f, h[3] = m, h[7] = g, h[11] = M, h[15] = p, this;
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
    const t = this.elements, n = e.elements, r = 1 / Zn.setFromMatrixColumn(e, 0).length(), s = 1 / Zn.setFromMatrixColumn(e, 1).length(), a = 1 / Zn.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(r), c = Math.sin(r), d = Math.cos(s), u = Math.sin(s);
    if (e.order === "XYZ") {
      const f = a * d, m = a * u, g = o * d, M = o * u;
      t[0] = l * d, t[4] = -l * u, t[8] = c, t[1] = m + g * c, t[5] = f - M * c, t[9] = -o * l, t[2] = M - f * c, t[6] = g + m * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      const f = l * d, m = l * u, g = c * d, M = c * u;
      t[0] = f + M * o, t[4] = g * o - m, t[8] = a * c, t[1] = a * u, t[5] = a * d, t[9] = -o, t[2] = m * o - g, t[6] = M + f * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      const f = l * d, m = l * u, g = c * d, M = c * u;
      t[0] = f - M * o, t[4] = -a * u, t[8] = g + m * o, t[1] = m + g * o, t[5] = a * d, t[9] = M - f * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      const f = a * d, m = a * u, g = o * d, M = o * u;
      t[0] = l * d, t[4] = g * c - m, t[8] = f * c + M, t[1] = l * u, t[5] = M * c + f, t[9] = m * c - g, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      const f = a * l, m = a * c, g = o * l, M = o * c;
      t[0] = l * d, t[4] = M - f * u, t[8] = g * u + m, t[1] = u, t[5] = a * d, t[9] = -o * d, t[2] = -c * d, t[6] = m * u + g, t[10] = f - M * u;
    } else if (e.order === "XZY") {
      const f = a * l, m = a * c, g = o * l, M = o * c;
      t[0] = l * d, t[4] = -u, t[8] = c * d, t[1] = f * u + M, t[5] = a * d, t[9] = m * u - g, t[2] = g * u - m, t[6] = o * d, t[10] = M * u + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(gh, e, vh);
  }
  lookAt(e, t, n) {
    const r = this.elements;
    return At.subVectors(e, t), At.lengthSq() === 0 && (At.z = 1), At.normalize(), dn.crossVectors(n, At), dn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? At.x += 1e-4 : At.z += 1e-4, At.normalize(), dn.crossVectors(n, At)), dn.normalize(), Qi.crossVectors(At, dn), r[0] = dn.x, r[4] = Qi.x, r[8] = At.x, r[1] = dn.y, r[5] = Qi.y, r[9] = At.y, r[2] = dn.z, r[6] = Qi.z, r[10] = At.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], d = n[1], u = n[5], f = n[9], m = n[13], g = n[2], M = n[6], p = n[10], h = n[14], T = n[3], b = n[7], S = n[11], k = n[15], R = r[0], C = r[4], I = r[8], y = r[12], x = r[1], w = r[5], X = r[9], B = r[13], q = r[2], J = r[6], G = r[10], Z = r[14], V = r[3], se = r[7], ae = r[11], fe = r[15];
    return s[0] = a * R + o * x + l * q + c * V, s[4] = a * C + o * w + l * J + c * se, s[8] = a * I + o * X + l * G + c * ae, s[12] = a * y + o * B + l * Z + c * fe, s[1] = d * R + u * x + f * q + m * V, s[5] = d * C + u * w + f * J + m * se, s[9] = d * I + u * X + f * G + m * ae, s[13] = d * y + u * B + f * Z + m * fe, s[2] = g * R + M * x + p * q + h * V, s[6] = g * C + M * w + p * J + h * se, s[10] = g * I + M * X + p * G + h * ae, s[14] = g * y + M * B + p * Z + h * fe, s[3] = T * R + b * x + S * q + k * V, s[7] = T * C + b * w + S * J + k * se, s[11] = T * I + b * X + S * G + k * ae, s[15] = T * y + b * B + S * Z + k * fe, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], a = e[1], o = e[5], l = e[9], c = e[13], d = e[2], u = e[6], f = e[10], m = e[14], g = e[3], M = e[7], p = e[11], h = e[15];
    return g * (+s * l * u - r * c * u - s * o * f + n * c * f + r * o * m - n * l * m) + M * (+t * l * m - t * c * f + s * a * f - r * a * m + r * c * d - s * l * d) + p * (+t * c * u - t * o * m - s * a * u + n * a * m + s * o * d - n * c * d) + h * (-r * o * d - t * l * u + t * o * f + r * a * u - n * a * f + n * l * d);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], d = e[8], u = e[9], f = e[10], m = e[11], g = e[12], M = e[13], p = e[14], h = e[15], T = u * p * c - M * f * c + M * l * m - o * p * m - u * l * h + o * f * h, b = g * f * c - d * p * c - g * l * m + a * p * m + d * l * h - a * f * h, S = d * M * c - g * u * c + g * o * m - a * M * m - d * o * h + a * u * h, k = g * u * l - d * M * l - g * o * f + a * M * f + d * o * p - a * u * p, R = t * T + n * b + r * S + s * k;
    if (R === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const C = 1 / R;
    return e[0] = T * C, e[1] = (M * f * s - u * p * s - M * r * m + n * p * m + u * r * h - n * f * h) * C, e[2] = (o * p * s - M * l * s + M * r * c - n * p * c - o * r * h + n * l * h) * C, e[3] = (u * l * s - o * f * s - u * r * c + n * f * c + o * r * m - n * l * m) * C, e[4] = b * C, e[5] = (d * p * s - g * f * s + g * r * m - t * p * m - d * r * h + t * f * h) * C, e[6] = (g * l * s - a * p * s - g * r * c + t * p * c + a * r * h - t * l * h) * C, e[7] = (a * f * s - d * l * s + d * r * c - t * f * c - a * r * m + t * l * m) * C, e[8] = S * C, e[9] = (g * u * s - d * M * s - g * n * m + t * M * m + d * n * h - t * u * h) * C, e[10] = (a * M * s - g * o * s + g * n * c - t * M * c - a * n * h + t * o * h) * C, e[11] = (d * o * s - a * u * s - d * n * c + t * u * c + a * n * m - t * o * m) * C, e[12] = k * C, e[13] = (d * M * r - g * u * r + g * n * f - t * M * f - d * n * p + t * u * p) * C, e[14] = (g * o * r - a * M * r - g * n * l + t * M * l + a * n * p - t * o * p) * C, e[15] = (a * u * r - d * o * r + d * n * l - t * u * l - a * n * f + t * o * f) * C, this;
  }
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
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
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, a = e.x, o = e.y, l = e.z, c = s * a, d = s * o;
    return this.set(
      c * a + n,
      c * o - r * l,
      c * l + r * o,
      0,
      c * o + r * l,
      d * o + n,
      d * l - r * a,
      0,
      c * l - r * o,
      d * l + r * a,
      s * l * l + n,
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
  makeShear(e, t, n, r, s, a) {
    return this.set(
      1,
      n,
      s,
      0,
      e,
      1,
      a,
      0,
      t,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(e, t, n) {
    const r = this.elements, s = t._x, a = t._y, o = t._z, l = t._w, c = s + s, d = a + a, u = o + o, f = s * c, m = s * d, g = s * u, M = a * d, p = a * u, h = o * u, T = l * c, b = l * d, S = l * u, k = n.x, R = n.y, C = n.z;
    return r[0] = (1 - (M + h)) * k, r[1] = (m + S) * k, r[2] = (g - b) * k, r[3] = 0, r[4] = (m - S) * R, r[5] = (1 - (f + h)) * R, r[6] = (p + T) * R, r[7] = 0, r[8] = (g + b) * C, r[9] = (p - T) * C, r[10] = (1 - (f + M)) * C, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, n) {
    const r = this.elements;
    let s = Zn.set(r[0], r[1], r[2]).length();
    const a = Zn.set(r[4], r[5], r[6]).length(), o = Zn.set(r[8], r[9], r[10]).length();
    this.determinant() < 0 && (s = -s), e.x = r[12], e.y = r[13], e.z = r[14], Nt.copy(this);
    const c = 1 / s, d = 1 / a, u = 1 / o;
    return Nt.elements[0] *= c, Nt.elements[1] *= c, Nt.elements[2] *= c, Nt.elements[4] *= d, Nt.elements[5] *= d, Nt.elements[6] *= d, Nt.elements[8] *= u, Nt.elements[9] *= u, Nt.elements[10] *= u, t.setFromRotationMatrix(Nt), n.x = s, n.y = a, n.z = o, this;
  }
  makePerspective(e, t, n, r, s, a, o = nn) {
    const l = this.elements, c = 2 * s / (t - e), d = 2 * s / (n - r), u = (t + e) / (t - e), f = (n + r) / (n - r);
    let m, g;
    if (o === nn)
      m = -(a + s) / (a - s), g = -2 * a * s / (a - s);
    else if (o === Er)
      m = -a / (a - s), g = -a * s / (a - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = d, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = m, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, n, r, s, a, o = nn) {
    const l = this.elements, c = 1 / (t - e), d = 1 / (n - r), u = 1 / (a - s), f = (t + e) * c, m = (n + r) * d;
    let g, M;
    if (o === nn)
      g = (a + s) * u, M = -2 * u;
    else if (o === Er)
      g = s * u, M = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * d, l[9] = 0, l[13] = -m, l[2] = 0, l[6] = 0, l[10] = M, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== n[r]) return !1;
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
const Zn = /* @__PURE__ */ new H(), Nt = /* @__PURE__ */ new it(), gh = /* @__PURE__ */ new H(0, 0, 0), vh = /* @__PURE__ */ new H(1, 1, 1), dn = /* @__PURE__ */ new H(), Qi = /* @__PURE__ */ new H(), At = /* @__PURE__ */ new H(), to = /* @__PURE__ */ new it(), no = /* @__PURE__ */ new Vi();
class Wt {
  constructor(e = 0, t = 0, n = 0, r = Wt.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = r;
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
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const r = e.elements, s = r[0], a = r[4], o = r[8], l = r[1], c = r[5], d = r[9], u = r[2], f = r[6], m = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(St(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-d, m), this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-St(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(o, m), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(St(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, m), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-St(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, m), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(St(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-d, c), this._y = Math.atan2(-u, s)) : (this._x = 0, this._y = Math.atan2(o, m));
        break;
      case "XZY":
        this._z = Math.asin(-St(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-d, m), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return to.makeRotationFromQuaternion(e), this.setFromRotationMatrix(to, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return no.setFromEuler(this), this.setFromQuaternion(no, e);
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
Wt.DEFAULT_ORDER = "XYZ";
class va {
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
let xh = 0;
const io = /* @__PURE__ */ new H(), Jn = /* @__PURE__ */ new Vi(), Kt = /* @__PURE__ */ new it(), er = /* @__PURE__ */ new H(), Ri = /* @__PURE__ */ new H(), Mh = /* @__PURE__ */ new H(), yh = /* @__PURE__ */ new Vi(), ro = /* @__PURE__ */ new H(1, 0, 0), so = /* @__PURE__ */ new H(0, 1, 0), ao = /* @__PURE__ */ new H(0, 0, 1), oo = { type: "added" }, Sh = { type: "removed" }, Qn = { type: "childadded", child: null }, Wr = { type: "childremoved", child: null };
class _t extends yi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: xh++ }), this.uuid = Hi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _t.DEFAULT_UP.clone();
    const e = new H(), t = new Wt(), n = new Vi(), r = new H(1, 1, 1);
    function s() {
      n.setFromEuler(t, !1);
    }
    function a() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(s), n._onChange(a), Object.defineProperties(this, {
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
        value: r
      },
      modelViewMatrix: {
        value: new it()
      },
      normalMatrix: {
        value: new Le()
      }
    }), this.matrix = new it(), this.matrixWorld = new it(), this.matrixAutoUpdate = _t.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new va(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return Jn.setFromAxisAngle(e, t), this.quaternion.multiply(Jn), this;
  }
  rotateOnWorldAxis(e, t) {
    return Jn.setFromAxisAngle(e, t), this.quaternion.premultiply(Jn), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(ro, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(so, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(ao, e);
  }
  translateOnAxis(e, t) {
    return io.copy(e).applyQuaternion(this.quaternion), this.position.add(io.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(ro, e);
  }
  translateY(e) {
    return this.translateOnAxis(so, e);
  }
  translateZ(e) {
    return this.translateOnAxis(ao, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Kt.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? er.copy(e) : er.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Ri.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Kt.lookAt(Ri, er, this.up) : Kt.lookAt(er, Ri, this.up), this.quaternion.setFromRotationMatrix(Kt), r && (Kt.extractRotation(r.matrixWorld), Jn.setFromRotationMatrix(Kt), this.quaternion.premultiply(Jn.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(oo), Qn.child = e, this.dispatchEvent(Qn), Qn.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Sh), Wr.child = e, this.dispatchEvent(Wr), Wr.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), Kt.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Kt.multiply(e.parent.matrixWorld)), e.applyMatrix4(Kt), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(oo), Qn.child = e, this.dispatchEvent(Qn), Qn.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, a = r.length; s < a; s++)
      r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ri, e, Mh), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ri, yh, e), e;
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
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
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
    for (let n = 0, r = t.length; n < r; n++)
      t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    const n = this.parent;
    if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
      const r = this.children;
      for (let s = 0, a = r.length; s < a; s++)
        r[s].updateWorldMatrix(!1, !0);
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
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.visibility = this._visibility, r.active = this._active, r.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.geometryCount = this._geometryCount, r.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = {
      center: r.boundingSphere.center.toArray(),
      radius: r.boundingSphere.radius
    }), this.boundingBox !== null && (r.boundingBox = {
      min: r.boundingBox.min.toArray(),
      max: r.boundingBox.max.toArray()
    }));
    function s(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l))
          for (let c = 0, d = l.length; c < d; c++) {
            const u = l[c];
            s(e.shapes, u);
          }
        else
          s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(s(e.materials, this.material[l]));
        r.material = o;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let o = 0; o < this.children.length; o++)
        r.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      const o = a(e.geometries), l = a(e.materials), c = a(e.textures), d = a(e.images), u = a(e.shapes), f = a(e.skeletons), m = a(e.animations), g = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), d.length > 0 && (n.images = d), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), m.length > 0 && (n.animations = m), g.length > 0 && (n.nodes = g);
    }
    return n.object = r, n;
    function a(o) {
      const l = [];
      for (const c in o) {
        const d = o[c];
        delete d.metadata, l.push(d);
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
        const r = e.children[n];
        this.add(r.clone());
      }
    return this;
  }
}
_t.DEFAULT_UP = /* @__PURE__ */ new H(0, 1, 0);
_t.DEFAULT_MATRIX_AUTO_UPDATE = !0;
_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ft = /* @__PURE__ */ new H(), Zt = /* @__PURE__ */ new H(), Xr = /* @__PURE__ */ new H(), Jt = /* @__PURE__ */ new H(), ei = /* @__PURE__ */ new H(), ti = /* @__PURE__ */ new H(), lo = /* @__PURE__ */ new H(), qr = /* @__PURE__ */ new H(), Yr = /* @__PURE__ */ new H(), jr = /* @__PURE__ */ new H(), Kr = /* @__PURE__ */ new st(), Zr = /* @__PURE__ */ new st(), Jr = /* @__PURE__ */ new st();
class Ot {
  constructor(e = new H(), t = new H(), n = new H()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), Ft.subVectors(e, t), r.cross(Ft);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(e, t, n, r, s) {
    Ft.subVectors(r, t), Zt.subVectors(n, t), Xr.subVectors(e, t);
    const a = Ft.dot(Ft), o = Ft.dot(Zt), l = Ft.dot(Xr), c = Zt.dot(Zt), d = Zt.dot(Xr), u = a * c - o * o;
    if (u === 0)
      return s.set(0, 0, 0), null;
    const f = 1 / u, m = (c * l - o * d) * f, g = (a * d - o * l) * f;
    return s.set(1 - m - g, g, m);
  }
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, Jt) === null ? !1 : Jt.x >= 0 && Jt.y >= 0 && Jt.x + Jt.y <= 1;
  }
  static getInterpolation(e, t, n, r, s, a, o, l) {
    return this.getBarycoord(e, t, n, r, Jt) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, Jt.x), l.addScaledVector(a, Jt.y), l.addScaledVector(o, Jt.z), l);
  }
  static getInterpolatedAttribute(e, t, n, r, s, a) {
    return Kr.setScalar(0), Zr.setScalar(0), Jr.setScalar(0), Kr.fromBufferAttribute(e, t), Zr.fromBufferAttribute(e, n), Jr.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(Kr, s.x), a.addScaledVector(Zr, s.y), a.addScaledVector(Jr, s.z), a;
  }
  static isFrontFacing(e, t, n, r) {
    return Ft.subVectors(n, t), Zt.subVectors(e, t), Ft.cross(Zt).dot(r) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return Ft.subVectors(this.c, this.b), Zt.subVectors(this.a, this.b), Ft.cross(Zt).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Ot.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Ot.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, r, s) {
    return Ot.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  containsPoint(e) {
    return Ot.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Ot.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let a, o;
    ei.subVectors(r, n), ti.subVectors(s, n), qr.subVectors(e, n);
    const l = ei.dot(qr), c = ti.dot(qr);
    if (l <= 0 && c <= 0)
      return t.copy(n);
    Yr.subVectors(e, r);
    const d = ei.dot(Yr), u = ti.dot(Yr);
    if (d >= 0 && u <= d)
      return t.copy(r);
    const f = l * u - d * c;
    if (f <= 0 && l >= 0 && d <= 0)
      return a = l / (l - d), t.copy(n).addScaledVector(ei, a);
    jr.subVectors(e, s);
    const m = ei.dot(jr), g = ti.dot(jr);
    if (g >= 0 && m <= g)
      return t.copy(s);
    const M = m * c - l * g;
    if (M <= 0 && c >= 0 && g <= 0)
      return o = c / (c - g), t.copy(n).addScaledVector(ti, o);
    const p = d * g - m * u;
    if (p <= 0 && u - d >= 0 && m - g >= 0)
      return lo.subVectors(s, r), o = (u - d) / (u - d + (m - g)), t.copy(r).addScaledVector(lo, o);
    const h = 1 / (p + M + f);
    return a = M * h, o = f * h, t.copy(n).addScaledVector(ei, a).addScaledVector(ti, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const _l = {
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
}, un = { h: 0, s: 0, l: 0 }, tr = { h: 0, s: 0, l: 0 };
function Qr(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class Be {
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Pt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, He.toWorkingColorSpace(this, t), this;
  }
  setRGB(e, t, n, r = He.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, He.toWorkingColorSpace(this, r), this;
  }
  setHSL(e, t, n, r = He.workingColorSpace) {
    if (e = ah(e, 1), t = St(t, 0, 1), n = St(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - s;
      this.r = Qr(a, s, e + 1 / 3), this.g = Qr(a, s, e), this.b = Qr(a, s, e - 1 / 3);
    }
    return He.toWorkingColorSpace(this, r), this;
  }
  setStyle(e, t = Pt) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const a = r[1], o = r[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              t
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              t
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], a = s.length;
      if (a === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          t
        );
      if (a === 6)
        return this.setHex(parseInt(s, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Pt) {
    const n = _l[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = rn(e.r), this.g = rn(e.g), this.b = rn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = ui(e.r), this.g = ui(e.g), this.b = ui(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Pt) {
    return He.fromWorkingColorSpace(pt.copy(this), e), Math.round(St(pt.r * 255, 0, 255)) * 65536 + Math.round(St(pt.g * 255, 0, 255)) * 256 + Math.round(St(pt.b * 255, 0, 255));
  }
  getHexString(e = Pt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = He.workingColorSpace) {
    He.fromWorkingColorSpace(pt.copy(this), t);
    const n = pt.r, r = pt.g, s = pt.b, a = Math.max(n, r, s), o = Math.min(n, r, s);
    let l, c;
    const d = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const u = a - o;
      switch (c = d <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (r - s) / u + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - n) / u + 2;
          break;
        case s:
          l = (n - r) / u + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = d, e;
  }
  getRGB(e, t = He.workingColorSpace) {
    return He.fromWorkingColorSpace(pt.copy(this), t), e.r = pt.r, e.g = pt.g, e.b = pt.b, e;
  }
  getStyle(e = Pt) {
    He.fromWorkingColorSpace(pt.copy(this), e);
    const t = pt.r, n = pt.g, r = pt.b;
    return e !== Pt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(un), this.setHSL(un.h + e, un.s + t, un.l + n);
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
    this.getHSL(un), e.getHSL(tr);
    const n = Fr(un.h, tr.h, t), r = Fr(un.s, tr.s, t), s = Fr(un.l, tr.l, t);
    return this.setHSL(n, r, s), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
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
const pt = /* @__PURE__ */ new Be();
Be.NAMES = _l;
let Eh = 0;
class $i extends yi {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(e) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Eh++ }), this.uuid = Hi(), this.name = "", this.blending = hi, this.side = vn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = ps, this.blendDst = ms, this.blendEquation = Ln, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Be(0, 0, 0), this.blendAlpha = 0, this.depthFunc = pi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Wa, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Xn, this.stencilZFail = Xn, this.stencilZPass = Xn, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        const r = this[t];
        if (r === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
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
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== hi && (n.blending = this.blending), this.side !== vn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== ps && (n.blendSrc = this.blendSrc), this.blendDst !== ms && (n.blendDst = this.blendDst), this.blendEquation !== Ln && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== pi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Wa && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Xn && (n.stencilFail = this.stencilFail), this.stencilZFail !== Xn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Xn && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const a = [];
      for (const o in s) {
        const l = s[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      const s = r(e.textures), a = r(e.images);
      s.length > 0 && (n.textures = s), a.length > 0 && (n.images = a);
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
      const r = t.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s)
        n[s] = t[s].clone();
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
class Ii extends $i {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.color = new Be(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wt(), this.combine = Jo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const at = /* @__PURE__ */ new H(), nr = /* @__PURE__ */ new Ge();
class $t {
  constructor(e, t, n = !1) {
    if (Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Xa, this.updateRanges = [], this.gpuType = tn, this.version = 0;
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
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[n + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        nr.fromBufferAttribute(this, t), nr.applyMatrix3(e), this.setXY(t, nr.x, nr.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        at.fromBufferAttribute(this, t), at.applyMatrix3(e), this.setXYZ(t, at.x, at.y, at.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      at.fromBufferAttribute(this, t), at.applyMatrix4(e), this.setXYZ(t, at.x, at.y, at.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      at.fromBufferAttribute(this, t), at.applyNormalMatrix(e), this.setXYZ(t, at.x, at.y, at.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      at.fromBufferAttribute(this, t), at.transformDirection(e), this.setXYZ(t, at.x, at.y, at.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Ai(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = Mt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Ai(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = Mt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Ai(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = Mt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Ai(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = Mt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Ai(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = Mt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = Mt(t, this.array), n = Mt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = Mt(t, this.array), n = Mt(n, this.array), r = Mt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = Mt(t, this.array), n = Mt(n, this.array), r = Mt(r, this.array), s = Mt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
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
    return this.name !== "" && (e.name = this.name), this.usage !== Xa && (e.usage = this.usage), e;
  }
}
class gl extends $t {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class vl extends $t {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class On extends $t {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
let bh = 0;
const Rt = /* @__PURE__ */ new it(), es = /* @__PURE__ */ new _t(), ni = /* @__PURE__ */ new H(), wt = /* @__PURE__ */ new Gi(), Pi = /* @__PURE__ */ new Gi(), ht = /* @__PURE__ */ new H();
class Gn extends yi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: bh++ }), this.uuid = Hi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (ul(e) ? vl : gl)(e, 1) : this.index = e, this;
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
      const s = new Le().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(e) {
    return Rt.makeRotationFromQuaternion(e), this.applyMatrix4(Rt), this;
  }
  rotateX(e) {
    return Rt.makeRotationX(e), this.applyMatrix4(Rt), this;
  }
  rotateY(e) {
    return Rt.makeRotationY(e), this.applyMatrix4(Rt), this;
  }
  rotateZ(e) {
    return Rt.makeRotationZ(e), this.applyMatrix4(Rt), this;
  }
  translate(e, t, n) {
    return Rt.makeTranslation(e, t, n), this.applyMatrix4(Rt), this;
  }
  scale(e, t, n) {
    return Rt.makeScale(e, t, n), this.applyMatrix4(Rt), this;
  }
  lookAt(e) {
    return es.lookAt(e), es.updateMatrix(), this.applyMatrix4(es.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ni).negate(), this.translate(ni.x, ni.y, ni.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const a = e[r];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new On(n, 3));
    } else {
      for (let n = 0, r = t.count; n < r; n++) {
        const s = e[n];
        t.setXYZ(n, s.x, s.y, s.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Gi());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new H(-1 / 0, -1 / 0, -1 / 0),
        new H(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, r = t.length; n < r; n++) {
          const s = t[n];
          wt.setFromBufferAttribute(s), this.morphTargetsRelative ? (ht.addVectors(this.boundingBox.min, wt.min), this.boundingBox.expandByPoint(ht), ht.addVectors(this.boundingBox.max, wt.max), this.boundingBox.expandByPoint(ht)) : (this.boundingBox.expandByPoint(wt.min), this.boundingBox.expandByPoint(wt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ga());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new H(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (wt.setFromBufferAttribute(e), t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s];
          Pi.setFromBufferAttribute(o), this.morphTargetsRelative ? (ht.addVectors(wt.min, Pi.min), wt.expandByPoint(ht), ht.addVectors(wt.max, Pi.max), wt.expandByPoint(ht)) : (wt.expandByPoint(Pi.min), wt.expandByPoint(Pi.max));
        }
      wt.getCenter(n);
      let r = 0;
      for (let s = 0, a = e.count; s < a; s++)
        ht.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(ht));
      if (t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s], l = this.morphTargetsRelative;
          for (let c = 0, d = o.count; c < d; c++)
            ht.fromBufferAttribute(o, c), l && (ni.fromBufferAttribute(e, c), ht.add(ni)), r = Math.max(r, n.distanceToSquared(ht));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new $t(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let I = 0; I < n.count; I++)
      o[I] = new H(), l[I] = new H();
    const c = new H(), d = new H(), u = new H(), f = new Ge(), m = new Ge(), g = new Ge(), M = new H(), p = new H();
    function h(I, y, x) {
      c.fromBufferAttribute(n, I), d.fromBufferAttribute(n, y), u.fromBufferAttribute(n, x), f.fromBufferAttribute(s, I), m.fromBufferAttribute(s, y), g.fromBufferAttribute(s, x), d.sub(c), u.sub(c), m.sub(f), g.sub(f);
      const w = 1 / (m.x * g.y - g.x * m.y);
      isFinite(w) && (M.copy(d).multiplyScalar(g.y).addScaledVector(u, -m.y).multiplyScalar(w), p.copy(u).multiplyScalar(m.x).addScaledVector(d, -g.x).multiplyScalar(w), o[I].add(M), o[y].add(M), o[x].add(M), l[I].add(p), l[y].add(p), l[x].add(p));
    }
    let T = this.groups;
    T.length === 0 && (T = [{
      start: 0,
      count: e.count
    }]);
    for (let I = 0, y = T.length; I < y; ++I) {
      const x = T[I], w = x.start, X = x.count;
      for (let B = w, q = w + X; B < q; B += 3)
        h(
          e.getX(B + 0),
          e.getX(B + 1),
          e.getX(B + 2)
        );
    }
    const b = new H(), S = new H(), k = new H(), R = new H();
    function C(I) {
      k.fromBufferAttribute(r, I), R.copy(k);
      const y = o[I];
      b.copy(y), b.sub(k.multiplyScalar(k.dot(y))).normalize(), S.crossVectors(R, y);
      const w = S.dot(l[I]) < 0 ? -1 : 1;
      a.setXYZW(I, b.x, b.y, b.z, w);
    }
    for (let I = 0, y = T.length; I < y; ++I) {
      const x = T[I], w = x.start, X = x.count;
      for (let B = w, q = w + X; B < q; B += 3)
        C(e.getX(B + 0)), C(e.getX(B + 1)), C(e.getX(B + 2));
    }
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new $t(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, m = n.count; f < m; f++)
          n.setXYZ(f, 0, 0, 0);
      const r = new H(), s = new H(), a = new H(), o = new H(), l = new H(), c = new H(), d = new H(), u = new H();
      if (e)
        for (let f = 0, m = e.count; f < m; f += 3) {
          const g = e.getX(f + 0), M = e.getX(f + 1), p = e.getX(f + 2);
          r.fromBufferAttribute(t, g), s.fromBufferAttribute(t, M), a.fromBufferAttribute(t, p), d.subVectors(a, s), u.subVectors(r, s), d.cross(u), o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, M), c.fromBufferAttribute(n, p), o.add(d), l.add(d), c.add(d), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(M, l.x, l.y, l.z), n.setXYZ(p, c.x, c.y, c.z);
        }
      else
        for (let f = 0, m = t.count; f < m; f += 3)
          r.fromBufferAttribute(t, f + 0), s.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t, f + 2), d.subVectors(a, s), u.subVectors(r, s), d.cross(u), n.setXYZ(f + 0, d.x, d.y, d.z), n.setXYZ(f + 1, d.x, d.y, d.z), n.setXYZ(f + 2, d.x, d.y, d.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      ht.fromBufferAttribute(e, t), ht.normalize(), e.setXYZ(t, ht.x, ht.y, ht.z);
  }
  toNonIndexed() {
    function e(o, l) {
      const c = o.array, d = o.itemSize, u = o.normalized, f = new c.constructor(l.length * d);
      let m = 0, g = 0;
      for (let M = 0, p = l.length; M < p; M++) {
        o.isInterleavedBufferAttribute ? m = l[M] * o.data.stride + o.offset : m = l[M] * d;
        for (let h = 0; h < d; h++)
          f[g++] = c[m++];
      }
      return new $t(f, d, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new Gn(), n = this.index.array, r = this.attributes;
    for (const o in r) {
      const l = r[o], c = e(l, n);
      t.setAttribute(o, c);
    }
    const s = this.morphAttributes;
    for (const o in s) {
      const l = [], c = s[o];
      for (let d = 0, u = c.length; d < u; d++) {
        const f = c[d], m = e(f, n);
        l.push(m);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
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
    const r = {};
    let s = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], d = [];
      for (let u = 0, f = c.length; u < f; u++) {
        const m = c[u];
        d.push(m.toJSON(e.data));
      }
      d.length > 0 && (r[l] = d, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = {
      center: o.center.toArray(),
      radius: o.radius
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
    const r = e.attributes;
    for (const c in r) {
      const d = r[c];
      this.setAttribute(c, d.clone(t));
    }
    const s = e.morphAttributes;
    for (const c in s) {
      const d = [], u = s[c];
      for (let f = 0, m = u.length; f < m; f++)
        d.push(u[f].clone(t));
      this.morphAttributes[c] = d;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let c = 0, d = a.length; c < d; c++) {
      const u = a[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const co = /* @__PURE__ */ new it(), An = /* @__PURE__ */ new ml(), ir = /* @__PURE__ */ new ga(), ho = /* @__PURE__ */ new H(), rr = /* @__PURE__ */ new H(), sr = /* @__PURE__ */ new H(), ar = /* @__PURE__ */ new H(), ts = /* @__PURE__ */ new H(), or = /* @__PURE__ */ new H(), uo = /* @__PURE__ */ new H(), lr = /* @__PURE__ */ new H();
class nt extends _t {
  constructor(e = new Gn(), t = new Ii()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, a = r.length; s < a; s++) {
          const o = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const o = this.morphTargetInfluences;
    if (s && o) {
      or.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        const d = o[l], u = s[l];
        d !== 0 && (ts.fromBufferAttribute(u, e), a ? or.addScaledVector(ts, d) : or.addScaledVector(ts.sub(t), d));
      }
      t.add(or);
    }
    return t;
  }
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ir.copy(n.boundingSphere), ir.applyMatrix4(s), An.copy(e.ray).recast(e.near), !(ir.containsPoint(An.origin) === !1 && (An.intersectSphere(ir, ho) === null || An.origin.distanceToSquared(ho) > (e.far - e.near) ** 2)) && (co.copy(s).invert(), An.copy(e.ray).applyMatrix4(co), !(n.boundingBox !== null && An.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, An)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, a = this.material, o = s.index, l = s.attributes.position, c = s.attributes.uv, d = s.attributes.uv1, u = s.attributes.normal, f = s.groups, m = s.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, M = f.length; g < M; g++) {
          const p = f[g], h = a[p.materialIndex], T = Math.max(p.start, m.start), b = Math.min(o.count, Math.min(p.start + p.count, m.start + m.count));
          for (let S = T, k = b; S < k; S += 3) {
            const R = o.getX(S), C = o.getX(S + 1), I = o.getX(S + 2);
            r = cr(this, h, e, n, c, d, u, R, C, I), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = p.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, m.start), M = Math.min(o.count, m.start + m.count);
        for (let p = g, h = M; p < h; p += 3) {
          const T = o.getX(p), b = o.getX(p + 1), S = o.getX(p + 2);
          r = cr(this, a, e, n, c, d, u, T, b, S), r && (r.faceIndex = Math.floor(p / 3), t.push(r));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let g = 0, M = f.length; g < M; g++) {
          const p = f[g], h = a[p.materialIndex], T = Math.max(p.start, m.start), b = Math.min(l.count, Math.min(p.start + p.count, m.start + m.count));
          for (let S = T, k = b; S < k; S += 3) {
            const R = S, C = S + 1, I = S + 2;
            r = cr(this, h, e, n, c, d, u, R, C, I), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = p.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, m.start), M = Math.min(l.count, m.start + m.count);
        for (let p = g, h = M; p < h; p += 3) {
          const T = p, b = p + 1, S = p + 2;
          r = cr(this, a, e, n, c, d, u, T, b, S), r && (r.faceIndex = Math.floor(p / 3), t.push(r));
        }
      }
  }
}
function Th(i, e, t, n, r, s, a, o) {
  let l;
  if (e.side === Et ? l = n.intersectTriangle(a, s, r, !0, o) : l = n.intersectTriangle(r, s, a, e.side === vn, o), l === null) return null;
  lr.copy(o), lr.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(lr);
  return c < t.near || c > t.far ? null : {
    distance: c,
    point: lr.clone(),
    object: i
  };
}
function cr(i, e, t, n, r, s, a, o, l, c) {
  i.getVertexPosition(o, rr), i.getVertexPosition(l, sr), i.getVertexPosition(c, ar);
  const d = Th(i, e, t, n, rr, sr, ar, uo);
  if (d) {
    const u = new H();
    Ot.getBarycoord(uo, rr, sr, ar, u), r && (d.uv = Ot.getInterpolatedAttribute(r, o, l, c, u, new Ge())), s && (d.uv1 = Ot.getInterpolatedAttribute(s, o, l, c, u, new Ge())), a && (d.normal = Ot.getInterpolatedAttribute(a, o, l, c, u, new H()), d.normal.dot(n.direction) > 0 && d.normal.multiplyScalar(-1));
    const f = {
      a: o,
      b: l,
      c,
      normal: new H(),
      materialIndex: 0
    };
    Ot.getNormal(rr, sr, ar, f.normal), d.face = f, d.barycoord = u;
  }
  return d;
}
class mt extends Gn {
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: n,
      widthSegments: r,
      heightSegments: s,
      depthSegments: a
    };
    const o = this;
    r = Math.floor(r), s = Math.floor(s), a = Math.floor(a);
    const l = [], c = [], d = [], u = [];
    let f = 0, m = 0;
    g("z", "y", "x", -1, -1, n, t, e, a, s, 0), g("z", "y", "x", 1, -1, n, t, -e, a, s, 1), g("x", "z", "y", 1, 1, e, n, t, r, a, 2), g("x", "z", "y", 1, -1, e, n, -t, r, a, 3), g("x", "y", "z", 1, -1, e, t, n, r, s, 4), g("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(l), this.setAttribute("position", new On(c, 3)), this.setAttribute("normal", new On(d, 3)), this.setAttribute("uv", new On(u, 2));
    function g(M, p, h, T, b, S, k, R, C, I, y) {
      const x = S / C, w = k / I, X = S / 2, B = k / 2, q = R / 2, J = C + 1, G = I + 1;
      let Z = 0, V = 0;
      const se = new H();
      for (let ae = 0; ae < G; ae++) {
        const fe = ae * w - B;
        for (let A = 0; A < J; A++) {
          const Q = A * x - X;
          se[M] = Q * T, se[p] = fe * b, se[h] = q, c.push(se.x, se.y, se.z), se[M] = 0, se[p] = 0, se[h] = R > 0 ? 1 : -1, d.push(se.x, se.y, se.z), u.push(A / C), u.push(1 - ae / I), Z += 1;
        }
      }
      for (let ae = 0; ae < I; ae++)
        for (let fe = 0; fe < C; fe++) {
          const A = f + fe + J * ae, Q = f + fe + J * (ae + 1), N = f + (fe + 1) + J * (ae + 1), $ = f + (fe + 1) + J * ae;
          l.push(A, Q, $), l.push(Q, N, $), V += 6;
        }
      o.addGroup(m, V, y), m += V, f += Z;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new mt(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function xi(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone() : Array.isArray(r) ? e[t][n] = r.slice() : e[t][n] = r;
    }
  }
  return e;
}
function gt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = xi(i[t]);
    for (const r in n)
      e[r] = n[r];
  }
  return e;
}
function Ah(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function xl(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : He.workingColorSpace;
}
const wh = { clone: xi, merge: gt };
var Ch = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Rh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class xn extends $i {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Ch, this.fragmentShader = Rh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = xi(e.uniforms), this.uniformsGroups = Ah(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const a = this.uniforms[r].value;
      a && a.isTexture ? t.uniforms[r] = {
        type: "t",
        value: a.toJSON(e).uuid
      } : a && a.isColor ? t.uniforms[r] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? t.uniforms[r] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? t.uniforms[r] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? t.uniforms[r] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? t.uniforms[r] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? t.uniforms[r] = {
        type: "m4",
        value: a.toArray()
      } : t.uniforms[r] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}
class Ml extends _t {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new it(), this.projectionMatrix = new it(), this.projectionMatrixInverse = new it(), this.coordinateSystem = nn;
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
const fn = /* @__PURE__ */ new H(), fo = /* @__PURE__ */ new Ge(), po = /* @__PURE__ */ new Ge();
class Dt extends Ml {
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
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
    this.fov = Qs * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const e = Math.tan(Nr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Qs * 2 * Math.atan(
      Math.tan(Nr * 0.5 * this.fov) / this.zoom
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
    fn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(fn.x, fn.y).multiplyScalar(-e / fn.z), fn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(fn.x, fn.y).multiplyScalar(-e / fn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, fo, po), t.subVectors(po, fo);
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
  setViewOffset(e, t, n, r, s, a) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Nr * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      s += a.offsetX * r / l, t -= a.offsetY * n / c, r *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (s += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const ii = -90, ri = 1;
class Ph extends _t {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new Dt(ii, ri, e, t);
    r.layers = this.layers, this.add(r);
    const s = new Dt(ii, ri, e, t);
    s.layers = this.layers, this.add(s);
    const a = new Dt(ii, ri, e, t);
    a.layers = this.layers, this.add(a);
    const o = new Dt(ii, ri, e, t);
    o.layers = this.layers, this.add(o);
    const l = new Dt(ii, ri, e, t);
    l.layers = this.layers, this.add(l);
    const c = new Dt(ii, ri, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, a, o, l] = t;
    for (const c of t) this.remove(c);
    if (e === nn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === Er)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t)
      this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, a, o, l, c, d] = this.children, u = e.getRenderTarget(), f = e.getActiveCubeFace(), m = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = !1;
    const M = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0, r), e.render(t, s), e.setRenderTarget(n, 1, r), e.render(t, a), e.setRenderTarget(n, 2, r), e.render(t, o), e.setRenderTarget(n, 3, r), e.render(t, l), e.setRenderTarget(n, 4, r), e.render(t, c), n.texture.generateMipmaps = M, e.setRenderTarget(n, 5, r), e.render(t, d), e.setRenderTarget(u, f, m), e.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class yl extends bt {
  constructor(e, t, n, r, s, a, o, l, c, d) {
    e = e !== void 0 ? e : [], t = t !== void 0 ? t : mi, super(e, t, n, r, s, a, o, l, c, d), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Dh extends Hn {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new yl(r, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : !1, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : Gt;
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
    }, r = new mt(5, 5, 5), s = new xn({
      name: "CubemapFromEquirect",
      uniforms: xi(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Et,
      blending: _n
    });
    s.uniforms.tEquirect.value = t;
    const a = new nt(r, s), o = t.minFilter;
    return t.minFilter === Fn && (t.minFilter = Gt), new Ph(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(e, t, n, r) {
    const s = e.getRenderTarget();
    for (let a = 0; a < 6; a++)
      e.setRenderTarget(this, a), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
const ns = /* @__PURE__ */ new H(), Lh = /* @__PURE__ */ new H(), Uh = /* @__PURE__ */ new Le();
class Pn {
  constructor(e = new H(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    const r = ns.subVectors(n, t).cross(Lh.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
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
    const n = e.delta(ns), r = this.normal.dot(n);
    if (r === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / r;
    return s < 0 || s > 1 ? null : t.copy(e.start).addScaledVector(n, s);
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
    const n = t || Uh.getNormalMatrix(e), r = this.coplanarPoint(ns).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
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
const wn = /* @__PURE__ */ new ga(), hr = /* @__PURE__ */ new H();
class xa {
  constructor(e = new Pn(), t = new Pn(), n = new Pn(), r = new Pn(), s = new Pn(), a = new Pn()) {
    this.planes = [e, t, n, r, s, a];
  }
  set(e, t, n, r, s, a) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(s), o[5].copy(a), this;
  }
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = nn) {
    const n = this.planes, r = e.elements, s = r[0], a = r[1], o = r[2], l = r[3], c = r[4], d = r[5], u = r[6], f = r[7], m = r[8], g = r[9], M = r[10], p = r[11], h = r[12], T = r[13], b = r[14], S = r[15];
    if (n[0].setComponents(l - s, f - c, p - m, S - h).normalize(), n[1].setComponents(l + s, f + c, p + m, S + h).normalize(), n[2].setComponents(l + a, f + d, p + g, S + T).normalize(), n[3].setComponents(l - a, f - d, p - g, S - T).normalize(), n[4].setComponents(l - o, f - u, p - M, S - b).normalize(), t === nn)
      n[5].setComponents(l + o, f + u, p + M, S + b).normalize();
    else if (t === Er)
      n[5].setComponents(o, u, M, b).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(wn);
  }
  intersectsSprite(e) {
    return wn.center.set(0, 0, 0), wn.radius = 0.7071067811865476, wn.applyMatrix4(e.matrixWorld), this.intersectsSphere(wn);
  }
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (hr.x = r.normal.x > 0 ? e.max.x : e.min.x, hr.y = r.normal.y > 0 ? e.max.y : e.min.y, hr.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(hr) < 0)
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
function Sl() {
  let i = null, e = !1, t = null, n = null;
  function r(s, a) {
    t(s, a), n = i.requestAnimationFrame(r);
  }
  return {
    start: function() {
      e !== !0 && t !== null && (n = i.requestAnimationFrame(r), e = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), e = !1;
    },
    setAnimationLoop: function(s) {
      t = s;
    },
    setContext: function(s) {
      i = s;
    }
  };
}
function Ih(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    const c = o.array, d = o.usage, u = c.byteLength, f = i.createBuffer();
    i.bindBuffer(l, f), i.bufferData(l, c, d), o.onUploadCallback();
    let m;
    if (c instanceof Float32Array)
      m = i.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? m = i.HALF_FLOAT : m = i.UNSIGNED_SHORT;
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
      buffer: f,
      type: m,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function n(o, l, c) {
    const d = l.array, u = l.updateRanges;
    if (i.bindBuffer(c, o), u.length === 0)
      i.bufferSubData(c, 0, d);
    else {
      u.sort((m, g) => m.start - g.start);
      let f = 0;
      for (let m = 1; m < u.length; m++) {
        const g = u[f], M = u[m];
        M.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          M.start + M.count - g.start
        ) : (++f, u[f] = M);
      }
      u.length = f + 1;
      for (let m = 0, g = u.length; m < g; m++) {
        const M = u[m];
        i.bufferSubData(
          c,
          M.start * d.BYTES_PER_ELEMENT,
          d,
          M.start,
          M.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function s(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = e.get(o);
    l && (i.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const d = e.get(o);
      (!d || d.version < o.version) && e.set(o, {
        buffer: o.buffer,
        type: o.type,
        bytesPerElement: o.elementSize,
        version: o.version
      });
      return;
    }
    const c = e.get(o);
    if (c === void 0)
      e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: a
  };
}
class Rr extends Gn {
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: n,
      heightSegments: r
    };
    const s = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(r), c = o + 1, d = l + 1, u = e / o, f = t / l, m = [], g = [], M = [], p = [];
    for (let h = 0; h < d; h++) {
      const T = h * f - a;
      for (let b = 0; b < c; b++) {
        const S = b * u - s;
        g.push(S, -T, 0), M.push(0, 0, 1), p.push(b / o), p.push(1 - h / l);
      }
    }
    for (let h = 0; h < l; h++)
      for (let T = 0; T < o; T++) {
        const b = T + c * h, S = T + c * (h + 1), k = T + 1 + c * (h + 1), R = T + 1 + c * h;
        m.push(b, S, R), m.push(S, k, R);
      }
    this.setIndex(m), this.setAttribute("position", new On(g, 3)), this.setAttribute("normal", new On(M, 3)), this.setAttribute("uv", new On(p, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Rr(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
var Nh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Fh = `#ifdef USE_ALPHAHASH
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
#endif`, Oh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Bh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, zh = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, kh = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Hh = `#ifdef USE_AOMAP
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
#endif`, Vh = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Gh = `#ifdef USE_BATCHING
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
#endif`, $h = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Wh = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Xh = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, qh = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Yh = `#ifdef USE_IRIDESCENCE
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
#endif`, jh = `#ifdef USE_BUMPMAP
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
#endif`, Kh = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Zh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Jh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Qh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, ed = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, td = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, nd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, id = `#if defined( USE_COLOR_ALPHA )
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
#endif`, rd = `#define PI 3.141592653589793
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
} // validated`, sd = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, ad = `vec3 transformedNormal = objectNormal;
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
#endif`, od = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, ld = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, cd = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, hd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, dd = "gl_FragColor = linearToOutputTexel( gl_FragColor );", ud = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, fd = `#ifdef USE_ENVMAP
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
#endif`, pd = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, md = `#ifdef USE_ENVMAP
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
#endif`, _d = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, gd = `#ifdef USE_ENVMAP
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
#endif`, vd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, xd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Md = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, yd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Sd = `#ifdef USE_GRADIENTMAP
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
}`, Ed = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, bd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Td = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Ad = `uniform bool receiveShadow;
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
#endif`, wd = `#ifdef USE_ENVMAP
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
#endif`, Cd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Rd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Pd = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Dd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Ld = `PhysicalMaterial material;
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
#endif`, Ud = `struct PhysicalMaterial {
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
}`, Id = `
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
#endif`, Nd = `#if defined( RE_IndirectDiffuse )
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
#endif`, Fd = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Od = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Bd = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, zd = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, kd = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Hd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Vd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Gd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, $d = `#if defined( USE_POINTS_UV )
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
#endif`, Wd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Xd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, qd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Yd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, jd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Kd = `#ifdef USE_MORPHTARGETS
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
#endif`, Zd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Jd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Qd = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, eu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, tu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, nu = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, iu = `#ifdef USE_NORMALMAP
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
#endif`, ru = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, su = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, au = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, ou = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, lu = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, cu = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, hu = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, du = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, uu = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, fu = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, pu = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, mu = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, _u = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, gu = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, vu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, xu = `float getShadowMask() {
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
}`, Mu = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, yu = `#ifdef USE_SKINNING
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
#endif`, Su = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Eu = `#ifdef USE_SKINNING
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
#endif`, bu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Tu = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Au = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, wu = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Cu = `#ifdef USE_TRANSMISSION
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
#endif`, Ru = `#ifdef USE_TRANSMISSION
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
#endif`, Pu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Du = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Lu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Uu = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Iu = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Nu = `uniform sampler2D t2D;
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
}`, Fu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ou = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Bu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, zu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, ku = `#include <common>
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
}`, Hu = `#if DEPTH_PACKING == 3200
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
}`, Vu = `#define DISTANCE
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
}`, Gu = `#define DISTANCE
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
}`, $u = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Wu = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Xu = `uniform float scale;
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
}`, qu = `uniform vec3 diffuse;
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
}`, Yu = `#include <common>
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
}`, ju = `uniform vec3 diffuse;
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
}`, Ku = `#define LAMBERT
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
}`, Zu = `#define LAMBERT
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
}`, Ju = `#define MATCAP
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
}`, Qu = `#define MATCAP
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
}`, ef = `#define NORMAL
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
}`, tf = `#define NORMAL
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
}`, nf = `#define PHONG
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
}`, rf = `#define PHONG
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
}`, sf = `#define STANDARD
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
}`, af = `#define STANDARD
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
}`, of = `#define TOON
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
}`, lf = `#define TOON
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
}`, cf = `uniform float size;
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
}`, hf = `uniform vec3 diffuse;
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
}`, df = `#include <common>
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
}`, uf = `uniform vec3 color;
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
}`, ff = `uniform float rotation;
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
}`, pf = `uniform vec3 diffuse;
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
}`, Ie = {
  alphahash_fragment: Nh,
  alphahash_pars_fragment: Fh,
  alphamap_fragment: Oh,
  alphamap_pars_fragment: Bh,
  alphatest_fragment: zh,
  alphatest_pars_fragment: kh,
  aomap_fragment: Hh,
  aomap_pars_fragment: Vh,
  batching_pars_vertex: Gh,
  batching_vertex: $h,
  begin_vertex: Wh,
  beginnormal_vertex: Xh,
  bsdfs: qh,
  iridescence_fragment: Yh,
  bumpmap_pars_fragment: jh,
  clipping_planes_fragment: Kh,
  clipping_planes_pars_fragment: Zh,
  clipping_planes_pars_vertex: Jh,
  clipping_planes_vertex: Qh,
  color_fragment: ed,
  color_pars_fragment: td,
  color_pars_vertex: nd,
  color_vertex: id,
  common: rd,
  cube_uv_reflection_fragment: sd,
  defaultnormal_vertex: ad,
  displacementmap_pars_vertex: od,
  displacementmap_vertex: ld,
  emissivemap_fragment: cd,
  emissivemap_pars_fragment: hd,
  colorspace_fragment: dd,
  colorspace_pars_fragment: ud,
  envmap_fragment: fd,
  envmap_common_pars_fragment: pd,
  envmap_pars_fragment: md,
  envmap_pars_vertex: _d,
  envmap_physical_pars_fragment: wd,
  envmap_vertex: gd,
  fog_vertex: vd,
  fog_pars_vertex: xd,
  fog_fragment: Md,
  fog_pars_fragment: yd,
  gradientmap_pars_fragment: Sd,
  lightmap_pars_fragment: Ed,
  lights_lambert_fragment: bd,
  lights_lambert_pars_fragment: Td,
  lights_pars_begin: Ad,
  lights_toon_fragment: Cd,
  lights_toon_pars_fragment: Rd,
  lights_phong_fragment: Pd,
  lights_phong_pars_fragment: Dd,
  lights_physical_fragment: Ld,
  lights_physical_pars_fragment: Ud,
  lights_fragment_begin: Id,
  lights_fragment_maps: Nd,
  lights_fragment_end: Fd,
  logdepthbuf_fragment: Od,
  logdepthbuf_pars_fragment: Bd,
  logdepthbuf_pars_vertex: zd,
  logdepthbuf_vertex: kd,
  map_fragment: Hd,
  map_pars_fragment: Vd,
  map_particle_fragment: Gd,
  map_particle_pars_fragment: $d,
  metalnessmap_fragment: Wd,
  metalnessmap_pars_fragment: Xd,
  morphinstance_vertex: qd,
  morphcolor_vertex: Yd,
  morphnormal_vertex: jd,
  morphtarget_pars_vertex: Kd,
  morphtarget_vertex: Zd,
  normal_fragment_begin: Jd,
  normal_fragment_maps: Qd,
  normal_pars_fragment: eu,
  normal_pars_vertex: tu,
  normal_vertex: nu,
  normalmap_pars_fragment: iu,
  clearcoat_normal_fragment_begin: ru,
  clearcoat_normal_fragment_maps: su,
  clearcoat_pars_fragment: au,
  iridescence_pars_fragment: ou,
  opaque_fragment: lu,
  packing: cu,
  premultiplied_alpha_fragment: hu,
  project_vertex: du,
  dithering_fragment: uu,
  dithering_pars_fragment: fu,
  roughnessmap_fragment: pu,
  roughnessmap_pars_fragment: mu,
  shadowmap_pars_fragment: _u,
  shadowmap_pars_vertex: gu,
  shadowmap_vertex: vu,
  shadowmask_pars_fragment: xu,
  skinbase_vertex: Mu,
  skinning_pars_vertex: yu,
  skinning_vertex: Su,
  skinnormal_vertex: Eu,
  specularmap_fragment: bu,
  specularmap_pars_fragment: Tu,
  tonemapping_fragment: Au,
  tonemapping_pars_fragment: wu,
  transmission_fragment: Cu,
  transmission_pars_fragment: Ru,
  uv_pars_fragment: Pu,
  uv_pars_vertex: Du,
  uv_vertex: Lu,
  worldpos_vertex: Uu,
  background_vert: Iu,
  background_frag: Nu,
  backgroundCube_vert: Fu,
  backgroundCube_frag: Ou,
  cube_vert: Bu,
  cube_frag: zu,
  depth_vert: ku,
  depth_frag: Hu,
  distanceRGBA_vert: Vu,
  distanceRGBA_frag: Gu,
  equirect_vert: $u,
  equirect_frag: Wu,
  linedashed_vert: Xu,
  linedashed_frag: qu,
  meshbasic_vert: Yu,
  meshbasic_frag: ju,
  meshlambert_vert: Ku,
  meshlambert_frag: Zu,
  meshmatcap_vert: Ju,
  meshmatcap_frag: Qu,
  meshnormal_vert: ef,
  meshnormal_frag: tf,
  meshphong_vert: nf,
  meshphong_frag: rf,
  meshphysical_vert: sf,
  meshphysical_frag: af,
  meshtoon_vert: of,
  meshtoon_frag: lf,
  points_vert: cf,
  points_frag: hf,
  shadow_vert: df,
  shadow_frag: uf,
  sprite_vert: ff,
  sprite_frag: pf
}, oe = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Be(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Le() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Le() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Le() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Le() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Le() },
    normalScale: { value: /* @__PURE__ */ new Ge(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Le() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Le() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Be(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new Be(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Le() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Le() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Be(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new Ge(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Le() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Le() },
    alphaTest: { value: 0 }
  }
}, Vt = {
  basic: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.fog
    ]),
    vertexShader: Ie.meshbasic_vert,
    fragmentShader: Ie.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Be(0) }
      }
    ]),
    vertexShader: Ie.meshlambert_vert,
    fragmentShader: Ie.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Be(0) },
        specular: { value: /* @__PURE__ */ new Be(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Ie.meshphong_vert,
    fragmentShader: Ie.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.roughnessmap,
      oe.metalnessmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Be(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ie.meshphysical_vert,
    fragmentShader: Ie.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.gradientmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Be(0) }
      }
    ]),
    vertexShader: Ie.meshtoon_vert,
    fragmentShader: Ie.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Ie.meshmatcap_vert,
    fragmentShader: Ie.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ gt([
      oe.points,
      oe.fog
    ]),
    vertexShader: Ie.points_vert,
    fragmentShader: Ie.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Ie.linedashed_vert,
    fragmentShader: Ie.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.displacementmap
    ]),
    vertexShader: Ie.depth_vert,
    fragmentShader: Ie.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ie.meshnormal_vert,
    fragmentShader: Ie.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ gt([
      oe.sprite,
      oe.fog
    ]),
    vertexShader: Ie.sprite_vert,
    fragmentShader: Ie.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Le() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Ie.background_vert,
    fragmentShader: Ie.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Le() }
    },
    vertexShader: Ie.backgroundCube_vert,
    fragmentShader: Ie.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Ie.cube_vert,
    fragmentShader: Ie.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Ie.equirect_vert,
    fragmentShader: Ie.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ gt([
      oe.common,
      oe.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new H() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Ie.distanceRGBA_vert,
    fragmentShader: Ie.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ gt([
      oe.lights,
      oe.fog,
      {
        color: { value: /* @__PURE__ */ new Be(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ie.shadow_vert,
    fragmentShader: Ie.shadow_frag
  }
};
Vt.physical = {
  uniforms: /* @__PURE__ */ gt([
    Vt.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Le() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Le() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new Ge(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Le() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Le() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Le() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Be(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Le() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Le() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Le() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new Ge() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Le() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Be(0) },
      specularColor: { value: /* @__PURE__ */ new Be(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Le() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Le() },
      anisotropyVector: { value: /* @__PURE__ */ new Ge() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Le() }
    }
  ]),
  vertexShader: Ie.meshphysical_vert,
  fragmentShader: Ie.meshphysical_frag
};
const dr = { r: 0, b: 0, g: 0 }, Cn = /* @__PURE__ */ new Wt(), mf = /* @__PURE__ */ new it();
function _f(i, e, t, n, r, s, a) {
  const o = new Be(0);
  let l = s === !0 ? 0 : 1, c, d, u = null, f = 0, m = null;
  function g(T) {
    let b = T.isScene === !0 ? T.background : null;
    return b && b.isTexture && (b = (T.backgroundBlurriness > 0 ? t : e).get(b)), b;
  }
  function M(T) {
    let b = !1;
    const S = g(T);
    S === null ? h(o, l) : S && S.isColor && (h(S, 1), b = !0);
    const k = i.xr.getEnvironmentBlendMode();
    k === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : k === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i.autoClear || b) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(T, b) {
    const S = g(b);
    S && (S.isCubeTexture || S.mapping === wr) ? (d === void 0 && (d = new nt(
      new mt(1, 1, 1),
      new xn({
        name: "BackgroundCubeMaterial",
        uniforms: xi(Vt.backgroundCube.uniforms),
        vertexShader: Vt.backgroundCube.vertexShader,
        fragmentShader: Vt.backgroundCube.fragmentShader,
        side: Et,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), d.geometry.deleteAttribute("normal"), d.geometry.deleteAttribute("uv"), d.onBeforeRender = function(k, R, C) {
      this.matrixWorld.copyPosition(C.matrixWorld);
    }, Object.defineProperty(d.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), r.update(d)), Cn.copy(b.backgroundRotation), Cn.x *= -1, Cn.y *= -1, Cn.z *= -1, S.isCubeTexture && S.isRenderTargetTexture === !1 && (Cn.y *= -1, Cn.z *= -1), d.material.uniforms.envMap.value = S, d.material.uniforms.flipEnvMap.value = S.isCubeTexture && S.isRenderTargetTexture === !1 ? -1 : 1, d.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, d.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, d.material.uniforms.backgroundRotation.value.setFromMatrix4(mf.makeRotationFromEuler(Cn)), d.material.toneMapped = He.getTransfer(S.colorSpace) !== Ye, (u !== S || f !== S.version || m !== i.toneMapping) && (d.material.needsUpdate = !0, u = S, f = S.version, m = i.toneMapping), d.layers.enableAll(), T.unshift(d, d.geometry, d.material, 0, 0, null)) : S && S.isTexture && (c === void 0 && (c = new nt(
      new Rr(2, 2),
      new xn({
        name: "BackgroundMaterial",
        uniforms: xi(Vt.background.uniforms),
        vertexShader: Vt.background.vertexShader,
        fragmentShader: Vt.background.fragmentShader,
        side: vn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), r.update(c)), c.material.uniforms.t2D.value = S, c.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, c.material.toneMapped = He.getTransfer(S.colorSpace) !== Ye, S.matrixAutoUpdate === !0 && S.updateMatrix(), c.material.uniforms.uvTransform.value.copy(S.matrix), (u !== S || f !== S.version || m !== i.toneMapping) && (c.material.needsUpdate = !0, u = S, f = S.version, m = i.toneMapping), c.layers.enableAll(), T.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function h(T, b) {
    T.getRGB(dr, xl(i)), n.buffers.color.setClear(dr.r, dr.g, dr.b, b, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(T, b = 1) {
      o.set(T), l = b, h(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(T) {
      l = T, h(o, l);
    },
    render: M,
    addToRenderList: p
  };
}
function gf(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = f(null);
  let s = r, a = !1;
  function o(x, w, X, B, q) {
    let J = !1;
    const G = u(B, X, w);
    s !== G && (s = G, c(s.object)), J = m(x, B, X, q), J && g(x, B, X, q), q !== null && e.update(q, i.ELEMENT_ARRAY_BUFFER), (J || a) && (a = !1, S(x, w, X, B), q !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(q).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(x) {
    return i.bindVertexArray(x);
  }
  function d(x) {
    return i.deleteVertexArray(x);
  }
  function u(x, w, X) {
    const B = X.wireframe === !0;
    let q = n[x.id];
    q === void 0 && (q = {}, n[x.id] = q);
    let J = q[w.id];
    J === void 0 && (J = {}, q[w.id] = J);
    let G = J[B];
    return G === void 0 && (G = f(l()), J[B] = G), G;
  }
  function f(x) {
    const w = [], X = [], B = [];
    for (let q = 0; q < t; q++)
      w[q] = 0, X[q] = 0, B[q] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: w,
      enabledAttributes: X,
      attributeDivisors: B,
      object: x,
      attributes: {},
      index: null
    };
  }
  function m(x, w, X, B) {
    const q = s.attributes, J = w.attributes;
    let G = 0;
    const Z = X.getAttributes();
    for (const V in Z)
      if (Z[V].location >= 0) {
        const ae = q[V];
        let fe = J[V];
        if (fe === void 0 && (V === "instanceMatrix" && x.instanceMatrix && (fe = x.instanceMatrix), V === "instanceColor" && x.instanceColor && (fe = x.instanceColor)), ae === void 0 || ae.attribute !== fe || fe && ae.data !== fe.data) return !0;
        G++;
      }
    return s.attributesNum !== G || s.index !== B;
  }
  function g(x, w, X, B) {
    const q = {}, J = w.attributes;
    let G = 0;
    const Z = X.getAttributes();
    for (const V in Z)
      if (Z[V].location >= 0) {
        let ae = J[V];
        ae === void 0 && (V === "instanceMatrix" && x.instanceMatrix && (ae = x.instanceMatrix), V === "instanceColor" && x.instanceColor && (ae = x.instanceColor));
        const fe = {};
        fe.attribute = ae, ae && ae.data && (fe.data = ae.data), q[V] = fe, G++;
      }
    s.attributes = q, s.attributesNum = G, s.index = B;
  }
  function M() {
    const x = s.newAttributes;
    for (let w = 0, X = x.length; w < X; w++)
      x[w] = 0;
  }
  function p(x) {
    h(x, 0);
  }
  function h(x, w) {
    const X = s.newAttributes, B = s.enabledAttributes, q = s.attributeDivisors;
    X[x] = 1, B[x] === 0 && (i.enableVertexAttribArray(x), B[x] = 1), q[x] !== w && (i.vertexAttribDivisor(x, w), q[x] = w);
  }
  function T() {
    const x = s.newAttributes, w = s.enabledAttributes;
    for (let X = 0, B = w.length; X < B; X++)
      w[X] !== x[X] && (i.disableVertexAttribArray(X), w[X] = 0);
  }
  function b(x, w, X, B, q, J, G) {
    G === !0 ? i.vertexAttribIPointer(x, w, X, q, J) : i.vertexAttribPointer(x, w, X, B, q, J);
  }
  function S(x, w, X, B) {
    M();
    const q = B.attributes, J = X.getAttributes(), G = w.defaultAttributeValues;
    for (const Z in J) {
      const V = J[Z];
      if (V.location >= 0) {
        let se = q[Z];
        if (se === void 0 && (Z === "instanceMatrix" && x.instanceMatrix && (se = x.instanceMatrix), Z === "instanceColor" && x.instanceColor && (se = x.instanceColor)), se !== void 0) {
          const ae = se.normalized, fe = se.itemSize, A = e.get(se);
          if (A === void 0) continue;
          const Q = A.buffer, N = A.type, $ = A.bytesPerElement, ie = N === i.INT || N === i.UNSIGNED_INT || se.gpuType === da;
          if (se.isInterleavedBufferAttribute) {
            const te = se.data, pe = te.stride, Te = se.offset;
            if (te.isInstancedInterleavedBuffer) {
              for (let Re = 0; Re < V.locationSize; Re++)
                h(V.location + Re, te.meshPerAttribute);
              x.isInstancedMesh !== !0 && B._maxInstanceCount === void 0 && (B._maxInstanceCount = te.meshPerAttribute * te.count);
            } else
              for (let Re = 0; Re < V.locationSize; Re++)
                p(V.location + Re);
            i.bindBuffer(i.ARRAY_BUFFER, Q);
            for (let Re = 0; Re < V.locationSize; Re++)
              b(
                V.location + Re,
                fe / V.locationSize,
                N,
                ae,
                pe * $,
                (Te + fe / V.locationSize * Re) * $,
                ie
              );
          } else {
            if (se.isInstancedBufferAttribute) {
              for (let te = 0; te < V.locationSize; te++)
                h(V.location + te, se.meshPerAttribute);
              x.isInstancedMesh !== !0 && B._maxInstanceCount === void 0 && (B._maxInstanceCount = se.meshPerAttribute * se.count);
            } else
              for (let te = 0; te < V.locationSize; te++)
                p(V.location + te);
            i.bindBuffer(i.ARRAY_BUFFER, Q);
            for (let te = 0; te < V.locationSize; te++)
              b(
                V.location + te,
                fe / V.locationSize,
                N,
                ae,
                fe * $,
                fe / V.locationSize * te * $,
                ie
              );
          }
        } else if (G !== void 0) {
          const ae = G[Z];
          if (ae !== void 0)
            switch (ae.length) {
              case 2:
                i.vertexAttrib2fv(V.location, ae);
                break;
              case 3:
                i.vertexAttrib3fv(V.location, ae);
                break;
              case 4:
                i.vertexAttrib4fv(V.location, ae);
                break;
              default:
                i.vertexAttrib1fv(V.location, ae);
            }
        }
      }
    }
    T();
  }
  function k() {
    I();
    for (const x in n) {
      const w = n[x];
      for (const X in w) {
        const B = w[X];
        for (const q in B)
          d(B[q].object), delete B[q];
        delete w[X];
      }
      delete n[x];
    }
  }
  function R(x) {
    if (n[x.id] === void 0) return;
    const w = n[x.id];
    for (const X in w) {
      const B = w[X];
      for (const q in B)
        d(B[q].object), delete B[q];
      delete w[X];
    }
    delete n[x.id];
  }
  function C(x) {
    for (const w in n) {
      const X = n[w];
      if (X[x.id] === void 0) continue;
      const B = X[x.id];
      for (const q in B)
        d(B[q].object), delete B[q];
      delete X[x.id];
    }
  }
  function I() {
    y(), a = !0, s !== r && (s = r, c(s.object));
  }
  function y() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: o,
    reset: I,
    resetDefaultState: y,
    dispose: k,
    releaseStatesOfGeometry: R,
    releaseStatesOfProgram: C,
    initAttributes: M,
    enableAttribute: p,
    disableUnusedAttributes: T
  };
}
function vf(i, e, t) {
  let n;
  function r(c) {
    n = c;
  }
  function s(c, d) {
    i.drawArrays(n, c, d), t.update(d, n, 1);
  }
  function a(c, d, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, d, u), t.update(d, n, u));
  }
  function o(c, d, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, d, 0, u);
    let m = 0;
    for (let g = 0; g < u; g++)
      m += d[g];
    t.update(m, n, 1);
  }
  function l(c, d, u, f) {
    if (u === 0) return;
    const m = e.get("WEBGL_multi_draw");
    if (m === null)
      for (let g = 0; g < c.length; g++)
        a(c[g], d[g], f[g]);
    else {
      m.multiDrawArraysInstancedWEBGL(n, c, 0, d, 0, f, 0, u);
      let g = 0;
      for (let M = 0; M < u; M++)
        g += d[M] * f[M];
      t.update(g, n, 1);
    }
  }
  this.setMode = r, this.render = s, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function xf(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const C = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function a(C) {
    return !(C !== Bt && n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(C) {
    const I = C === ki && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(C !== sn && n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    C !== tn && !I);
  }
  function l(C) {
    if (C === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      C = "mediump";
    }
    return C === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const d = l(c);
  d !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", d, "instead."), c = d);
  const u = t.logarithmicDepthBuffer === !0, f = t.reverseDepthBuffer === !0 && e.has("EXT_clip_control"), m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), M = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), h = i.getParameter(i.MAX_VERTEX_ATTRIBS), T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), b = i.getParameter(i.MAX_VARYING_VECTORS), S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), k = g > 0, R = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: f,
    maxTextures: m,
    maxVertexTextures: g,
    maxTextureSize: M,
    maxCubemapSize: p,
    maxAttributes: h,
    maxVertexUniforms: T,
    maxVaryings: b,
    maxFragmentUniforms: S,
    vertexTextures: k,
    maxSamples: R
  };
}
function Mf(i) {
  const e = this;
  let t = null, n = 0, r = !1, s = !1;
  const a = new Pn(), o = new Le(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const m = u.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || r;
    return r = f, n = u.length, m;
  }, this.beginShadows = function() {
    s = !0, d(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(u, f) {
    t = d(u, f, 0);
  }, this.setState = function(u, f, m) {
    const g = u.clippingPlanes, M = u.clipIntersection, p = u.clipShadows, h = i.get(u);
    if (!r || g === null || g.length === 0 || s && !p)
      s ? d(null) : c();
    else {
      const T = s ? 0 : n, b = T * 4;
      let S = h.clippingState || null;
      l.value = S, S = d(g, f, b, m);
      for (let k = 0; k !== b; ++k)
        S[k] = t[k];
      h.clippingState = S, this.numIntersection = M ? this.numPlanes : 0, this.numPlanes += T;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function d(u, f, m, g) {
    const M = u !== null ? u.length : 0;
    let p = null;
    if (M !== 0) {
      if (p = l.value, g !== !0 || p === null) {
        const h = m + M * 4, T = f.matrixWorldInverse;
        o.getNormalMatrix(T), (p === null || p.length < h) && (p = new Float32Array(h));
        for (let b = 0, S = m; b !== M; ++b, S += 4)
          a.copy(u[b]).applyMatrix4(T, o), a.normal.toArray(p, S), p[S + 3] = a.constant;
      }
      l.value = p, l.needsUpdate = !0;
    }
    return e.numPlanes = M, e.numIntersection = 0, p;
  }
}
function yf(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, o) {
    return o === Es ? a.mapping = mi : o === bs && (a.mapping = _i), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === Es || o === bs)
        if (e.has(a)) {
          const l = e.get(a).texture;
          return t(l, a.mapping);
        } else {
          const l = a.image;
          if (l && l.height > 0) {
            const c = new Dh(l.height);
            return c.fromEquirectangularTexture(i, a), e.set(a, c), a.addEventListener("dispose", r), t(c.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function r(a) {
    const o = a.target;
    o.removeEventListener("dispose", r);
    const l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function s() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: s
  };
}
class El extends Ml {
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, r, s, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, a = n + e, o = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, d = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, a = s + c * this.view.width, o -= d * this.view.offsetY, l = o - d * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, a, o, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const oi = 4, mo = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Un = 20, is = /* @__PURE__ */ new El(), _o = /* @__PURE__ */ new Be();
let rs = null, ss = 0, as = 0, os = !1;
const Dn = (1 + Math.sqrt(5)) / 2, si = 1 / Dn, go = [
  /* @__PURE__ */ new H(-Dn, si, 0),
  /* @__PURE__ */ new H(Dn, si, 0),
  /* @__PURE__ */ new H(-si, 0, Dn),
  /* @__PURE__ */ new H(si, 0, Dn),
  /* @__PURE__ */ new H(0, Dn, -si),
  /* @__PURE__ */ new H(0, Dn, si),
  /* @__PURE__ */ new H(-1, 1, -1),
  /* @__PURE__ */ new H(1, 1, -1),
  /* @__PURE__ */ new H(-1, 1, 1),
  /* @__PURE__ */ new H(1, 1, 1)
];
class vo {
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
  fromScene(e, t = 0, n = 0.1, r = 100) {
    rs = this._renderer.getRenderTarget(), ss = this._renderer.getActiveCubeFace(), as = this._renderer.getActiveMipmapLevel(), os = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const s = this._allocateTargets();
    return s.depthBuffer = !0, this._sceneToCubeUV(e, n, r, s), t > 0 && this._blur(s, 0, 0, t), this._applyPMREM(s), this._cleanup(s), s;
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
    this._cubemapMaterial === null && (this._cubemapMaterial = yo(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Mo(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(rs, ss, as), this._renderer.xr.enabled = os, e.scissorTest = !1, ur(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === mi || e.mapping === _i ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), rs = this._renderer.getRenderTarget(), ss = this._renderer.getActiveCubeFace(), as = this._renderer.getActiveMipmapLevel(), os = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
      magFilter: Gt,
      minFilter: Gt,
      generateMipmaps: !1,
      type: ki,
      format: Bt,
      colorSpace: Mi,
      depthBuffer: !1
    }, r = xo(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = xo(e, t, n);
      const { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Sf(s)), this._blurMaterial = Ef(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new nt(this._lodPlanes[0], e);
    this._renderer.compile(t, is);
  }
  _sceneToCubeUV(e, t, n, r) {
    const o = new Dt(90, 1, t, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], d = this._renderer, u = d.autoClear, f = d.toneMapping;
    d.getClearColor(_o), d.toneMapping = gn, d.autoClear = !1;
    const m = new Ii({
      name: "PMREM.Background",
      side: Et,
      depthWrite: !1,
      depthTest: !1
    }), g = new nt(new mt(), m);
    let M = !1;
    const p = e.background;
    p ? p.isColor && (m.color.copy(p), e.background = null, M = !0) : (m.color.copy(_o), M = !0);
    for (let h = 0; h < 6; h++) {
      const T = h % 3;
      T === 0 ? (o.up.set(0, l[h], 0), o.lookAt(c[h], 0, 0)) : T === 1 ? (o.up.set(0, 0, l[h]), o.lookAt(0, c[h], 0)) : (o.up.set(0, l[h], 0), o.lookAt(0, 0, c[h]));
      const b = this._cubeSize;
      ur(r, T * b, h > 2 ? b : 0, b, b), d.setRenderTarget(r), M && d.render(g, o), d.render(e, o);
    }
    g.geometry.dispose(), g.material.dispose(), d.toneMapping = f, d.autoClear = u, e.background = p;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === mi || e.mapping === _i;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = yo()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Mo());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, a = new nt(this._lodPlanes[0], s), o = s.uniforms;
    o.envMap.value = e;
    const l = this._cubeSize;
    ur(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, is);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const r = this._lodPlanes.length;
    for (let s = 1; s < r; s++) {
      const a = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), o = go[(r - s - 1) % go.length];
      this._blur(e, s - 1, s, a, o);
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
  _blur(e, t, n, r, s) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      a,
      t,
      n,
      r,
      "latitudinal",
      s
    ), this._halfBlur(
      a,
      e,
      n,
      n,
      r,
      "longitudinal",
      s
    );
  }
  _halfBlur(e, t, n, r, s, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const d = 3, u = new nt(this._lodPlanes[r], c), f = c.uniforms, m = this._sizeLods[n] - 1, g = isFinite(s) ? Math.PI / (2 * m) : 2 * Math.PI / (2 * Un - 1), M = s / g, p = isFinite(s) ? 1 + Math.floor(d * M) : Un;
    p > Un && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Un}`);
    const h = [];
    let T = 0;
    for (let C = 0; C < Un; ++C) {
      const I = C / M, y = Math.exp(-I * I / 2);
      h.push(y), C === 0 ? T += y : C < p && (T += 2 * y);
    }
    for (let C = 0; C < h.length; C++)
      h[C] = h[C] / T;
    f.envMap.value = e.texture, f.samples.value = p, f.weights.value = h, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
    const { _lodMax: b } = this;
    f.dTheta.value = g, f.mipInt.value = b - n;
    const S = this._sizeLods[r], k = 3 * S * (r > b - oi ? r - b + oi : 0), R = 4 * (this._cubeSize - S);
    ur(t, k, R, 3 * S, 2 * S), l.setRenderTarget(t), l.render(u, is);
  }
}
function Sf(i) {
  const e = [], t = [], n = [];
  let r = i;
  const s = i - oi + 1 + mo.length;
  for (let a = 0; a < s; a++) {
    const o = Math.pow(2, r);
    t.push(o);
    let l = 1 / o;
    a > i - oi ? l = mo[a - i + oi - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), d = -c, u = 1 + c, f = [d, d, u, d, u, u, d, d, u, u, d, u], m = 6, g = 6, M = 3, p = 2, h = 1, T = new Float32Array(M * g * m), b = new Float32Array(p * g * m), S = new Float32Array(h * g * m);
    for (let R = 0; R < m; R++) {
      const C = R % 3 * 2 / 3 - 1, I = R > 2 ? 0 : -1, y = [
        C,
        I,
        0,
        C + 2 / 3,
        I,
        0,
        C + 2 / 3,
        I + 1,
        0,
        C,
        I,
        0,
        C + 2 / 3,
        I + 1,
        0,
        C,
        I + 1,
        0
      ];
      T.set(y, M * g * R), b.set(f, p * g * R);
      const x = [R, R, R, R, R, R];
      S.set(x, h * g * R);
    }
    const k = new Gn();
    k.setAttribute("position", new $t(T, M)), k.setAttribute("uv", new $t(b, p)), k.setAttribute("faceIndex", new $t(S, h)), e.push(k), r > oi && r--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function xo(i, e, t) {
  const n = new Hn(i, e, t);
  return n.texture.mapping = wr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function ur(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function Ef(i, e, t) {
  const n = new Float32Array(Un), r = new H(0, 1, 0);
  return new xn({
    name: "SphericalGaussianBlur",
    defines: {
      n: Un,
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
      poleAxis: { value: r }
    },
    vertexShader: Ma(),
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
    blending: _n,
    depthTest: !1,
    depthWrite: !1
  });
}
function Mo() {
  return new xn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Ma(),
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
    blending: _n,
    depthTest: !1,
    depthWrite: !1
  });
}
function yo() {
  return new xn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Ma(),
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
    blending: _n,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ma() {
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
function bf(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === Es || l === bs, d = l === mi || l === _i;
      if (c || d) {
        let u = e.get(o);
        const f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f)
          return t === null && (t = new vo(i)), u = c ? t.fromEquirectangular(o, u) : t.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const m = o.image;
          return c && m && m.height > 0 || d && m && r(m) ? (t === null && (t = new vo(i)), u = c ? t.fromEquirectangular(o) : t.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", s), u.texture) : null;
        }
      }
    }
    return o;
  }
  function r(o) {
    let l = 0;
    const c = 6;
    for (let d = 0; d < c; d++)
      o[d] !== void 0 && l++;
    return l === c;
  }
  function s(o) {
    const l = o.target;
    l.removeEventListener("dispose", s);
    const c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function a() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return {
    get: n,
    dispose: a
  };
}
function Tf(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    let r;
    switch (n) {
      case "WEBGL_depth_texture":
        r = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        r = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        r = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        r = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        r = i.getExtension(n);
    }
    return e[n] = r, r;
  }
  return {
    has: function(n) {
      return t(n) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const r = t(n);
      return r === null && Di("THREE.WebGLRenderer: " + n + " extension not supported."), r;
    }
  };
}
function Af(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const f = u.target;
    f.index !== null && e.remove(f.index);
    for (const g in f.attributes)
      e.remove(f.attributes[g]);
    for (const g in f.morphAttributes) {
      const M = f.morphAttributes[g];
      for (let p = 0, h = M.length; p < h; p++)
        e.remove(M[p]);
    }
    f.removeEventListener("dispose", a), delete r[f.id];
    const m = s.get(f);
    m && (e.remove(m), s.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, t.memory.geometries--;
  }
  function o(u, f) {
    return r[f.id] === !0 || (f.addEventListener("dispose", a), r[f.id] = !0, t.memory.geometries++), f;
  }
  function l(u) {
    const f = u.attributes;
    for (const g in f)
      e.update(f[g], i.ARRAY_BUFFER);
    const m = u.morphAttributes;
    for (const g in m) {
      const M = m[g];
      for (let p = 0, h = M.length; p < h; p++)
        e.update(M[p], i.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const f = [], m = u.index, g = u.attributes.position;
    let M = 0;
    if (m !== null) {
      const T = m.array;
      M = m.version;
      for (let b = 0, S = T.length; b < S; b += 3) {
        const k = T[b + 0], R = T[b + 1], C = T[b + 2];
        f.push(k, R, R, C, C, k);
      }
    } else if (g !== void 0) {
      const T = g.array;
      M = g.version;
      for (let b = 0, S = T.length / 3 - 1; b < S; b += 3) {
        const k = b + 0, R = b + 1, C = b + 2;
        f.push(k, R, R, C, C, k);
      }
    } else
      return;
    const p = new (ul(f) ? vl : gl)(f, 1);
    p.version = M;
    const h = s.get(u);
    h && e.remove(h), s.set(u, p);
  }
  function d(u) {
    const f = s.get(u);
    if (f) {
      const m = u.index;
      m !== null && f.version < m.version && c(u);
    } else
      c(u);
    return s.get(u);
  }
  return {
    get: o,
    update: l,
    getWireframeAttribute: d
  };
}
function wf(i, e, t) {
  let n;
  function r(f) {
    n = f;
  }
  let s, a;
  function o(f) {
    s = f.type, a = f.bytesPerElement;
  }
  function l(f, m) {
    i.drawElements(n, m, s, f * a), t.update(m, n, 1);
  }
  function c(f, m, g) {
    g !== 0 && (i.drawElementsInstanced(n, m, s, f * a, g), t.update(m, n, g));
  }
  function d(f, m, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, m, 0, s, f, 0, g);
    let p = 0;
    for (let h = 0; h < g; h++)
      p += m[h];
    t.update(p, n, 1);
  }
  function u(f, m, g, M) {
    if (g === 0) return;
    const p = e.get("WEBGL_multi_draw");
    if (p === null)
      for (let h = 0; h < f.length; h++)
        c(f[h] / a, m[h], M[h]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, m, 0, s, f, 0, M, 0, g);
      let h = 0;
      for (let T = 0; T < g; T++)
        h += m[T] * M[T];
      t.update(h, n, 1);
    }
  }
  this.setMode = r, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = d, this.renderMultiDrawInstances = u;
}
function Cf(i) {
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
  function n(s, a, o) {
    switch (t.calls++, a) {
      case i.TRIANGLES:
        t.triangles += o * (s / 3);
        break;
      case i.LINES:
        t.lines += o * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * s;
        break;
      case i.POINTS:
        t.points += o * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: r,
    update: n
  };
}
function Rf(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new st();
  function s(a, o, l) {
    const c = a.morphTargetInfluences, d = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = d !== void 0 ? d.length : 0;
    let f = n.get(o);
    if (f === void 0 || f.count !== u) {
      let y = function() {
        C.dispose(), n.delete(o), o.removeEventListener("dispose", y);
      };
      f !== void 0 && f.texture.dispose();
      const m = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, M = o.morphAttributes.color !== void 0, p = o.morphAttributes.position || [], h = o.morphAttributes.normal || [], T = o.morphAttributes.color || [];
      let b = 0;
      m === !0 && (b = 1), g === !0 && (b = 2), M === !0 && (b = 3);
      let S = o.attributes.position.count * b, k = 1;
      S > e.maxTextureSize && (k = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      const R = new Float32Array(S * k * 4 * u), C = new pl(R, S, k, u);
      C.type = tn, C.needsUpdate = !0;
      const I = b * 4;
      for (let x = 0; x < u; x++) {
        const w = p[x], X = h[x], B = T[x], q = S * k * 4 * x;
        for (let J = 0; J < w.count; J++) {
          const G = J * I;
          m === !0 && (r.fromBufferAttribute(w, J), R[q + G + 0] = r.x, R[q + G + 1] = r.y, R[q + G + 2] = r.z, R[q + G + 3] = 0), g === !0 && (r.fromBufferAttribute(X, J), R[q + G + 4] = r.x, R[q + G + 5] = r.y, R[q + G + 6] = r.z, R[q + G + 7] = 0), M === !0 && (r.fromBufferAttribute(B, J), R[q + G + 8] = r.x, R[q + G + 9] = r.y, R[q + G + 10] = r.z, R[q + G + 11] = B.itemSize === 4 ? r.w : 1);
        }
      }
      f = {
        count: u,
        texture: C,
        size: new Ge(S, k)
      }, n.set(o, f), o.addEventListener("dispose", y);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
    else {
      let m = 0;
      for (let M = 0; M < c.length; M++)
        m += c[M];
      const g = o.morphTargetsRelative ? 1 : 1 - m;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: s
  };
}
function Pf(i, e, t, n) {
  let r = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const c = n.render.frame, d = l.geometry, u = e.get(l, d);
    if (r.get(u) !== c && (e.update(u), r.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), r.get(l) !== c && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), r.set(l, c))), l.isSkinnedMesh) {
      const f = l.skeleton;
      r.get(f) !== c && (f.update(), r.set(f, c));
    }
    return u;
  }
  function a() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    const c = l.target;
    c.removeEventListener("dispose", o), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return {
    update: s,
    dispose: a
  };
}
class bl extends bt {
  constructor(e, t, n, r, s, a, o, l, c, d = di) {
    if (d !== di && d !== vi)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && d === di && (n = kn), n === void 0 && d === vi && (n = gi), super(null, r, s, a, o, l, d, n, c), this.isDepthTexture = !0, this.image = { width: e, height: t }, this.magFilter = o !== void 0 ? o : zt, this.minFilter = l !== void 0 ? l : zt, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
const Tl = /* @__PURE__ */ new bt(), So = /* @__PURE__ */ new bl(1, 1), Al = /* @__PURE__ */ new pl(), wl = /* @__PURE__ */ new mh(), Cl = /* @__PURE__ */ new yl(), Eo = [], bo = [], To = new Float32Array(16), Ao = new Float32Array(9), wo = new Float32Array(4);
function Si(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = Eo[r];
  if (s === void 0 && (s = new Float32Array(r), Eo[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let a = 1, o = 0; a !== e; ++a)
      o += t, i[a].toArray(s, o);
  }
  return s;
}
function lt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function ct(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function Pr(i, e) {
  let t = bo[e];
  t === void 0 && (t = new Int32Array(e), bo[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function Df(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function Lf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (lt(t, e)) return;
    i.uniform2fv(this.addr, e), ct(t, e);
  }
}
function Uf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (lt(t, e)) return;
    i.uniform3fv(this.addr, e), ct(t, e);
  }
}
function If(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (lt(t, e)) return;
    i.uniform4fv(this.addr, e), ct(t, e);
  }
}
function Nf(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (lt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), ct(t, e);
  } else {
    if (lt(t, n)) return;
    wo.set(n), i.uniformMatrix2fv(this.addr, !1, wo), ct(t, n);
  }
}
function Ff(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (lt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), ct(t, e);
  } else {
    if (lt(t, n)) return;
    Ao.set(n), i.uniformMatrix3fv(this.addr, !1, Ao), ct(t, n);
  }
}
function Of(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (lt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), ct(t, e);
  } else {
    if (lt(t, n)) return;
    To.set(n), i.uniformMatrix4fv(this.addr, !1, To), ct(t, n);
  }
}
function Bf(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function zf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (lt(t, e)) return;
    i.uniform2iv(this.addr, e), ct(t, e);
  }
}
function kf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (lt(t, e)) return;
    i.uniform3iv(this.addr, e), ct(t, e);
  }
}
function Hf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (lt(t, e)) return;
    i.uniform4iv(this.addr, e), ct(t, e);
  }
}
function Vf(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function Gf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (lt(t, e)) return;
    i.uniform2uiv(this.addr, e), ct(t, e);
  }
}
function $f(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (lt(t, e)) return;
    i.uniform3uiv(this.addr, e), ct(t, e);
  }
}
function Wf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (lt(t, e)) return;
    i.uniform4uiv(this.addr, e), ct(t, e);
  }
}
function Xf(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (So.compareFunction = dl, s = So) : s = Tl, t.setTexture2D(e || s, r);
}
function qf(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || wl, r);
}
function Yf(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || Cl, r);
}
function jf(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || Al, r);
}
function Kf(i) {
  switch (i) {
    case 5126:
      return Df;
    case 35664:
      return Lf;
    case 35665:
      return Uf;
    case 35666:
      return If;
    case 35674:
      return Nf;
    case 35675:
      return Ff;
    case 35676:
      return Of;
    case 5124:
    case 35670:
      return Bf;
    case 35667:
    case 35671:
      return zf;
    case 35668:
    case 35672:
      return kf;
    case 35669:
    case 35673:
      return Hf;
    case 5125:
      return Vf;
    case 36294:
      return Gf;
    case 36295:
      return $f;
    case 36296:
      return Wf;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Xf;
    case 35679:
    case 36299:
    case 36307:
      return qf;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Yf;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return jf;
  }
}
function Zf(i, e) {
  i.uniform1fv(this.addr, e);
}
function Jf(i, e) {
  const t = Si(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function Qf(i, e) {
  const t = Si(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function ep(i, e) {
  const t = Si(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function tp(i, e) {
  const t = Si(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function np(i, e) {
  const t = Si(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function ip(i, e) {
  const t = Si(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function rp(i, e) {
  i.uniform1iv(this.addr, e);
}
function sp(i, e) {
  i.uniform2iv(this.addr, e);
}
function ap(i, e) {
  i.uniform3iv(this.addr, e);
}
function op(i, e) {
  i.uniform4iv(this.addr, e);
}
function lp(i, e) {
  i.uniform1uiv(this.addr, e);
}
function cp(i, e) {
  i.uniform2uiv(this.addr, e);
}
function hp(i, e) {
  i.uniform3uiv(this.addr, e);
}
function dp(i, e) {
  i.uniform4uiv(this.addr, e);
}
function up(i, e, t) {
  const n = this.cache, r = e.length, s = Pr(t, r);
  lt(n, s) || (i.uniform1iv(this.addr, s), ct(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture2D(e[a] || Tl, s[a]);
}
function fp(i, e, t) {
  const n = this.cache, r = e.length, s = Pr(t, r);
  lt(n, s) || (i.uniform1iv(this.addr, s), ct(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture3D(e[a] || wl, s[a]);
}
function pp(i, e, t) {
  const n = this.cache, r = e.length, s = Pr(t, r);
  lt(n, s) || (i.uniform1iv(this.addr, s), ct(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTextureCube(e[a] || Cl, s[a]);
}
function mp(i, e, t) {
  const n = this.cache, r = e.length, s = Pr(t, r);
  lt(n, s) || (i.uniform1iv(this.addr, s), ct(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture2DArray(e[a] || Al, s[a]);
}
function _p(i) {
  switch (i) {
    case 5126:
      return Zf;
    case 35664:
      return Jf;
    case 35665:
      return Qf;
    case 35666:
      return ep;
    case 35674:
      return tp;
    case 35675:
      return np;
    case 35676:
      return ip;
    case 5124:
    case 35670:
      return rp;
    case 35667:
    case 35671:
      return sp;
    case 35668:
    case 35672:
      return ap;
    case 35669:
    case 35673:
      return op;
    case 5125:
      return lp;
    case 36294:
      return cp;
    case 36295:
      return hp;
    case 36296:
      return dp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return up;
    case 35679:
    case 36299:
    case 36307:
      return fp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return pp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return mp;
  }
}
class gp {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Kf(t.type);
  }
}
class vp {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = _p(t.type);
  }
}
class xp {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, a = r.length; s !== a; ++s) {
      const o = r[s];
      o.setValue(e, t[o.id], n);
    }
  }
}
const ls = /(\w+)(\])?(\[|\.)?/g;
function Co(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function Mp(i, e, t) {
  const n = i.name, r = n.length;
  for (ls.lastIndex = 0; ; ) {
    const s = ls.exec(n), a = ls.lastIndex;
    let o = s[1];
    const l = s[2] === "]", c = s[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === r) {
      Co(t, c === void 0 ? new gp(o, i, e) : new vp(o, i, e));
      break;
    } else {
      let u = t.map[o];
      u === void 0 && (u = new xp(o), Co(t, u)), t = u;
    }
  }
}
class Mr {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < n; ++r) {
      const s = e.getActiveUniform(t, r), a = e.getUniformLocation(t, s.name);
      Mp(s, a, this);
    }
  }
  setValue(e, t, n, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let s = 0, a = t.length; s !== a; ++s) {
      const o = t[s], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const a = e[r];
      a.id in t && n.push(a);
    }
    return n;
  }
}
function Ro(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const yp = 37297;
let Sp = 0;
function Ep(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let a = r; a < s; a++) {
    const o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
const Po = /* @__PURE__ */ new Le();
function bp(i) {
  He._getMatrix(Po, He.workingColorSpace, i);
  const e = `mat3( ${Po.elements.map((t) => t.toFixed(4))} )`;
  switch (He.getTransfer(i)) {
    case Cr:
      return [e, "LinearTransferOETF"];
    case Ye:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Do(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), r = i.getShaderInfoLog(e).trim();
  if (n && r === "") return "";
  const s = /ERROR: 0:(\d+)/.exec(r);
  if (s) {
    const a = parseInt(s[1]);
    return t.toUpperCase() + `

` + r + `

` + Ep(i.getShaderSource(e), a);
  } else
    return r;
}
function Tp(i, e) {
  const t = bp(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Ap(i, e) {
  let t;
  switch (e) {
    case Vc:
      t = "Linear";
      break;
    case Gc:
      t = "Reinhard";
      break;
    case $c:
      t = "Cineon";
      break;
    case Wc:
      t = "ACESFilmic";
      break;
    case qc:
      t = "AgX";
      break;
    case Yc:
      t = "Neutral";
      break;
    case Xc:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const fr = /* @__PURE__ */ new H();
function wp() {
  He.getLuminanceCoefficients(fr);
  const i = fr.x.toFixed(4), e = fr.y.toFixed(4), t = fr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Cp(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Li).join(`
`);
}
function Rp(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Pp(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), a = s.name;
    let o = 1;
    s.type === i.FLOAT_MAT2 && (o = 2), s.type === i.FLOAT_MAT3 && (o = 3), s.type === i.FLOAT_MAT4 && (o = 4), t[a] = {
      type: s.type,
      location: i.getAttribLocation(e, a),
      locationSize: o
    };
  }
  return t;
}
function Li(i) {
  return i !== "";
}
function Lo(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function Uo(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const Dp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ea(i) {
  return i.replace(Dp, Up);
}
const Lp = /* @__PURE__ */ new Map();
function Up(i, e) {
  let t = Ie[e];
  if (t === void 0) {
    const n = Lp.get(e);
    if (n !== void 0)
      t = Ie[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("Can not resolve #include <" + e + ">");
  }
  return ea(t);
}
const Ip = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Io(i) {
  return i.replace(Ip, Np);
}
function Np(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function No(i) {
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
function Fp(i) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === Zo ? e = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === yc ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === Qt && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function Op(i) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case mi:
      case _i:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case wr:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function Bp(i) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case _i:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function zp(i) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case Jo:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case kc:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case Hc:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function kp(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 7 * 16)), texelHeight: n, maxMip: t };
}
function Hp(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let a = t.vertexShader, o = t.fragmentShader;
  const l = Fp(t), c = Op(t), d = Bp(t), u = zp(t), f = kp(t), m = Cp(t), g = Rp(s), M = r.createProgram();
  let p, h, T = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(Li).join(`
`), p.length > 0 && (p += `
`), h = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(Li).join(`
`), h.length > 0 && (h += `
`)) : (p = [
    No(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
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
    t.envMap ? "#define " + d : "",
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
  ].filter(Li).join(`
`), h = [
    No(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + c : "",
    t.envMap ? "#define " + d : "",
    t.envMap ? "#define " + u : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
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
    t.toneMapping !== gn ? "#define TONE_MAPPING" : "",
    t.toneMapping !== gn ? Ie.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== gn ? Ap("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    Ie.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Tp("linearToOutputTexel", t.outputColorSpace),
    wp(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter(Li).join(`
`)), a = ea(a), a = Lo(a, t), a = Uo(a, t), o = ea(o), o = Lo(o, t), o = Uo(o, t), a = Io(a), o = Io(o), t.isRawShaderMaterial !== !0 && (T = `#version 300 es
`, p = [
    m,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, h = [
    "#define varying in",
    t.glslVersion === qa ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === qa ? "" : "#define gl_FragColor pc_fragColor",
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
` + h);
  const b = T + p + a, S = T + h + o, k = Ro(r, r.VERTEX_SHADER, b), R = Ro(r, r.FRAGMENT_SHADER, S);
  r.attachShader(M, k), r.attachShader(M, R), t.index0AttributeName !== void 0 ? r.bindAttribLocation(M, 0, t.index0AttributeName) : t.morphTargets === !0 && r.bindAttribLocation(M, 0, "position"), r.linkProgram(M);
  function C(w) {
    if (i.debug.checkShaderErrors) {
      const X = r.getProgramInfoLog(M).trim(), B = r.getShaderInfoLog(k).trim(), q = r.getShaderInfoLog(R).trim();
      let J = !0, G = !0;
      if (r.getProgramParameter(M, r.LINK_STATUS) === !1)
        if (J = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, M, k, R);
        else {
          const Z = Do(r, k, "vertex"), V = Do(r, R, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(M, r.VALIDATE_STATUS) + `

Material Name: ` + w.name + `
Material Type: ` + w.type + `

Program Info Log: ` + X + `
` + Z + `
` + V
          );
        }
      else X !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", X) : (B === "" || q === "") && (G = !1);
      G && (w.diagnostics = {
        runnable: J,
        programLog: X,
        vertexShader: {
          log: B,
          prefix: p
        },
        fragmentShader: {
          log: q,
          prefix: h
        }
      });
    }
    r.deleteShader(k), r.deleteShader(R), I = new Mr(r, M), y = Pp(r, M);
  }
  let I;
  this.getUniforms = function() {
    return I === void 0 && C(this), I;
  };
  let y;
  this.getAttributes = function() {
    return y === void 0 && C(this), y;
  };
  let x = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return x === !1 && (x = r.getProgramParameter(M, yp)), x;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(M), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Sp++, this.cacheKey = e, this.usedTimes = 1, this.program = M, this.vertexShader = k, this.fragmentShader = R, this;
}
let Vp = 0;
class Gp {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const t = e.vertexShader, n = e.fragmentShader, r = this._getShaderStage(t), s = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
    return a.has(r) === !1 && (a.add(r), r.usedTimes++), a.has(s) === !1 && (a.add(s), s.usedTimes++), this;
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
    return n === void 0 && (n = new $p(e), t.set(e, n)), n;
  }
}
class $p {
  constructor(e) {
    this.id = Vp++, this.code = e, this.usedTimes = 0;
  }
}
function Wp(i, e, t, n, r, s, a) {
  const o = new va(), l = new Gp(), c = /* @__PURE__ */ new Set(), d = [], u = r.logarithmicDepthBuffer, f = r.vertexTextures;
  let m = r.precision;
  const g = {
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
  function M(y) {
    return c.add(y), y === 0 ? "uv" : `uv${y}`;
  }
  function p(y, x, w, X, B) {
    const q = X.fog, J = B.geometry, G = y.isMeshStandardMaterial ? X.environment : null, Z = (y.isMeshStandardMaterial ? t : e).get(y.envMap || G), V = Z && Z.mapping === wr ? Z.image.height : null, se = g[y.type];
    y.precision !== null && (m = r.getMaxPrecision(y.precision), m !== y.precision && console.warn("THREE.WebGLProgram.getParameters:", y.precision, "not supported, using", m, "instead."));
    const ae = J.morphAttributes.position || J.morphAttributes.normal || J.morphAttributes.color, fe = ae !== void 0 ? ae.length : 0;
    let A = 0;
    J.morphAttributes.position !== void 0 && (A = 1), J.morphAttributes.normal !== void 0 && (A = 2), J.morphAttributes.color !== void 0 && (A = 3);
    let Q, N, $, ie;
    if (se) {
      const qe = Vt[se];
      Q = qe.vertexShader, N = qe.fragmentShader;
    } else
      Q = y.vertexShader, N = y.fragmentShader, l.update(y), $ = l.getVertexShaderID(y), ie = l.getFragmentShaderID(y);
    const te = i.getRenderTarget(), pe = i.state.buffers.depth.getReversed(), Te = B.isInstancedMesh === !0, Re = B.isBatchedMesh === !0, Xe = !!y.map, Fe = !!y.matcap, Je = !!Z, U = !!y.aoMap, vt = !!y.lightMap, Ne = !!y.bumpMap, Oe = !!y.normalMap, Ee = !!y.displacementMap, Qe = !!y.emissiveMap, be = !!y.metalnessMap, E = !!y.roughnessMap, _ = y.anisotropy > 0, F = y.clearcoat > 0, j = y.dispersion > 0, ee = y.iridescence > 0, Y = y.sheen > 0, ye = y.transmission > 0, ce = _ && !!y.anisotropyMap, me = F && !!y.clearcoatMap, ke = F && !!y.clearcoatNormalMap, ne = F && !!y.clearcoatRoughnessMap, _e = ee && !!y.iridescenceMap, Ae = ee && !!y.iridescenceThicknessMap, we = Y && !!y.sheenColorMap, ge = Y && !!y.sheenRoughnessMap, ze = !!y.specularMap, Ue = !!y.specularColorMap, Ke = !!y.specularIntensityMap, P = ye && !!y.transmissionMap, le = ye && !!y.thicknessMap, W = !!y.gradientMap, K = !!y.alphaMap, ue = y.alphaTest > 0, he = !!y.alphaHash, Pe = !!y.extensions;
    let rt = gn;
    y.toneMapped && (te === null || te.isXRRenderTarget === !0) && (rt = i.toneMapping);
    const ut = {
      shaderID: se,
      shaderType: y.type,
      shaderName: y.name,
      vertexShader: Q,
      fragmentShader: N,
      defines: y.defines,
      customVertexShaderID: $,
      customFragmentShaderID: ie,
      isRawShaderMaterial: y.isRawShaderMaterial === !0,
      glslVersion: y.glslVersion,
      precision: m,
      batching: Re,
      batchingColor: Re && B._colorsTexture !== null,
      instancing: Te,
      instancingColor: Te && B.instanceColor !== null,
      instancingMorph: Te && B.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: te === null ? i.outputColorSpace : te.isXRRenderTarget === !0 ? te.texture.colorSpace : Mi,
      alphaToCoverage: !!y.alphaToCoverage,
      map: Xe,
      matcap: Fe,
      envMap: Je,
      envMapMode: Je && Z.mapping,
      envMapCubeUVHeight: V,
      aoMap: U,
      lightMap: vt,
      bumpMap: Ne,
      normalMap: Oe,
      displacementMap: f && Ee,
      emissiveMap: Qe,
      normalMapObjectSpace: Oe && y.normalMapType === Jc,
      normalMapTangentSpace: Oe && y.normalMapType === hl,
      metalnessMap: be,
      roughnessMap: E,
      anisotropy: _,
      anisotropyMap: ce,
      clearcoat: F,
      clearcoatMap: me,
      clearcoatNormalMap: ke,
      clearcoatRoughnessMap: ne,
      dispersion: j,
      iridescence: ee,
      iridescenceMap: _e,
      iridescenceThicknessMap: Ae,
      sheen: Y,
      sheenColorMap: we,
      sheenRoughnessMap: ge,
      specularMap: ze,
      specularColorMap: Ue,
      specularIntensityMap: Ke,
      transmission: ye,
      transmissionMap: P,
      thicknessMap: le,
      gradientMap: W,
      opaque: y.transparent === !1 && y.blending === hi && y.alphaToCoverage === !1,
      alphaMap: K,
      alphaTest: ue,
      alphaHash: he,
      combine: y.combine,
      //
      mapUv: Xe && M(y.map.channel),
      aoMapUv: U && M(y.aoMap.channel),
      lightMapUv: vt && M(y.lightMap.channel),
      bumpMapUv: Ne && M(y.bumpMap.channel),
      normalMapUv: Oe && M(y.normalMap.channel),
      displacementMapUv: Ee && M(y.displacementMap.channel),
      emissiveMapUv: Qe && M(y.emissiveMap.channel),
      metalnessMapUv: be && M(y.metalnessMap.channel),
      roughnessMapUv: E && M(y.roughnessMap.channel),
      anisotropyMapUv: ce && M(y.anisotropyMap.channel),
      clearcoatMapUv: me && M(y.clearcoatMap.channel),
      clearcoatNormalMapUv: ke && M(y.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ne && M(y.clearcoatRoughnessMap.channel),
      iridescenceMapUv: _e && M(y.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ae && M(y.iridescenceThicknessMap.channel),
      sheenColorMapUv: we && M(y.sheenColorMap.channel),
      sheenRoughnessMapUv: ge && M(y.sheenRoughnessMap.channel),
      specularMapUv: ze && M(y.specularMap.channel),
      specularColorMapUv: Ue && M(y.specularColorMap.channel),
      specularIntensityMapUv: Ke && M(y.specularIntensityMap.channel),
      transmissionMapUv: P && M(y.transmissionMap.channel),
      thicknessMapUv: le && M(y.thicknessMap.channel),
      alphaMapUv: K && M(y.alphaMap.channel),
      //
      vertexTangents: !!J.attributes.tangent && (Oe || _),
      vertexColors: y.vertexColors,
      vertexAlphas: y.vertexColors === !0 && !!J.attributes.color && J.attributes.color.itemSize === 4,
      pointsUvs: B.isPoints === !0 && !!J.attributes.uv && (Xe || K),
      fog: !!q,
      useFog: y.fog === !0,
      fogExp2: !!q && q.isFogExp2,
      flatShading: y.flatShading === !0,
      sizeAttenuation: y.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: pe,
      skinning: B.isSkinnedMesh === !0,
      morphTargets: J.morphAttributes.position !== void 0,
      morphNormals: J.morphAttributes.normal !== void 0,
      morphColors: J.morphAttributes.color !== void 0,
      morphTargetsCount: fe,
      morphTextureStride: A,
      numDirLights: x.directional.length,
      numPointLights: x.point.length,
      numSpotLights: x.spot.length,
      numSpotLightMaps: x.spotLightMap.length,
      numRectAreaLights: x.rectArea.length,
      numHemiLights: x.hemi.length,
      numDirLightShadows: x.directionalShadowMap.length,
      numPointLightShadows: x.pointShadowMap.length,
      numSpotLightShadows: x.spotShadowMap.length,
      numSpotLightShadowsWithMaps: x.numSpotLightShadowsWithMaps,
      numLightProbes: x.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: y.dithering,
      shadowMapEnabled: i.shadowMap.enabled && w.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: rt,
      decodeVideoTexture: Xe && y.map.isVideoTexture === !0 && He.getTransfer(y.map.colorSpace) === Ye,
      decodeVideoTextureEmissive: Qe && y.emissiveMap.isVideoTexture === !0 && He.getTransfer(y.emissiveMap.colorSpace) === Ye,
      premultipliedAlpha: y.premultipliedAlpha,
      doubleSided: y.side === en,
      flipSided: y.side === Et,
      useDepthPacking: y.depthPacking >= 0,
      depthPacking: y.depthPacking || 0,
      index0AttributeName: y.index0AttributeName,
      extensionClipCullDistance: Pe && y.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Pe && y.extensions.multiDraw === !0 || Re) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: y.customProgramCacheKey()
    };
    return ut.vertexUv1s = c.has(1), ut.vertexUv2s = c.has(2), ut.vertexUv3s = c.has(3), c.clear(), ut;
  }
  function h(y) {
    const x = [];
    if (y.shaderID ? x.push(y.shaderID) : (x.push(y.customVertexShaderID), x.push(y.customFragmentShaderID)), y.defines !== void 0)
      for (const w in y.defines)
        x.push(w), x.push(y.defines[w]);
    return y.isRawShaderMaterial === !1 && (T(x, y), b(x, y), x.push(i.outputColorSpace)), x.push(y.customProgramCacheKey), x.join();
  }
  function T(y, x) {
    y.push(x.precision), y.push(x.outputColorSpace), y.push(x.envMapMode), y.push(x.envMapCubeUVHeight), y.push(x.mapUv), y.push(x.alphaMapUv), y.push(x.lightMapUv), y.push(x.aoMapUv), y.push(x.bumpMapUv), y.push(x.normalMapUv), y.push(x.displacementMapUv), y.push(x.emissiveMapUv), y.push(x.metalnessMapUv), y.push(x.roughnessMapUv), y.push(x.anisotropyMapUv), y.push(x.clearcoatMapUv), y.push(x.clearcoatNormalMapUv), y.push(x.clearcoatRoughnessMapUv), y.push(x.iridescenceMapUv), y.push(x.iridescenceThicknessMapUv), y.push(x.sheenColorMapUv), y.push(x.sheenRoughnessMapUv), y.push(x.specularMapUv), y.push(x.specularColorMapUv), y.push(x.specularIntensityMapUv), y.push(x.transmissionMapUv), y.push(x.thicknessMapUv), y.push(x.combine), y.push(x.fogExp2), y.push(x.sizeAttenuation), y.push(x.morphTargetsCount), y.push(x.morphAttributeCount), y.push(x.numDirLights), y.push(x.numPointLights), y.push(x.numSpotLights), y.push(x.numSpotLightMaps), y.push(x.numHemiLights), y.push(x.numRectAreaLights), y.push(x.numDirLightShadows), y.push(x.numPointLightShadows), y.push(x.numSpotLightShadows), y.push(x.numSpotLightShadowsWithMaps), y.push(x.numLightProbes), y.push(x.shadowMapType), y.push(x.toneMapping), y.push(x.numClippingPlanes), y.push(x.numClipIntersection), y.push(x.depthPacking);
  }
  function b(y, x) {
    o.disableAll(), x.supportsVertexTextures && o.enable(0), x.instancing && o.enable(1), x.instancingColor && o.enable(2), x.instancingMorph && o.enable(3), x.matcap && o.enable(4), x.envMap && o.enable(5), x.normalMapObjectSpace && o.enable(6), x.normalMapTangentSpace && o.enable(7), x.clearcoat && o.enable(8), x.iridescence && o.enable(9), x.alphaTest && o.enable(10), x.vertexColors && o.enable(11), x.vertexAlphas && o.enable(12), x.vertexUv1s && o.enable(13), x.vertexUv2s && o.enable(14), x.vertexUv3s && o.enable(15), x.vertexTangents && o.enable(16), x.anisotropy && o.enable(17), x.alphaHash && o.enable(18), x.batching && o.enable(19), x.dispersion && o.enable(20), x.batchingColor && o.enable(21), y.push(o.mask), o.disableAll(), x.fog && o.enable(0), x.useFog && o.enable(1), x.flatShading && o.enable(2), x.logarithmicDepthBuffer && o.enable(3), x.reverseDepthBuffer && o.enable(4), x.skinning && o.enable(5), x.morphTargets && o.enable(6), x.morphNormals && o.enable(7), x.morphColors && o.enable(8), x.premultipliedAlpha && o.enable(9), x.shadowMapEnabled && o.enable(10), x.doubleSided && o.enable(11), x.flipSided && o.enable(12), x.useDepthPacking && o.enable(13), x.dithering && o.enable(14), x.transmission && o.enable(15), x.sheen && o.enable(16), x.opaque && o.enable(17), x.pointsUvs && o.enable(18), x.decodeVideoTexture && o.enable(19), x.decodeVideoTextureEmissive && o.enable(20), x.alphaToCoverage && o.enable(21), y.push(o.mask);
  }
  function S(y) {
    const x = g[y.type];
    let w;
    if (x) {
      const X = Vt[x];
      w = wh.clone(X.uniforms);
    } else
      w = y.uniforms;
    return w;
  }
  function k(y, x) {
    let w;
    for (let X = 0, B = d.length; X < B; X++) {
      const q = d[X];
      if (q.cacheKey === x) {
        w = q, ++w.usedTimes;
        break;
      }
    }
    return w === void 0 && (w = new Hp(i, x, y, s), d.push(w)), w;
  }
  function R(y) {
    if (--y.usedTimes === 0) {
      const x = d.indexOf(y);
      d[x] = d[d.length - 1], d.pop(), y.destroy();
    }
  }
  function C(y) {
    l.remove(y);
  }
  function I() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: h,
    getUniforms: S,
    acquireProgram: k,
    releaseProgram: R,
    releaseShaderCache: C,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: d,
    dispose: I
  };
}
function Xp() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i.has(a);
  }
  function t(a) {
    let o = i.get(a);
    return o === void 0 && (o = {}, i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function r(a, o, l) {
    i.get(a)[o] = l;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: n,
    update: r,
    dispose: s
  };
}
function qp(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function Fo(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function Oo() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function a(u, f, m, g, M, p) {
    let h = i[e];
    return h === void 0 ? (h = {
      id: u.id,
      object: u,
      geometry: f,
      material: m,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: M,
      group: p
    }, i[e] = h) : (h.id = u.id, h.object = u, h.geometry = f, h.material = m, h.groupOrder = g, h.renderOrder = u.renderOrder, h.z = M, h.group = p), e++, h;
  }
  function o(u, f, m, g, M, p) {
    const h = a(u, f, m, g, M, p);
    m.transmission > 0 ? n.push(h) : m.transparent === !0 ? r.push(h) : t.push(h);
  }
  function l(u, f, m, g, M, p) {
    const h = a(u, f, m, g, M, p);
    m.transmission > 0 ? n.unshift(h) : m.transparent === !0 ? r.unshift(h) : t.unshift(h);
  }
  function c(u, f) {
    t.length > 1 && t.sort(u || qp), n.length > 1 && n.sort(f || Fo), r.length > 1 && r.sort(f || Fo);
  }
  function d() {
    for (let u = e, f = i.length; u < f; u++) {
      const m = i[u];
      if (m.id === null) break;
      m.id = null, m.object = null, m.geometry = null, m.material = null, m.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: r,
    init: s,
    push: o,
    unshift: l,
    finish: d,
    sort: c
  };
}
function Yp() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let a;
    return s === void 0 ? (a = new Oo(), i.set(n, [a])) : r >= s.length ? (a = new Oo(), s.push(a)) : a = s[r], a;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function jp() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new H(),
            color: new Be()
          };
          break;
        case "SpotLight":
          t = {
            position: new H(),
            direction: new H(),
            color: new Be(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new H(),
            color: new Be(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new H(),
            skyColor: new Be(),
            groundColor: new Be()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new Be(),
            position: new H(),
            halfWidth: new H(),
            halfHeight: new H()
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
function Kp() {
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
            shadowMapSize: new Ge()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ge()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ge(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
let Zp = 0;
function Jp(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Qp(i) {
  const e = new jp(), t = Kp(), n = {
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
  for (let c = 0; c < 9; c++) n.probe.push(new H());
  const r = new H(), s = new it(), a = new it();
  function o(c) {
    let d = 0, u = 0, f = 0;
    for (let y = 0; y < 9; y++) n.probe[y].set(0, 0, 0);
    let m = 0, g = 0, M = 0, p = 0, h = 0, T = 0, b = 0, S = 0, k = 0, R = 0, C = 0;
    c.sort(Jp);
    for (let y = 0, x = c.length; y < x; y++) {
      const w = c[y], X = w.color, B = w.intensity, q = w.distance, J = w.shadow && w.shadow.map ? w.shadow.map.texture : null;
      if (w.isAmbientLight)
        d += X.r * B, u += X.g * B, f += X.b * B;
      else if (w.isLightProbe) {
        for (let G = 0; G < 9; G++)
          n.probe[G].addScaledVector(w.sh.coefficients[G], B);
        C++;
      } else if (w.isDirectionalLight) {
        const G = e.get(w);
        if (G.color.copy(w.color).multiplyScalar(w.intensity), w.castShadow) {
          const Z = w.shadow, V = t.get(w);
          V.shadowIntensity = Z.intensity, V.shadowBias = Z.bias, V.shadowNormalBias = Z.normalBias, V.shadowRadius = Z.radius, V.shadowMapSize = Z.mapSize, n.directionalShadow[m] = V, n.directionalShadowMap[m] = J, n.directionalShadowMatrix[m] = w.shadow.matrix, T++;
        }
        n.directional[m] = G, m++;
      } else if (w.isSpotLight) {
        const G = e.get(w);
        G.position.setFromMatrixPosition(w.matrixWorld), G.color.copy(X).multiplyScalar(B), G.distance = q, G.coneCos = Math.cos(w.angle), G.penumbraCos = Math.cos(w.angle * (1 - w.penumbra)), G.decay = w.decay, n.spot[M] = G;
        const Z = w.shadow;
        if (w.map && (n.spotLightMap[k] = w.map, k++, Z.updateMatrices(w), w.castShadow && R++), n.spotLightMatrix[M] = Z.matrix, w.castShadow) {
          const V = t.get(w);
          V.shadowIntensity = Z.intensity, V.shadowBias = Z.bias, V.shadowNormalBias = Z.normalBias, V.shadowRadius = Z.radius, V.shadowMapSize = Z.mapSize, n.spotShadow[M] = V, n.spotShadowMap[M] = J, S++;
        }
        M++;
      } else if (w.isRectAreaLight) {
        const G = e.get(w);
        G.color.copy(X).multiplyScalar(B), G.halfWidth.set(w.width * 0.5, 0, 0), G.halfHeight.set(0, w.height * 0.5, 0), n.rectArea[p] = G, p++;
      } else if (w.isPointLight) {
        const G = e.get(w);
        if (G.color.copy(w.color).multiplyScalar(w.intensity), G.distance = w.distance, G.decay = w.decay, w.castShadow) {
          const Z = w.shadow, V = t.get(w);
          V.shadowIntensity = Z.intensity, V.shadowBias = Z.bias, V.shadowNormalBias = Z.normalBias, V.shadowRadius = Z.radius, V.shadowMapSize = Z.mapSize, V.shadowCameraNear = Z.camera.near, V.shadowCameraFar = Z.camera.far, n.pointShadow[g] = V, n.pointShadowMap[g] = J, n.pointShadowMatrix[g] = w.shadow.matrix, b++;
        }
        n.point[g] = G, g++;
      } else if (w.isHemisphereLight) {
        const G = e.get(w);
        G.skyColor.copy(w.color).multiplyScalar(B), G.groundColor.copy(w.groundColor).multiplyScalar(B), n.hemi[h] = G, h++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = oe.LTC_FLOAT_1, n.rectAreaLTC2 = oe.LTC_FLOAT_2) : (n.rectAreaLTC1 = oe.LTC_HALF_1, n.rectAreaLTC2 = oe.LTC_HALF_2)), n.ambient[0] = d, n.ambient[1] = u, n.ambient[2] = f;
    const I = n.hash;
    (I.directionalLength !== m || I.pointLength !== g || I.spotLength !== M || I.rectAreaLength !== p || I.hemiLength !== h || I.numDirectionalShadows !== T || I.numPointShadows !== b || I.numSpotShadows !== S || I.numSpotMaps !== k || I.numLightProbes !== C) && (n.directional.length = m, n.spot.length = M, n.rectArea.length = p, n.point.length = g, n.hemi.length = h, n.directionalShadow.length = T, n.directionalShadowMap.length = T, n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = S, n.spotShadowMap.length = S, n.directionalShadowMatrix.length = T, n.pointShadowMatrix.length = b, n.spotLightMatrix.length = S + k - R, n.spotLightMap.length = k, n.numSpotLightShadowsWithMaps = R, n.numLightProbes = C, I.directionalLength = m, I.pointLength = g, I.spotLength = M, I.rectAreaLength = p, I.hemiLength = h, I.numDirectionalShadows = T, I.numPointShadows = b, I.numSpotShadows = S, I.numSpotMaps = k, I.numLightProbes = C, n.version = Zp++);
  }
  function l(c, d) {
    let u = 0, f = 0, m = 0, g = 0, M = 0;
    const p = d.matrixWorldInverse;
    for (let h = 0, T = c.length; h < T; h++) {
      const b = c[h];
      if (b.isDirectionalLight) {
        const S = n.directional[u];
        S.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(p), u++;
      } else if (b.isSpotLight) {
        const S = n.spot[m];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(p), S.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(p), m++;
      } else if (b.isRectAreaLight) {
        const S = n.rectArea[g];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(p), a.identity(), s.copy(b.matrixWorld), s.premultiply(p), a.extractRotation(s), S.halfWidth.set(b.width * 0.5, 0, 0), S.halfHeight.set(0, b.height * 0.5, 0), S.halfWidth.applyMatrix4(a), S.halfHeight.applyMatrix4(a), g++;
      } else if (b.isPointLight) {
        const S = n.point[f];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(p), f++;
      } else if (b.isHemisphereLight) {
        const S = n.hemi[M];
        S.direction.setFromMatrixPosition(b.matrixWorld), S.direction.transformDirection(p), M++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Bo(i) {
  const e = new Qp(i), t = [], n = [];
  function r(d) {
    c.camera = d, t.length = 0, n.length = 0;
  }
  function s(d) {
    t.push(d);
  }
  function a(d) {
    n.push(d);
  }
  function o() {
    e.setup(t);
  }
  function l(d) {
    e.setupView(t, d);
  }
  const c = {
    lightsArray: t,
    shadowsArray: n,
    camera: null,
    lights: e,
    transmissionRenderTarget: {}
  };
  return {
    init: r,
    state: c,
    setupLights: o,
    setupLightsView: l,
    pushLight: s,
    pushShadow: a
  };
}
function em(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const a = e.get(r);
    let o;
    return a === void 0 ? (o = new Bo(i), e.set(r, [o])) : s >= a.length ? (o = new Bo(i), a.push(o)) : o = a[s], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
class tm extends $i {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = Kc, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class nm extends $i {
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
const im = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, rm = `uniform sampler2D shadow_pass;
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
function sm(i, e, t) {
  let n = new xa();
  const r = new Ge(), s = new Ge(), a = new st(), o = new tm({ depthPacking: Zc }), l = new nm(), c = {}, d = t.maxTextureSize, u = { [vn]: Et, [Et]: vn, [en]: en }, f = new xn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new Ge() },
      radius: { value: 4 }
    },
    vertexShader: im,
    fragmentShader: rm
  }), m = f.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const g = new Gn();
  g.setAttribute(
    "position",
    new $t(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const M = new nt(g, f), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Zo;
  let h = this.type;
  this.render = function(R, C, I) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || R.length === 0) return;
    const y = i.getRenderTarget(), x = i.getActiveCubeFace(), w = i.getActiveMipmapLevel(), X = i.state;
    X.setBlending(_n), X.buffers.color.setClear(1, 1, 1, 1), X.buffers.depth.setTest(!0), X.setScissorTest(!1);
    const B = h !== Qt && this.type === Qt, q = h === Qt && this.type !== Qt;
    for (let J = 0, G = R.length; J < G; J++) {
      const Z = R[J], V = Z.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", Z, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
      r.copy(V.mapSize);
      const se = V.getFrameExtents();
      if (r.multiply(se), s.copy(V.mapSize), (r.x > d || r.y > d) && (r.x > d && (s.x = Math.floor(d / se.x), r.x = s.x * se.x, V.mapSize.x = s.x), r.y > d && (s.y = Math.floor(d / se.y), r.y = s.y * se.y, V.mapSize.y = s.y)), V.map === null || B === !0 || q === !0) {
        const fe = this.type !== Qt ? { minFilter: zt, magFilter: zt } : {};
        V.map !== null && V.map.dispose(), V.map = new Hn(r.x, r.y, fe), V.map.texture.name = Z.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(V.map), i.clear();
      const ae = V.getViewportCount();
      for (let fe = 0; fe < ae; fe++) {
        const A = V.getViewport(fe);
        a.set(
          s.x * A.x,
          s.y * A.y,
          s.x * A.z,
          s.y * A.w
        ), X.viewport(a), V.updateMatrices(Z, fe), n = V.getFrustum(), S(C, I, V.camera, Z, this.type);
      }
      V.isPointLightShadow !== !0 && this.type === Qt && T(V, I), V.needsUpdate = !1;
    }
    h = this.type, p.needsUpdate = !1, i.setRenderTarget(y, x, w);
  };
  function T(R, C) {
    const I = e.update(M);
    f.defines.VSM_SAMPLES !== R.blurSamples && (f.defines.VSM_SAMPLES = R.blurSamples, m.defines.VSM_SAMPLES = R.blurSamples, f.needsUpdate = !0, m.needsUpdate = !0), R.mapPass === null && (R.mapPass = new Hn(r.x, r.y)), f.uniforms.shadow_pass.value = R.map.texture, f.uniforms.resolution.value = R.mapSize, f.uniforms.radius.value = R.radius, i.setRenderTarget(R.mapPass), i.clear(), i.renderBufferDirect(C, null, I, f, M, null), m.uniforms.shadow_pass.value = R.mapPass.texture, m.uniforms.resolution.value = R.mapSize, m.uniforms.radius.value = R.radius, i.setRenderTarget(R.map), i.clear(), i.renderBufferDirect(C, null, I, m, M, null);
  }
  function b(R, C, I, y) {
    let x = null;
    const w = I.isPointLight === !0 ? R.customDistanceMaterial : R.customDepthMaterial;
    if (w !== void 0)
      x = w;
    else if (x = I.isPointLight === !0 ? l : o, i.localClippingEnabled && C.clipShadows === !0 && Array.isArray(C.clippingPlanes) && C.clippingPlanes.length !== 0 || C.displacementMap && C.displacementScale !== 0 || C.alphaMap && C.alphaTest > 0 || C.map && C.alphaTest > 0) {
      const X = x.uuid, B = C.uuid;
      let q = c[X];
      q === void 0 && (q = {}, c[X] = q);
      let J = q[B];
      J === void 0 && (J = x.clone(), q[B] = J, C.addEventListener("dispose", k)), x = J;
    }
    if (x.visible = C.visible, x.wireframe = C.wireframe, y === Qt ? x.side = C.shadowSide !== null ? C.shadowSide : C.side : x.side = C.shadowSide !== null ? C.shadowSide : u[C.side], x.alphaMap = C.alphaMap, x.alphaTest = C.alphaTest, x.map = C.map, x.clipShadows = C.clipShadows, x.clippingPlanes = C.clippingPlanes, x.clipIntersection = C.clipIntersection, x.displacementMap = C.displacementMap, x.displacementScale = C.displacementScale, x.displacementBias = C.displacementBias, x.wireframeLinewidth = C.wireframeLinewidth, x.linewidth = C.linewidth, I.isPointLight === !0 && x.isMeshDistanceMaterial === !0) {
      const X = i.properties.get(x);
      X.light = I;
    }
    return x;
  }
  function S(R, C, I, y, x) {
    if (R.visible === !1) return;
    if (R.layers.test(C.layers) && (R.isMesh || R.isLine || R.isPoints) && (R.castShadow || R.receiveShadow && x === Qt) && (!R.frustumCulled || n.intersectsObject(R))) {
      R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, R.matrixWorld);
      const B = e.update(R), q = R.material;
      if (Array.isArray(q)) {
        const J = B.groups;
        for (let G = 0, Z = J.length; G < Z; G++) {
          const V = J[G], se = q[V.materialIndex];
          if (se && se.visible) {
            const ae = b(R, se, y, x);
            R.onBeforeShadow(i, R, C, I, B, ae, V), i.renderBufferDirect(I, null, B, ae, R, V), R.onAfterShadow(i, R, C, I, B, ae, V);
          }
        }
      } else if (q.visible) {
        const J = b(R, q, y, x);
        R.onBeforeShadow(i, R, C, I, B, J, null), i.renderBufferDirect(I, null, B, J, R, null), R.onAfterShadow(i, R, C, I, B, J, null);
      }
    }
    const X = R.children;
    for (let B = 0, q = X.length; B < q; B++)
      S(X[B], C, I, y, x);
  }
  function k(R) {
    R.target.removeEventListener("dispose", k);
    for (const I in c) {
      const y = c[I], x = R.target.uuid;
      x in y && (y[x].dispose(), delete y[x]);
    }
  }
}
const am = {
  [_s]: gs,
  [vs]: ys,
  [xs]: Ss,
  [pi]: Ms,
  [gs]: _s,
  [ys]: vs,
  [Ss]: xs,
  [Ms]: pi
};
function om(i, e) {
  function t() {
    let P = !1;
    const le = new st();
    let W = null;
    const K = new st(0, 0, 0, 0);
    return {
      setMask: function(ue) {
        W !== ue && !P && (i.colorMask(ue, ue, ue, ue), W = ue);
      },
      setLocked: function(ue) {
        P = ue;
      },
      setClear: function(ue, he, Pe, rt, ut) {
        ut === !0 && (ue *= rt, he *= rt, Pe *= rt), le.set(ue, he, Pe, rt), K.equals(le) === !1 && (i.clearColor(ue, he, Pe, rt), K.copy(le));
      },
      reset: function() {
        P = !1, W = null, K.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let P = !1, le = !1, W = null, K = null, ue = null;
    return {
      setReversed: function(he) {
        if (le !== he) {
          const Pe = e.get("EXT_clip_control");
          le ? Pe.clipControlEXT(Pe.LOWER_LEFT_EXT, Pe.ZERO_TO_ONE_EXT) : Pe.clipControlEXT(Pe.LOWER_LEFT_EXT, Pe.NEGATIVE_ONE_TO_ONE_EXT);
          const rt = ue;
          ue = null, this.setClear(rt);
        }
        le = he;
      },
      getReversed: function() {
        return le;
      },
      setTest: function(he) {
        he ? te(i.DEPTH_TEST) : pe(i.DEPTH_TEST);
      },
      setMask: function(he) {
        W !== he && !P && (i.depthMask(he), W = he);
      },
      setFunc: function(he) {
        if (le && (he = am[he]), K !== he) {
          switch (he) {
            case _s:
              i.depthFunc(i.NEVER);
              break;
            case gs:
              i.depthFunc(i.ALWAYS);
              break;
            case vs:
              i.depthFunc(i.LESS);
              break;
            case pi:
              i.depthFunc(i.LEQUAL);
              break;
            case xs:
              i.depthFunc(i.EQUAL);
              break;
            case Ms:
              i.depthFunc(i.GEQUAL);
              break;
            case ys:
              i.depthFunc(i.GREATER);
              break;
            case Ss:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          K = he;
        }
      },
      setLocked: function(he) {
        P = he;
      },
      setClear: function(he) {
        ue !== he && (le && (he = 1 - he), i.clearDepth(he), ue = he);
      },
      reset: function() {
        P = !1, W = null, K = null, ue = null, le = !1;
      }
    };
  }
  function r() {
    let P = !1, le = null, W = null, K = null, ue = null, he = null, Pe = null, rt = null, ut = null;
    return {
      setTest: function(qe) {
        P || (qe ? te(i.STENCIL_TEST) : pe(i.STENCIL_TEST));
      },
      setMask: function(qe) {
        le !== qe && !P && (i.stencilMask(qe), le = qe);
      },
      setFunc: function(qe, Lt, Xt) {
        (W !== qe || K !== Lt || ue !== Xt) && (i.stencilFunc(qe, Lt, Xt), W = qe, K = Lt, ue = Xt);
      },
      setOp: function(qe, Lt, Xt) {
        (he !== qe || Pe !== Lt || rt !== Xt) && (i.stencilOp(qe, Lt, Xt), he = qe, Pe = Lt, rt = Xt);
      },
      setLocked: function(qe) {
        P = qe;
      },
      setClear: function(qe) {
        ut !== qe && (i.clearStencil(qe), ut = qe);
      },
      reset: function() {
        P = !1, le = null, W = null, K = null, ue = null, he = null, Pe = null, rt = null, ut = null;
      }
    };
  }
  const s = new t(), a = new n(), o = new r(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let d = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), m = [], g = null, M = !1, p = null, h = null, T = null, b = null, S = null, k = null, R = null, C = new Be(0, 0, 0), I = 0, y = !1, x = null, w = null, X = null, B = null, q = null;
  const J = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let G = !1, Z = 0;
  const V = i.getParameter(i.VERSION);
  V.indexOf("WebGL") !== -1 ? (Z = parseFloat(/^WebGL (\d)/.exec(V)[1]), G = Z >= 1) : V.indexOf("OpenGL ES") !== -1 && (Z = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]), G = Z >= 2);
  let se = null, ae = {};
  const fe = i.getParameter(i.SCISSOR_BOX), A = i.getParameter(i.VIEWPORT), Q = new st().fromArray(fe), N = new st().fromArray(A);
  function $(P, le, W, K) {
    const ue = new Uint8Array(4), he = i.createTexture();
    i.bindTexture(P, he), i.texParameteri(P, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(P, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Pe = 0; Pe < W; Pe++)
      P === i.TEXTURE_3D || P === i.TEXTURE_2D_ARRAY ? i.texImage3D(le, 0, i.RGBA, 1, 1, K, 0, i.RGBA, i.UNSIGNED_BYTE, ue) : i.texImage2D(le + Pe, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, ue);
    return he;
  }
  const ie = {};
  ie[i.TEXTURE_2D] = $(i.TEXTURE_2D, i.TEXTURE_2D, 1), ie[i.TEXTURE_CUBE_MAP] = $(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ie[i.TEXTURE_2D_ARRAY] = $(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), ie[i.TEXTURE_3D] = $(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), te(i.DEPTH_TEST), a.setFunc(pi), Ne(!1), Oe(Ha), te(i.CULL_FACE), U(_n);
  function te(P) {
    d[P] !== !0 && (i.enable(P), d[P] = !0);
  }
  function pe(P) {
    d[P] !== !1 && (i.disable(P), d[P] = !1);
  }
  function Te(P, le) {
    return u[P] !== le ? (i.bindFramebuffer(P, le), u[P] = le, P === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = le), P === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = le), !0) : !1;
  }
  function Re(P, le) {
    let W = m, K = !1;
    if (P) {
      W = f.get(le), W === void 0 && (W = [], f.set(le, W));
      const ue = P.textures;
      if (W.length !== ue.length || W[0] !== i.COLOR_ATTACHMENT0) {
        for (let he = 0, Pe = ue.length; he < Pe; he++)
          W[he] = i.COLOR_ATTACHMENT0 + he;
        W.length = ue.length, K = !0;
      }
    } else
      W[0] !== i.BACK && (W[0] = i.BACK, K = !0);
    K && i.drawBuffers(W);
  }
  function Xe(P) {
    return g !== P ? (i.useProgram(P), g = P, !0) : !1;
  }
  const Fe = {
    [Ln]: i.FUNC_ADD,
    [Ec]: i.FUNC_SUBTRACT,
    [bc]: i.FUNC_REVERSE_SUBTRACT
  };
  Fe[Tc] = i.MIN, Fe[Ac] = i.MAX;
  const Je = {
    [wc]: i.ZERO,
    [Cc]: i.ONE,
    [Rc]: i.SRC_COLOR,
    [ps]: i.SRC_ALPHA,
    [Nc]: i.SRC_ALPHA_SATURATE,
    [Uc]: i.DST_COLOR,
    [Dc]: i.DST_ALPHA,
    [Pc]: i.ONE_MINUS_SRC_COLOR,
    [ms]: i.ONE_MINUS_SRC_ALPHA,
    [Ic]: i.ONE_MINUS_DST_COLOR,
    [Lc]: i.ONE_MINUS_DST_ALPHA,
    [Fc]: i.CONSTANT_COLOR,
    [Oc]: i.ONE_MINUS_CONSTANT_COLOR,
    [Bc]: i.CONSTANT_ALPHA,
    [zc]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function U(P, le, W, K, ue, he, Pe, rt, ut, qe) {
    if (P === _n) {
      M === !0 && (pe(i.BLEND), M = !1);
      return;
    }
    if (M === !1 && (te(i.BLEND), M = !0), P !== Sc) {
      if (P !== p || qe !== y) {
        if ((h !== Ln || S !== Ln) && (i.blendEquation(i.FUNC_ADD), h = Ln, S = Ln), qe)
          switch (P) {
            case hi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Va:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case Ga:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case $a:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
        else
          switch (P) {
            case hi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Va:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case Ga:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case $a:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
        T = null, b = null, k = null, R = null, C.set(0, 0, 0), I = 0, p = P, y = qe;
      }
      return;
    }
    ue = ue || le, he = he || W, Pe = Pe || K, (le !== h || ue !== S) && (i.blendEquationSeparate(Fe[le], Fe[ue]), h = le, S = ue), (W !== T || K !== b || he !== k || Pe !== R) && (i.blendFuncSeparate(Je[W], Je[K], Je[he], Je[Pe]), T = W, b = K, k = he, R = Pe), (rt.equals(C) === !1 || ut !== I) && (i.blendColor(rt.r, rt.g, rt.b, ut), C.copy(rt), I = ut), p = P, y = !1;
  }
  function vt(P, le) {
    P.side === en ? pe(i.CULL_FACE) : te(i.CULL_FACE);
    let W = P.side === Et;
    le && (W = !W), Ne(W), P.blending === hi && P.transparent === !1 ? U(_n) : U(P.blending, P.blendEquation, P.blendSrc, P.blendDst, P.blendEquationAlpha, P.blendSrcAlpha, P.blendDstAlpha, P.blendColor, P.blendAlpha, P.premultipliedAlpha), a.setFunc(P.depthFunc), a.setTest(P.depthTest), a.setMask(P.depthWrite), s.setMask(P.colorWrite);
    const K = P.stencilWrite;
    o.setTest(K), K && (o.setMask(P.stencilWriteMask), o.setFunc(P.stencilFunc, P.stencilRef, P.stencilFuncMask), o.setOp(P.stencilFail, P.stencilZFail, P.stencilZPass)), Qe(P.polygonOffset, P.polygonOffsetFactor, P.polygonOffsetUnits), P.alphaToCoverage === !0 ? te(i.SAMPLE_ALPHA_TO_COVERAGE) : pe(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ne(P) {
    x !== P && (P ? i.frontFace(i.CW) : i.frontFace(i.CCW), x = P);
  }
  function Oe(P) {
    P !== xc ? (te(i.CULL_FACE), P !== w && (P === Ha ? i.cullFace(i.BACK) : P === Mc ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : pe(i.CULL_FACE), w = P;
  }
  function Ee(P) {
    P !== X && (G && i.lineWidth(P), X = P);
  }
  function Qe(P, le, W) {
    P ? (te(i.POLYGON_OFFSET_FILL), (B !== le || q !== W) && (i.polygonOffset(le, W), B = le, q = W)) : pe(i.POLYGON_OFFSET_FILL);
  }
  function be(P) {
    P ? te(i.SCISSOR_TEST) : pe(i.SCISSOR_TEST);
  }
  function E(P) {
    P === void 0 && (P = i.TEXTURE0 + J - 1), se !== P && (i.activeTexture(P), se = P);
  }
  function _(P, le, W) {
    W === void 0 && (se === null ? W = i.TEXTURE0 + J - 1 : W = se);
    let K = ae[W];
    K === void 0 && (K = { type: void 0, texture: void 0 }, ae[W] = K), (K.type !== P || K.texture !== le) && (se !== W && (i.activeTexture(W), se = W), i.bindTexture(P, le || ie[P]), K.type = P, K.texture = le);
  }
  function F() {
    const P = ae[se];
    P !== void 0 && P.type !== void 0 && (i.bindTexture(P.type, null), P.type = void 0, P.texture = void 0);
  }
  function j() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function ee() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function Y() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function ye() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function ce() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function me() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function ke() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function ne() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function _e() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function Ae() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function we(P) {
    Q.equals(P) === !1 && (i.scissor(P.x, P.y, P.z, P.w), Q.copy(P));
  }
  function ge(P) {
    N.equals(P) === !1 && (i.viewport(P.x, P.y, P.z, P.w), N.copy(P));
  }
  function ze(P, le) {
    let W = c.get(le);
    W === void 0 && (W = /* @__PURE__ */ new WeakMap(), c.set(le, W));
    let K = W.get(P);
    K === void 0 && (K = i.getUniformBlockIndex(le, P.name), W.set(P, K));
  }
  function Ue(P, le) {
    const K = c.get(le).get(P);
    l.get(le) !== K && (i.uniformBlockBinding(le, K, P.__bindingPointIndex), l.set(le, K));
  }
  function Ke() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), a.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), d = {}, se = null, ae = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), m = [], g = null, M = !1, p = null, h = null, T = null, b = null, S = null, k = null, R = null, C = new Be(0, 0, 0), I = 0, y = !1, x = null, w = null, X = null, B = null, q = null, Q.set(0, 0, i.canvas.width, i.canvas.height), N.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: s,
      depth: a,
      stencil: o
    },
    enable: te,
    disable: pe,
    bindFramebuffer: Te,
    drawBuffers: Re,
    useProgram: Xe,
    setBlending: U,
    setMaterial: vt,
    setFlipSided: Ne,
    setCullFace: Oe,
    setLineWidth: Ee,
    setPolygonOffset: Qe,
    setScissorTest: be,
    activeTexture: E,
    bindTexture: _,
    unbindTexture: F,
    compressedTexImage2D: j,
    compressedTexImage3D: ee,
    texImage2D: _e,
    texImage3D: Ae,
    updateUBOMapping: ze,
    uniformBlockBinding: Ue,
    texStorage2D: ke,
    texStorage3D: ne,
    texSubImage2D: Y,
    texSubImage3D: ye,
    compressedTexSubImage2D: ce,
    compressedTexSubImage3D: me,
    scissor: we,
    viewport: ge,
    reset: Ke
  };
}
function zo(i, e, t, n) {
  const r = lm(n);
  switch (t) {
    case il:
      return i * e;
    case sl:
      return i * e;
    case al:
      return i * e * 2;
    case ol:
      return i * e / r.components * r.byteLength;
    case pa:
      return i * e / r.components * r.byteLength;
    case ll:
      return i * e * 2 / r.components * r.byteLength;
    case ma:
      return i * e * 2 / r.components * r.byteLength;
    case rl:
      return i * e * 3 / r.components * r.byteLength;
    case Bt:
      return i * e * 4 / r.components * r.byteLength;
    case _a:
      return i * e * 4 / r.components * r.byteLength;
    case mr:
    case _r:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case gr:
    case vr:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Cs:
    case Ps:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case ws:
    case Rs:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    case Ds:
    case Ls:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Us:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Is:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ns:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Fs:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Os:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Bs:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case zs:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case ks:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Hs:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Vs:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Gs:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case $s:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ws:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Xs:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case qs:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case xr:
    case Ys:
    case js:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case cl:
    case Ks:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case Zs:
    case Js:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function lm(i) {
  switch (i) {
    case sn:
    case el:
      return { byteLength: 1, components: 1 };
    case Bi:
    case tl:
    case ki:
      return { byteLength: 2, components: 1 };
    case ua:
    case fa:
      return { byteLength: 2, components: 4 };
    case kn:
    case da:
    case tn:
      return { byteLength: 4, components: 1 };
    case nl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
function cm(i, e, t, n, r, s, a) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new Ge(), d = /* @__PURE__ */ new WeakMap();
  let u;
  const f = /* @__PURE__ */ new WeakMap();
  let m = !1;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(E, _) {
    return m ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(E, _)
    ) : br("canvas");
  }
  function M(E, _, F) {
    let j = 1;
    const ee = be(E);
    if ((ee.width > F || ee.height > F) && (j = F / Math.max(ee.width, ee.height)), j < 1)
      if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap || typeof VideoFrame < "u" && E instanceof VideoFrame) {
        const Y = Math.floor(j * ee.width), ye = Math.floor(j * ee.height);
        u === void 0 && (u = g(Y, ye));
        const ce = _ ? g(Y, ye) : u;
        return ce.width = Y, ce.height = ye, ce.getContext("2d").drawImage(E, 0, 0, Y, ye), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + ee.width + "x" + ee.height + ") to (" + Y + "x" + ye + ")."), ce;
      } else
        return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ee.width + "x" + ee.height + ")."), E;
    return E;
  }
  function p(E) {
    return E.generateMipmaps;
  }
  function h(E) {
    i.generateMipmap(E);
  }
  function T(E) {
    return E.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : E.isWebGL3DRenderTarget ? i.TEXTURE_3D : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function b(E, _, F, j, ee = !1) {
    if (E !== null) {
      if (i[E] !== void 0) return i[E];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
    }
    let Y = _;
    if (_ === i.RED && (F === i.FLOAT && (Y = i.R32F), F === i.HALF_FLOAT && (Y = i.R16F), F === i.UNSIGNED_BYTE && (Y = i.R8)), _ === i.RED_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.R8UI), F === i.UNSIGNED_SHORT && (Y = i.R16UI), F === i.UNSIGNED_INT && (Y = i.R32UI), F === i.BYTE && (Y = i.R8I), F === i.SHORT && (Y = i.R16I), F === i.INT && (Y = i.R32I)), _ === i.RG && (F === i.FLOAT && (Y = i.RG32F), F === i.HALF_FLOAT && (Y = i.RG16F), F === i.UNSIGNED_BYTE && (Y = i.RG8)), _ === i.RG_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RG8UI), F === i.UNSIGNED_SHORT && (Y = i.RG16UI), F === i.UNSIGNED_INT && (Y = i.RG32UI), F === i.BYTE && (Y = i.RG8I), F === i.SHORT && (Y = i.RG16I), F === i.INT && (Y = i.RG32I)), _ === i.RGB_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RGB8UI), F === i.UNSIGNED_SHORT && (Y = i.RGB16UI), F === i.UNSIGNED_INT && (Y = i.RGB32UI), F === i.BYTE && (Y = i.RGB8I), F === i.SHORT && (Y = i.RGB16I), F === i.INT && (Y = i.RGB32I)), _ === i.RGBA_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RGBA8UI), F === i.UNSIGNED_SHORT && (Y = i.RGBA16UI), F === i.UNSIGNED_INT && (Y = i.RGBA32UI), F === i.BYTE && (Y = i.RGBA8I), F === i.SHORT && (Y = i.RGBA16I), F === i.INT && (Y = i.RGBA32I)), _ === i.RGB && F === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), _ === i.RGBA) {
      const ye = ee ? Cr : He.getTransfer(j);
      F === i.FLOAT && (Y = i.RGBA32F), F === i.HALF_FLOAT && (Y = i.RGBA16F), F === i.UNSIGNED_BYTE && (Y = ye === Ye ? i.SRGB8_ALPHA8 : i.RGBA8), F === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4), F === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1);
    }
    return (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) && e.get("EXT_color_buffer_float"), Y;
  }
  function S(E, _) {
    let F;
    return E ? _ === null || _ === kn || _ === gi ? F = i.DEPTH24_STENCIL8 : _ === tn ? F = i.DEPTH32F_STENCIL8 : _ === Bi && (F = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : _ === null || _ === kn || _ === gi ? F = i.DEPTH_COMPONENT24 : _ === tn ? F = i.DEPTH_COMPONENT32F : _ === Bi && (F = i.DEPTH_COMPONENT16), F;
  }
  function k(E, _) {
    return p(E) === !0 || E.isFramebufferTexture && E.minFilter !== zt && E.minFilter !== Gt ? Math.log2(Math.max(_.width, _.height)) + 1 : E.mipmaps !== void 0 && E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? _.mipmaps.length : 1;
  }
  function R(E) {
    const _ = E.target;
    _.removeEventListener("dispose", R), I(_), _.isVideoTexture && d.delete(_);
  }
  function C(E) {
    const _ = E.target;
    _.removeEventListener("dispose", C), x(_);
  }
  function I(E) {
    const _ = n.get(E);
    if (_.__webglInit === void 0) return;
    const F = E.source, j = f.get(F);
    if (j) {
      const ee = j[_.__cacheKey];
      ee.usedTimes--, ee.usedTimes === 0 && y(E), Object.keys(j).length === 0 && f.delete(F);
    }
    n.remove(E);
  }
  function y(E) {
    const _ = n.get(E);
    i.deleteTexture(_.__webglTexture);
    const F = E.source, j = f.get(F);
    delete j[_.__cacheKey], a.memory.textures--;
  }
  function x(E) {
    const _ = n.get(E);
    if (E.depthTexture && (E.depthTexture.dispose(), n.remove(E.depthTexture)), E.isWebGLCubeRenderTarget)
      for (let j = 0; j < 6; j++) {
        if (Array.isArray(_.__webglFramebuffer[j]))
          for (let ee = 0; ee < _.__webglFramebuffer[j].length; ee++) i.deleteFramebuffer(_.__webglFramebuffer[j][ee]);
        else
          i.deleteFramebuffer(_.__webglFramebuffer[j]);
        _.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer[j]);
      }
    else {
      if (Array.isArray(_.__webglFramebuffer))
        for (let j = 0; j < _.__webglFramebuffer.length; j++) i.deleteFramebuffer(_.__webglFramebuffer[j]);
      else
        i.deleteFramebuffer(_.__webglFramebuffer);
      if (_.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer), _.__webglMultisampledFramebuffer && i.deleteFramebuffer(_.__webglMultisampledFramebuffer), _.__webglColorRenderbuffer)
        for (let j = 0; j < _.__webglColorRenderbuffer.length; j++)
          _.__webglColorRenderbuffer[j] && i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);
      _.__webglDepthRenderbuffer && i.deleteRenderbuffer(_.__webglDepthRenderbuffer);
    }
    const F = E.textures;
    for (let j = 0, ee = F.length; j < ee; j++) {
      const Y = n.get(F[j]);
      Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), a.memory.textures--), n.remove(F[j]);
    }
    n.remove(E);
  }
  let w = 0;
  function X() {
    w = 0;
  }
  function B() {
    const E = w;
    return E >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + r.maxTextures), w += 1, E;
  }
  function q(E) {
    const _ = [];
    return _.push(E.wrapS), _.push(E.wrapT), _.push(E.wrapR || 0), _.push(E.magFilter), _.push(E.minFilter), _.push(E.anisotropy), _.push(E.internalFormat), _.push(E.format), _.push(E.type), _.push(E.generateMipmaps), _.push(E.premultiplyAlpha), _.push(E.flipY), _.push(E.unpackAlignment), _.push(E.colorSpace), _.join();
  }
  function J(E, _) {
    const F = n.get(E);
    if (E.isVideoTexture && Ee(E), E.isRenderTargetTexture === !1 && E.version > 0 && F.__version !== E.version) {
      const j = E.image;
      if (j === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (j.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        N(F, E, _);
        return;
      }
    }
    t.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + _);
  }
  function G(E, _) {
    const F = n.get(E);
    if (E.version > 0 && F.__version !== E.version) {
      N(F, E, _);
      return;
    }
    t.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + _);
  }
  function Z(E, _) {
    const F = n.get(E);
    if (E.version > 0 && F.__version !== E.version) {
      N(F, E, _);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + _);
  }
  function V(E, _) {
    const F = n.get(E);
    if (E.version > 0 && F.__version !== E.version) {
      $(F, E, _);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + _);
  }
  const se = {
    [Ts]: i.REPEAT,
    [Nn]: i.CLAMP_TO_EDGE,
    [As]: i.MIRRORED_REPEAT
  }, ae = {
    [zt]: i.NEAREST,
    [jc]: i.NEAREST_MIPMAP_NEAREST,
    [qi]: i.NEAREST_MIPMAP_LINEAR,
    [Gt]: i.LINEAR,
    [Ir]: i.LINEAR_MIPMAP_NEAREST,
    [Fn]: i.LINEAR_MIPMAP_LINEAR
  }, fe = {
    [Qc]: i.NEVER,
    [sh]: i.ALWAYS,
    [eh]: i.LESS,
    [dl]: i.LEQUAL,
    [th]: i.EQUAL,
    [rh]: i.GEQUAL,
    [nh]: i.GREATER,
    [ih]: i.NOTEQUAL
  };
  function A(E, _) {
    if (_.type === tn && e.has("OES_texture_float_linear") === !1 && (_.magFilter === Gt || _.magFilter === Ir || _.magFilter === qi || _.magFilter === Fn || _.minFilter === Gt || _.minFilter === Ir || _.minFilter === qi || _.minFilter === Fn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(E, i.TEXTURE_WRAP_S, se[_.wrapS]), i.texParameteri(E, i.TEXTURE_WRAP_T, se[_.wrapT]), (E === i.TEXTURE_3D || E === i.TEXTURE_2D_ARRAY) && i.texParameteri(E, i.TEXTURE_WRAP_R, se[_.wrapR]), i.texParameteri(E, i.TEXTURE_MAG_FILTER, ae[_.magFilter]), i.texParameteri(E, i.TEXTURE_MIN_FILTER, ae[_.minFilter]), _.compareFunction && (i.texParameteri(E, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(E, i.TEXTURE_COMPARE_FUNC, fe[_.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (_.magFilter === zt || _.minFilter !== qi && _.minFilter !== Fn || _.type === tn && e.has("OES_texture_float_linear") === !1) return;
      if (_.anisotropy > 1 || n.get(_).__currentAnisotropy) {
        const F = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(E, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(_.anisotropy, r.getMaxAnisotropy())), n.get(_).__currentAnisotropy = _.anisotropy;
      }
    }
  }
  function Q(E, _) {
    let F = !1;
    E.__webglInit === void 0 && (E.__webglInit = !0, _.addEventListener("dispose", R));
    const j = _.source;
    let ee = f.get(j);
    ee === void 0 && (ee = {}, f.set(j, ee));
    const Y = q(_);
    if (Y !== E.__cacheKey) {
      ee[Y] === void 0 && (ee[Y] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, F = !0), ee[Y].usedTimes++;
      const ye = ee[E.__cacheKey];
      ye !== void 0 && (ee[E.__cacheKey].usedTimes--, ye.usedTimes === 0 && y(_)), E.__cacheKey = Y, E.__webglTexture = ee[Y].texture;
    }
    return F;
  }
  function N(E, _, F) {
    let j = i.TEXTURE_2D;
    (_.isDataArrayTexture || _.isCompressedArrayTexture) && (j = i.TEXTURE_2D_ARRAY), _.isData3DTexture && (j = i.TEXTURE_3D);
    const ee = Q(E, _), Y = _.source;
    t.bindTexture(j, E.__webglTexture, i.TEXTURE0 + F);
    const ye = n.get(Y);
    if (Y.version !== ye.__version || ee === !0) {
      t.activeTexture(i.TEXTURE0 + F);
      const ce = He.getPrimaries(He.workingColorSpace), me = _.colorSpace === mn ? null : He.getPrimaries(_.colorSpace), ke = _.colorSpace === mn || ce === me ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, ke);
      let ne = M(_.image, !1, r.maxTextureSize);
      ne = Qe(_, ne);
      const _e = s.convert(_.format, _.colorSpace), Ae = s.convert(_.type);
      let we = b(_.internalFormat, _e, Ae, _.colorSpace, _.isVideoTexture);
      A(j, _);
      let ge;
      const ze = _.mipmaps, Ue = _.isVideoTexture !== !0, Ke = ye.__version === void 0 || ee === !0, P = Y.dataReady, le = k(_, ne);
      if (_.isDepthTexture)
        we = S(_.format === vi, _.type), Ke && (Ue ? t.texStorage2D(i.TEXTURE_2D, 1, we, ne.width, ne.height) : t.texImage2D(i.TEXTURE_2D, 0, we, ne.width, ne.height, 0, _e, Ae, null));
      else if (_.isDataTexture)
        if (ze.length > 0) {
          Ue && Ke && t.texStorage2D(i.TEXTURE_2D, le, we, ze[0].width, ze[0].height);
          for (let W = 0, K = ze.length; W < K; W++)
            ge = ze[W], Ue ? P && t.texSubImage2D(i.TEXTURE_2D, W, 0, 0, ge.width, ge.height, _e, Ae, ge.data) : t.texImage2D(i.TEXTURE_2D, W, we, ge.width, ge.height, 0, _e, Ae, ge.data);
          _.generateMipmaps = !1;
        } else
          Ue ? (Ke && t.texStorage2D(i.TEXTURE_2D, le, we, ne.width, ne.height), P && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ne.width, ne.height, _e, Ae, ne.data)) : t.texImage2D(i.TEXTURE_2D, 0, we, ne.width, ne.height, 0, _e, Ae, ne.data);
      else if (_.isCompressedTexture)
        if (_.isCompressedArrayTexture) {
          Ue && Ke && t.texStorage3D(i.TEXTURE_2D_ARRAY, le, we, ze[0].width, ze[0].height, ne.depth);
          for (let W = 0, K = ze.length; W < K; W++)
            if (ge = ze[W], _.format !== Bt)
              if (_e !== null)
                if (Ue) {
                  if (P)
                    if (_.layerUpdates.size > 0) {
                      const ue = zo(ge.width, ge.height, _.format, _.type);
                      for (const he of _.layerUpdates) {
                        const Pe = ge.data.subarray(
                          he * ue / ge.data.BYTES_PER_ELEMENT,
                          (he + 1) * ue / ge.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, he, ge.width, ge.height, 1, _e, Pe);
                      }
                      _.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, ge.width, ge.height, ne.depth, _e, ge.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, W, we, ge.width, ge.height, ne.depth, 0, ge.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ue ? P && t.texSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, ge.width, ge.height, ne.depth, _e, Ae, ge.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, W, we, ge.width, ge.height, ne.depth, 0, _e, Ae, ge.data);
        } else {
          Ue && Ke && t.texStorage2D(i.TEXTURE_2D, le, we, ze[0].width, ze[0].height);
          for (let W = 0, K = ze.length; W < K; W++)
            ge = ze[W], _.format !== Bt ? _e !== null ? Ue ? P && t.compressedTexSubImage2D(i.TEXTURE_2D, W, 0, 0, ge.width, ge.height, _e, ge.data) : t.compressedTexImage2D(i.TEXTURE_2D, W, we, ge.width, ge.height, 0, ge.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ue ? P && t.texSubImage2D(i.TEXTURE_2D, W, 0, 0, ge.width, ge.height, _e, Ae, ge.data) : t.texImage2D(i.TEXTURE_2D, W, we, ge.width, ge.height, 0, _e, Ae, ge.data);
        }
      else if (_.isDataArrayTexture)
        if (Ue) {
          if (Ke && t.texStorage3D(i.TEXTURE_2D_ARRAY, le, we, ne.width, ne.height, ne.depth), P)
            if (_.layerUpdates.size > 0) {
              const W = zo(ne.width, ne.height, _.format, _.type);
              for (const K of _.layerUpdates) {
                const ue = ne.data.subarray(
                  K * W / ne.data.BYTES_PER_ELEMENT,
                  (K + 1) * W / ne.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, K, ne.width, ne.height, 1, _e, Ae, ue);
              }
              _.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ne.width, ne.height, ne.depth, _e, Ae, ne.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, we, ne.width, ne.height, ne.depth, 0, _e, Ae, ne.data);
      else if (_.isData3DTexture)
        Ue ? (Ke && t.texStorage3D(i.TEXTURE_3D, le, we, ne.width, ne.height, ne.depth), P && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ne.width, ne.height, ne.depth, _e, Ae, ne.data)) : t.texImage3D(i.TEXTURE_3D, 0, we, ne.width, ne.height, ne.depth, 0, _e, Ae, ne.data);
      else if (_.isFramebufferTexture) {
        if (Ke)
          if (Ue)
            t.texStorage2D(i.TEXTURE_2D, le, we, ne.width, ne.height);
          else {
            let W = ne.width, K = ne.height;
            for (let ue = 0; ue < le; ue++)
              t.texImage2D(i.TEXTURE_2D, ue, we, W, K, 0, _e, Ae, null), W >>= 1, K >>= 1;
          }
      } else if (ze.length > 0) {
        if (Ue && Ke) {
          const W = be(ze[0]);
          t.texStorage2D(i.TEXTURE_2D, le, we, W.width, W.height);
        }
        for (let W = 0, K = ze.length; W < K; W++)
          ge = ze[W], Ue ? P && t.texSubImage2D(i.TEXTURE_2D, W, 0, 0, _e, Ae, ge) : t.texImage2D(i.TEXTURE_2D, W, we, _e, Ae, ge);
        _.generateMipmaps = !1;
      } else if (Ue) {
        if (Ke) {
          const W = be(ne);
          t.texStorage2D(i.TEXTURE_2D, le, we, W.width, W.height);
        }
        P && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _e, Ae, ne);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, we, _e, Ae, ne);
      p(_) && h(j), ye.__version = Y.version, _.onUpdate && _.onUpdate(_);
    }
    E.__version = _.version;
  }
  function $(E, _, F) {
    if (_.image.length !== 6) return;
    const j = Q(E, _), ee = _.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, E.__webglTexture, i.TEXTURE0 + F);
    const Y = n.get(ee);
    if (ee.version !== Y.__version || j === !0) {
      t.activeTexture(i.TEXTURE0 + F);
      const ye = He.getPrimaries(He.workingColorSpace), ce = _.colorSpace === mn ? null : He.getPrimaries(_.colorSpace), me = _.colorSpace === mn || ye === ce ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, me);
      const ke = _.isCompressedTexture || _.image[0].isCompressedTexture, ne = _.image[0] && _.image[0].isDataTexture, _e = [];
      for (let K = 0; K < 6; K++)
        !ke && !ne ? _e[K] = M(_.image[K], !0, r.maxCubemapSize) : _e[K] = ne ? _.image[K].image : _.image[K], _e[K] = Qe(_, _e[K]);
      const Ae = _e[0], we = s.convert(_.format, _.colorSpace), ge = s.convert(_.type), ze = b(_.internalFormat, we, ge, _.colorSpace), Ue = _.isVideoTexture !== !0, Ke = Y.__version === void 0 || j === !0, P = ee.dataReady;
      let le = k(_, Ae);
      A(i.TEXTURE_CUBE_MAP, _);
      let W;
      if (ke) {
        Ue && Ke && t.texStorage2D(i.TEXTURE_CUBE_MAP, le, ze, Ae.width, Ae.height);
        for (let K = 0; K < 6; K++) {
          W = _e[K].mipmaps;
          for (let ue = 0; ue < W.length; ue++) {
            const he = W[ue];
            _.format !== Bt ? we !== null ? Ue ? P && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue, 0, 0, he.width, he.height, we, he.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue, ze, he.width, he.height, 0, he.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ue ? P && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue, 0, 0, he.width, he.height, we, ge, he.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue, ze, he.width, he.height, 0, we, ge, he.data);
          }
        }
      } else {
        if (W = _.mipmaps, Ue && Ke) {
          W.length > 0 && le++;
          const K = be(_e[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, le, ze, K.width, K.height);
        }
        for (let K = 0; K < 6; K++)
          if (ne) {
            Ue ? P && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, _e[K].width, _e[K].height, we, ge, _e[K].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, ze, _e[K].width, _e[K].height, 0, we, ge, _e[K].data);
            for (let ue = 0; ue < W.length; ue++) {
              const Pe = W[ue].image[K].image;
              Ue ? P && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue + 1, 0, 0, Pe.width, Pe.height, we, ge, Pe.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue + 1, ze, Pe.width, Pe.height, 0, we, ge, Pe.data);
            }
          } else {
            Ue ? P && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, we, ge, _e[K]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, ze, we, ge, _e[K]);
            for (let ue = 0; ue < W.length; ue++) {
              const he = W[ue];
              Ue ? P && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue + 1, 0, 0, we, ge, he.image[K]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, ue + 1, ze, we, ge, he.image[K]);
            }
          }
      }
      p(_) && h(i.TEXTURE_CUBE_MAP), Y.__version = ee.version, _.onUpdate && _.onUpdate(_);
    }
    E.__version = _.version;
  }
  function ie(E, _, F, j, ee, Y) {
    const ye = s.convert(F.format, F.colorSpace), ce = s.convert(F.type), me = b(F.internalFormat, ye, ce, F.colorSpace), ke = n.get(_), ne = n.get(F);
    if (ne.__renderTarget = _, !ke.__hasExternalTextures) {
      const _e = Math.max(1, _.width >> Y), Ae = Math.max(1, _.height >> Y);
      ee === i.TEXTURE_3D || ee === i.TEXTURE_2D_ARRAY ? t.texImage3D(ee, Y, me, _e, Ae, _.depth, 0, ye, ce, null) : t.texImage2D(ee, Y, me, _e, Ae, 0, ye, ce, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, E), Oe(_) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, j, ee, ne.__webglTexture, 0, Ne(_)) : (ee === i.TEXTURE_2D || ee >= i.TEXTURE_CUBE_MAP_POSITIVE_X && ee <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, j, ee, ne.__webglTexture, Y), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function te(E, _, F) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, E), _.depthBuffer) {
      const j = _.depthTexture, ee = j && j.isDepthTexture ? j.type : null, Y = S(_.stencilBuffer, ee), ye = _.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ce = Ne(_);
      Oe(_) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ce, Y, _.width, _.height) : F ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ce, Y, _.width, _.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, _.width, _.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, ye, i.RENDERBUFFER, E);
    } else {
      const j = _.textures;
      for (let ee = 0; ee < j.length; ee++) {
        const Y = j[ee], ye = s.convert(Y.format, Y.colorSpace), ce = s.convert(Y.type), me = b(Y.internalFormat, ye, ce, Y.colorSpace), ke = Ne(_);
        F && Oe(_) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ke, me, _.width, _.height) : Oe(_) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ke, me, _.width, _.height) : i.renderbufferStorage(i.RENDERBUFFER, me, _.width, _.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function pe(E, _) {
    if (_ && _.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i.FRAMEBUFFER, E), !(_.depthTexture && _.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const j = n.get(_.depthTexture);
    j.__renderTarget = _, (!j.__webglTexture || _.depthTexture.image.width !== _.width || _.depthTexture.image.height !== _.height) && (_.depthTexture.image.width = _.width, _.depthTexture.image.height = _.height, _.depthTexture.needsUpdate = !0), J(_.depthTexture, 0);
    const ee = j.__webglTexture, Y = Ne(_);
    if (_.depthTexture.format === di)
      Oe(_) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ee, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ee, 0);
    else if (_.depthTexture.format === vi)
      Oe(_) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ee, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ee, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Te(E) {
    const _ = n.get(E), F = E.isWebGLCubeRenderTarget === !0;
    if (_.__boundDepthTexture !== E.depthTexture) {
      const j = E.depthTexture;
      if (_.__depthDisposeCallback && _.__depthDisposeCallback(), j) {
        const ee = () => {
          delete _.__boundDepthTexture, delete _.__depthDisposeCallback, j.removeEventListener("dispose", ee);
        };
        j.addEventListener("dispose", ee), _.__depthDisposeCallback = ee;
      }
      _.__boundDepthTexture = j;
    }
    if (E.depthTexture && !_.__autoAllocateDepthBuffer) {
      if (F) throw new Error("target.depthTexture not supported in Cube render targets");
      pe(_.__webglFramebuffer, E);
    } else if (F) {
      _.__webglDepthbuffer = [];
      for (let j = 0; j < 6; j++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[j]), _.__webglDepthbuffer[j] === void 0)
          _.__webglDepthbuffer[j] = i.createRenderbuffer(), te(_.__webglDepthbuffer[j], E, !1);
        else {
          const ee = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = _.__webglDepthbuffer[j];
          i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, ee, i.RENDERBUFFER, Y);
        }
    } else if (t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer), _.__webglDepthbuffer === void 0)
      _.__webglDepthbuffer = i.createRenderbuffer(), te(_.__webglDepthbuffer, E, !1);
    else {
      const j = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ee = _.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, ee), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, ee);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Re(E, _, F) {
    const j = n.get(E);
    _ !== void 0 && ie(j.__webglFramebuffer, E, E.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), F !== void 0 && Te(E);
  }
  function Xe(E) {
    const _ = E.texture, F = n.get(E), j = n.get(_);
    E.addEventListener("dispose", C);
    const ee = E.textures, Y = E.isWebGLCubeRenderTarget === !0, ye = ee.length > 1;
    if (ye || (j.__webglTexture === void 0 && (j.__webglTexture = i.createTexture()), j.__version = _.version, a.memory.textures++), Y) {
      F.__webglFramebuffer = [];
      for (let ce = 0; ce < 6; ce++)
        if (_.mipmaps && _.mipmaps.length > 0) {
          F.__webglFramebuffer[ce] = [];
          for (let me = 0; me < _.mipmaps.length; me++)
            F.__webglFramebuffer[ce][me] = i.createFramebuffer();
        } else
          F.__webglFramebuffer[ce] = i.createFramebuffer();
    } else {
      if (_.mipmaps && _.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let ce = 0; ce < _.mipmaps.length; ce++)
          F.__webglFramebuffer[ce] = i.createFramebuffer();
      } else
        F.__webglFramebuffer = i.createFramebuffer();
      if (ye)
        for (let ce = 0, me = ee.length; ce < me; ce++) {
          const ke = n.get(ee[ce]);
          ke.__webglTexture === void 0 && (ke.__webglTexture = i.createTexture(), a.memory.textures++);
        }
      if (E.samples > 0 && Oe(E) === !1) {
        F.__webglMultisampledFramebuffer = i.createFramebuffer(), F.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let ce = 0; ce < ee.length; ce++) {
          const me = ee[ce];
          F.__webglColorRenderbuffer[ce] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, F.__webglColorRenderbuffer[ce]);
          const ke = s.convert(me.format, me.colorSpace), ne = s.convert(me.type), _e = b(me.internalFormat, ke, ne, me.colorSpace, E.isXRRenderTarget === !0), Ae = Ne(E);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Ae, _e, E.width, E.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ce, i.RENDERBUFFER, F.__webglColorRenderbuffer[ce]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), E.depthBuffer && (F.__webglDepthRenderbuffer = i.createRenderbuffer(), te(F.__webglDepthRenderbuffer, E, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, j.__webglTexture), A(i.TEXTURE_CUBE_MAP, _);
      for (let ce = 0; ce < 6; ce++)
        if (_.mipmaps && _.mipmaps.length > 0)
          for (let me = 0; me < _.mipmaps.length; me++)
            ie(F.__webglFramebuffer[ce][me], E, _, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ce, me);
        else
          ie(F.__webglFramebuffer[ce], E, _, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ce, 0);
      p(_) && h(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (ye) {
      for (let ce = 0, me = ee.length; ce < me; ce++) {
        const ke = ee[ce], ne = n.get(ke);
        t.bindTexture(i.TEXTURE_2D, ne.__webglTexture), A(i.TEXTURE_2D, ke), ie(F.__webglFramebuffer, E, ke, i.COLOR_ATTACHMENT0 + ce, i.TEXTURE_2D, 0), p(ke) && h(i.TEXTURE_2D);
      }
      t.unbindTexture();
    } else {
      let ce = i.TEXTURE_2D;
      if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (ce = E.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(ce, j.__webglTexture), A(ce, _), _.mipmaps && _.mipmaps.length > 0)
        for (let me = 0; me < _.mipmaps.length; me++)
          ie(F.__webglFramebuffer[me], E, _, i.COLOR_ATTACHMENT0, ce, me);
      else
        ie(F.__webglFramebuffer, E, _, i.COLOR_ATTACHMENT0, ce, 0);
      p(_) && h(ce), t.unbindTexture();
    }
    E.depthBuffer && Te(E);
  }
  function Fe(E) {
    const _ = E.textures;
    for (let F = 0, j = _.length; F < j; F++) {
      const ee = _[F];
      if (p(ee)) {
        const Y = T(E), ye = n.get(ee).__webglTexture;
        t.bindTexture(Y, ye), h(Y), t.unbindTexture();
      }
    }
  }
  const Je = [], U = [];
  function vt(E) {
    if (E.samples > 0) {
      if (Oe(E) === !1) {
        const _ = E.textures, F = E.width, j = E.height;
        let ee = i.COLOR_BUFFER_BIT;
        const Y = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ye = n.get(E), ce = _.length > 1;
        if (ce)
          for (let me = 0; me < _.length; me++)
            t.bindFramebuffer(i.FRAMEBUFFER, ye.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, ye.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, ye.__webglMultisampledFramebuffer), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ye.__webglFramebuffer);
        for (let me = 0; me < _.length; me++) {
          if (E.resolveDepthBuffer && (E.depthBuffer && (ee |= i.DEPTH_BUFFER_BIT), E.stencilBuffer && E.resolveStencilBuffer && (ee |= i.STENCIL_BUFFER_BIT)), ce) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, ye.__webglColorRenderbuffer[me]);
            const ke = n.get(_[me]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ke, 0);
          }
          i.blitFramebuffer(0, 0, F, j, 0, 0, F, j, ee, i.NEAREST), l === !0 && (Je.length = 0, U.length = 0, Je.push(i.COLOR_ATTACHMENT0 + me), E.depthBuffer && E.resolveDepthBuffer === !1 && (Je.push(Y), U.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, U)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, Je));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ce)
          for (let me = 0; me < _.length; me++) {
            t.bindFramebuffer(i.FRAMEBUFFER, ye.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.RENDERBUFFER, ye.__webglColorRenderbuffer[me]);
            const ke = n.get(_[me]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, ye.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.TEXTURE_2D, ke, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ye.__webglMultisampledFramebuffer);
      } else if (E.depthBuffer && E.resolveDepthBuffer === !1 && l) {
        const _ = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [_]);
      }
    }
  }
  function Ne(E) {
    return Math.min(r.maxSamples, E.samples);
  }
  function Oe(E) {
    const _ = n.get(E);
    return E.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && _.__useRenderToTexture !== !1;
  }
  function Ee(E) {
    const _ = a.render.frame;
    d.get(E) !== _ && (d.set(E, _), E.update());
  }
  function Qe(E, _) {
    const F = E.colorSpace, j = E.format, ee = E.type;
    return E.isCompressedTexture === !0 || E.isVideoTexture === !0 || F !== Mi && F !== mn && (He.getTransfer(F) === Ye ? (j !== Bt || ee !== sn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", F)), _;
  }
  function be(E) {
    return typeof HTMLImageElement < "u" && E instanceof HTMLImageElement ? (c.width = E.naturalWidth || E.width, c.height = E.naturalHeight || E.height) : typeof VideoFrame < "u" && E instanceof VideoFrame ? (c.width = E.displayWidth, c.height = E.displayHeight) : (c.width = E.width, c.height = E.height), c;
  }
  this.allocateTextureUnit = B, this.resetTextureUnits = X, this.setTexture2D = J, this.setTexture2DArray = G, this.setTexture3D = Z, this.setTextureCube = V, this.rebindTextures = Re, this.setupRenderTarget = Xe, this.updateRenderTargetMipmap = Fe, this.updateMultisampleRenderTarget = vt, this.setupDepthRenderbuffer = Te, this.setupFrameBufferTexture = ie, this.useMultisampledRTT = Oe;
}
function hm(i, e) {
  function t(n, r = mn) {
    let s;
    const a = He.getTransfer(r);
    if (n === sn) return i.UNSIGNED_BYTE;
    if (n === ua) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === fa) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === nl) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === el) return i.BYTE;
    if (n === tl) return i.SHORT;
    if (n === Bi) return i.UNSIGNED_SHORT;
    if (n === da) return i.INT;
    if (n === kn) return i.UNSIGNED_INT;
    if (n === tn) return i.FLOAT;
    if (n === ki) return i.HALF_FLOAT;
    if (n === il) return i.ALPHA;
    if (n === rl) return i.RGB;
    if (n === Bt) return i.RGBA;
    if (n === sl) return i.LUMINANCE;
    if (n === al) return i.LUMINANCE_ALPHA;
    if (n === di) return i.DEPTH_COMPONENT;
    if (n === vi) return i.DEPTH_STENCIL;
    if (n === ol) return i.RED;
    if (n === pa) return i.RED_INTEGER;
    if (n === ll) return i.RG;
    if (n === ma) return i.RG_INTEGER;
    if (n === _a) return i.RGBA_INTEGER;
    if (n === mr || n === _r || n === gr || n === vr)
      if (a === Ye)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === mr) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === _r) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === gr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === vr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === mr) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === _r) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === gr) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === vr) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === ws || n === Cs || n === Rs || n === Ps)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === ws) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Cs) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Rs) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === Ps) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === Ds || n === Ls || n === Us)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === Ds || n === Ls) return a === Ye ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === Us) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === Is || n === Ns || n === Fs || n === Os || n === Bs || n === zs || n === ks || n === Hs || n === Vs || n === Gs || n === $s || n === Ws || n === Xs || n === qs)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === Is) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Ns) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === Fs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Os) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Bs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === zs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === ks) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === Hs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Vs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Gs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === $s) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Ws) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Xs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === qs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === xr || n === Ys || n === js)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === xr) return a === Ye ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Ys) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === js) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === cl || n === Ks || n === Zs || n === Js)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === xr) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === Ks) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === Zs) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Js) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === gi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
class dm extends Dt {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.cameras = e;
  }
}
class li extends _t {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const um = { type: "move" };
class cs {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new li(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new li(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new H(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new H()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new li(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new H(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new H()), this._grip;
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
    let r = null, s = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = !0;
        for (const M of e.hand.values()) {
          const p = t.getJointPose(M, n), h = this._getHandJoint(c, M);
          p !== null && (h.matrix.fromArray(p.transform.matrix), h.matrix.decompose(h.position, h.rotation, h.scale), h.matrixWorldNeedsUpdate = !0, h.jointRadius = p.radius), h.visible = p !== null;
        }
        const d = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = d.position.distanceTo(u.position), m = 0.02, g = 5e-3;
        c.inputState.pinching && f > m + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !c.inputState.pinching && f <= m - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(um)));
    }
    return o !== null && (o.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new li();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
const fm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, pm = `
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
class mm {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t, n) {
    if (this.texture === null) {
      const r = new bt(), s = e.properties.get(r);
      s.__webglTexture = t.texture, (t.depthNear != n.depthNear || t.depthFar != n.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = r;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new xn({
        vertexShader: fm,
        fragmentShader: pm,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new nt(new Rr(20, 20), n);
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
class _m extends yi {
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, a = null, o = "local-floor", l = 1, c = null, d = null, u = null, f = null, m = null, g = null;
    const M = new mm(), p = t.getContextAttributes();
    let h = null, T = null;
    const b = [], S = [], k = new Ge();
    let R = null;
    const C = new Dt();
    C.viewport = new st();
    const I = new Dt();
    I.viewport = new st();
    const y = [C, I], x = new dm();
    let w = null, X = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(N) {
      let $ = b[N];
      return $ === void 0 && ($ = new cs(), b[N] = $), $.getTargetRaySpace();
    }, this.getControllerGrip = function(N) {
      let $ = b[N];
      return $ === void 0 && ($ = new cs(), b[N] = $), $.getGripSpace();
    }, this.getHand = function(N) {
      let $ = b[N];
      return $ === void 0 && ($ = new cs(), b[N] = $), $.getHandSpace();
    };
    function B(N) {
      const $ = S.indexOf(N.inputSource);
      if ($ === -1)
        return;
      const ie = b[$];
      ie !== void 0 && (ie.update(N.inputSource, N.frame, c || a), ie.dispatchEvent({ type: N.type, data: N.inputSource }));
    }
    function q() {
      r.removeEventListener("select", B), r.removeEventListener("selectstart", B), r.removeEventListener("selectend", B), r.removeEventListener("squeeze", B), r.removeEventListener("squeezestart", B), r.removeEventListener("squeezeend", B), r.removeEventListener("end", q), r.removeEventListener("inputsourceschange", J);
      for (let N = 0; N < b.length; N++) {
        const $ = S[N];
        $ !== null && (S[N] = null, b[N].disconnect($));
      }
      w = null, X = null, M.reset(), e.setRenderTarget(h), m = null, f = null, u = null, r = null, T = null, Q.stop(), n.isPresenting = !1, e.setPixelRatio(R), e.setSize(k.width, k.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(N) {
      s = N, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(N) {
      o = N, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(N) {
      c = N;
    }, this.getBaseLayer = function() {
      return f !== null ? f : m;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(N) {
      if (r = N, r !== null) {
        if (h = e.getRenderTarget(), r.addEventListener("select", B), r.addEventListener("selectstart", B), r.addEventListener("selectend", B), r.addEventListener("squeeze", B), r.addEventListener("squeezestart", B), r.addEventListener("squeezeend", B), r.addEventListener("end", q), r.addEventListener("inputsourceschange", J), p.xrCompatible !== !0 && await t.makeXRCompatible(), R = e.getPixelRatio(), e.getSize(k), r.renderState.layers === void 0) {
          const $ = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: s
          };
          m = new XRWebGLLayer(r, t, $), r.updateRenderState({ baseLayer: m }), e.setPixelRatio(1), e.setSize(m.framebufferWidth, m.framebufferHeight, !1), T = new Hn(
            m.framebufferWidth,
            m.framebufferHeight,
            {
              format: Bt,
              type: sn,
              colorSpace: e.outputColorSpace,
              stencilBuffer: p.stencil
            }
          );
        } else {
          let $ = null, ie = null, te = null;
          p.depth && (te = p.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, $ = p.stencil ? vi : di, ie = p.stencil ? gi : kn);
          const pe = {
            colorFormat: t.RGBA8,
            depthFormat: te,
            scaleFactor: s
          };
          u = new XRWebGLBinding(r, t), f = u.createProjectionLayer(pe), r.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, !1), T = new Hn(
            f.textureWidth,
            f.textureHeight,
            {
              format: Bt,
              type: sn,
              depthTexture: new bl(f.textureWidth, f.textureHeight, ie, void 0, void 0, void 0, void 0, void 0, void 0, $),
              stencilBuffer: p.stencil,
              colorSpace: e.outputColorSpace,
              samples: p.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1
            }
          );
        }
        T.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await r.requestReferenceSpace(o), Q.setContext(r), Q.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return M.getDepthTexture();
    };
    function J(N) {
      for (let $ = 0; $ < N.removed.length; $++) {
        const ie = N.removed[$], te = S.indexOf(ie);
        te >= 0 && (S[te] = null, b[te].disconnect(ie));
      }
      for (let $ = 0; $ < N.added.length; $++) {
        const ie = N.added[$];
        let te = S.indexOf(ie);
        if (te === -1) {
          for (let Te = 0; Te < b.length; Te++)
            if (Te >= S.length) {
              S.push(ie), te = Te;
              break;
            } else if (S[Te] === null) {
              S[Te] = ie, te = Te;
              break;
            }
          if (te === -1) break;
        }
        const pe = b[te];
        pe && pe.connect(ie);
      }
    }
    const G = new H(), Z = new H();
    function V(N, $, ie) {
      G.setFromMatrixPosition($.matrixWorld), Z.setFromMatrixPosition(ie.matrixWorld);
      const te = G.distanceTo(Z), pe = $.projectionMatrix.elements, Te = ie.projectionMatrix.elements, Re = pe[14] / (pe[10] - 1), Xe = pe[14] / (pe[10] + 1), Fe = (pe[9] + 1) / pe[5], Je = (pe[9] - 1) / pe[5], U = (pe[8] - 1) / pe[0], vt = (Te[8] + 1) / Te[0], Ne = Re * U, Oe = Re * vt, Ee = te / (-U + vt), Qe = Ee * -U;
      if ($.matrixWorld.decompose(N.position, N.quaternion, N.scale), N.translateX(Qe), N.translateZ(Ee), N.matrixWorld.compose(N.position, N.quaternion, N.scale), N.matrixWorldInverse.copy(N.matrixWorld).invert(), pe[10] === -1)
        N.projectionMatrix.copy($.projectionMatrix), N.projectionMatrixInverse.copy($.projectionMatrixInverse);
      else {
        const be = Re + Ee, E = Xe + Ee, _ = Ne - Qe, F = Oe + (te - Qe), j = Fe * Xe / E * be, ee = Je * Xe / E * be;
        N.projectionMatrix.makePerspective(_, F, j, ee, be, E), N.projectionMatrixInverse.copy(N.projectionMatrix).invert();
      }
    }
    function se(N, $) {
      $ === null ? N.matrixWorld.copy(N.matrix) : N.matrixWorld.multiplyMatrices($.matrixWorld, N.matrix), N.matrixWorldInverse.copy(N.matrixWorld).invert();
    }
    this.updateCamera = function(N) {
      if (r === null) return;
      let $ = N.near, ie = N.far;
      M.texture !== null && (M.depthNear > 0 && ($ = M.depthNear), M.depthFar > 0 && (ie = M.depthFar)), x.near = I.near = C.near = $, x.far = I.far = C.far = ie, (w !== x.near || X !== x.far) && (r.updateRenderState({
        depthNear: x.near,
        depthFar: x.far
      }), w = x.near, X = x.far), C.layers.mask = N.layers.mask | 2, I.layers.mask = N.layers.mask | 4, x.layers.mask = C.layers.mask | I.layers.mask;
      const te = N.parent, pe = x.cameras;
      se(x, te);
      for (let Te = 0; Te < pe.length; Te++)
        se(pe[Te], te);
      pe.length === 2 ? V(x, C, I) : x.projectionMatrix.copy(C.projectionMatrix), ae(N, x, te);
    };
    function ae(N, $, ie) {
      ie === null ? N.matrix.copy($.matrixWorld) : (N.matrix.copy(ie.matrixWorld), N.matrix.invert(), N.matrix.multiply($.matrixWorld)), N.matrix.decompose(N.position, N.quaternion, N.scale), N.updateMatrixWorld(!0), N.projectionMatrix.copy($.projectionMatrix), N.projectionMatrixInverse.copy($.projectionMatrixInverse), N.isPerspectiveCamera && (N.fov = Qs * 2 * Math.atan(1 / N.projectionMatrix.elements[5]), N.zoom = 1);
    }
    this.getCamera = function() {
      return x;
    }, this.getFoveation = function() {
      if (!(f === null && m === null))
        return l;
    }, this.setFoveation = function(N) {
      l = N, f !== null && (f.fixedFoveation = N), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = N);
    }, this.hasDepthSensing = function() {
      return M.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return M.getMesh(x);
    };
    let fe = null;
    function A(N, $) {
      if (d = $.getViewerPose(c || a), g = $, d !== null) {
        const ie = d.views;
        m !== null && (e.setRenderTargetFramebuffer(T, m.framebuffer), e.setRenderTarget(T));
        let te = !1;
        ie.length !== x.cameras.length && (x.cameras.length = 0, te = !0);
        for (let Te = 0; Te < ie.length; Te++) {
          const Re = ie[Te];
          let Xe = null;
          if (m !== null)
            Xe = m.getViewport(Re);
          else {
            const Je = u.getViewSubImage(f, Re);
            Xe = Je.viewport, Te === 0 && (e.setRenderTargetTextures(
              T,
              Je.colorTexture,
              f.ignoreDepthValues ? void 0 : Je.depthStencilTexture
            ), e.setRenderTarget(T));
          }
          let Fe = y[Te];
          Fe === void 0 && (Fe = new Dt(), Fe.layers.enable(Te), Fe.viewport = new st(), y[Te] = Fe), Fe.matrix.fromArray(Re.transform.matrix), Fe.matrix.decompose(Fe.position, Fe.quaternion, Fe.scale), Fe.projectionMatrix.fromArray(Re.projectionMatrix), Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(), Fe.viewport.set(Xe.x, Xe.y, Xe.width, Xe.height), Te === 0 && (x.matrix.copy(Fe.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale)), te === !0 && x.cameras.push(Fe);
        }
        const pe = r.enabledFeatures;
        if (pe && pe.includes("depth-sensing")) {
          const Te = u.getDepthInformation(ie[0]);
          Te && Te.isValid && Te.texture && M.init(e, Te, r.renderState);
        }
      }
      for (let ie = 0; ie < b.length; ie++) {
        const te = S[ie], pe = b[ie];
        te !== null && pe !== void 0 && pe.update(te, $, c || a);
      }
      fe && fe(N, $), $.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: $ }), g = null;
    }
    const Q = new Sl();
    Q.setAnimationLoop(A), this.setAnimationLoop = function(N) {
      fe = N;
    }, this.dispose = function() {
    };
  }
}
const Rn = /* @__PURE__ */ new Wt(), gm = /* @__PURE__ */ new it();
function vm(i, e) {
  function t(p, h) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), h.value.copy(p.matrix);
  }
  function n(p, h) {
    h.color.getRGB(p.fogColor.value, xl(i)), h.isFog ? (p.fogNear.value = h.near, p.fogFar.value = h.far) : h.isFogExp2 && (p.fogDensity.value = h.density);
  }
  function r(p, h, T, b, S) {
    h.isMeshBasicMaterial || h.isMeshLambertMaterial ? s(p, h) : h.isMeshToonMaterial ? (s(p, h), u(p, h)) : h.isMeshPhongMaterial ? (s(p, h), d(p, h)) : h.isMeshStandardMaterial ? (s(p, h), f(p, h), h.isMeshPhysicalMaterial && m(p, h, S)) : h.isMeshMatcapMaterial ? (s(p, h), g(p, h)) : h.isMeshDepthMaterial ? s(p, h) : h.isMeshDistanceMaterial ? (s(p, h), M(p, h)) : h.isMeshNormalMaterial ? s(p, h) : h.isLineBasicMaterial ? (a(p, h), h.isLineDashedMaterial && o(p, h)) : h.isPointsMaterial ? l(p, h, T, b) : h.isSpriteMaterial ? c(p, h) : h.isShadowMaterial ? (p.color.value.copy(h.color), p.opacity.value = h.opacity) : h.isShaderMaterial && (h.uniformsNeedUpdate = !1);
  }
  function s(p, h) {
    p.opacity.value = h.opacity, h.color && p.diffuse.value.copy(h.color), h.emissive && p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity), h.map && (p.map.value = h.map, t(h.map, p.mapTransform)), h.alphaMap && (p.alphaMap.value = h.alphaMap, t(h.alphaMap, p.alphaMapTransform)), h.bumpMap && (p.bumpMap.value = h.bumpMap, t(h.bumpMap, p.bumpMapTransform), p.bumpScale.value = h.bumpScale, h.side === Et && (p.bumpScale.value *= -1)), h.normalMap && (p.normalMap.value = h.normalMap, t(h.normalMap, p.normalMapTransform), p.normalScale.value.copy(h.normalScale), h.side === Et && p.normalScale.value.negate()), h.displacementMap && (p.displacementMap.value = h.displacementMap, t(h.displacementMap, p.displacementMapTransform), p.displacementScale.value = h.displacementScale, p.displacementBias.value = h.displacementBias), h.emissiveMap && (p.emissiveMap.value = h.emissiveMap, t(h.emissiveMap, p.emissiveMapTransform)), h.specularMap && (p.specularMap.value = h.specularMap, t(h.specularMap, p.specularMapTransform)), h.alphaTest > 0 && (p.alphaTest.value = h.alphaTest);
    const T = e.get(h), b = T.envMap, S = T.envMapRotation;
    b && (p.envMap.value = b, Rn.copy(S), Rn.x *= -1, Rn.y *= -1, Rn.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === !1 && (Rn.y *= -1, Rn.z *= -1), p.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Rn)), p.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = h.reflectivity, p.ior.value = h.ior, p.refractionRatio.value = h.refractionRatio), h.lightMap && (p.lightMap.value = h.lightMap, p.lightMapIntensity.value = h.lightMapIntensity, t(h.lightMap, p.lightMapTransform)), h.aoMap && (p.aoMap.value = h.aoMap, p.aoMapIntensity.value = h.aoMapIntensity, t(h.aoMap, p.aoMapTransform));
  }
  function a(p, h) {
    p.diffuse.value.copy(h.color), p.opacity.value = h.opacity, h.map && (p.map.value = h.map, t(h.map, p.mapTransform));
  }
  function o(p, h) {
    p.dashSize.value = h.dashSize, p.totalSize.value = h.dashSize + h.gapSize, p.scale.value = h.scale;
  }
  function l(p, h, T, b) {
    p.diffuse.value.copy(h.color), p.opacity.value = h.opacity, p.size.value = h.size * T, p.scale.value = b * 0.5, h.map && (p.map.value = h.map, t(h.map, p.uvTransform)), h.alphaMap && (p.alphaMap.value = h.alphaMap, t(h.alphaMap, p.alphaMapTransform)), h.alphaTest > 0 && (p.alphaTest.value = h.alphaTest);
  }
  function c(p, h) {
    p.diffuse.value.copy(h.color), p.opacity.value = h.opacity, p.rotation.value = h.rotation, h.map && (p.map.value = h.map, t(h.map, p.mapTransform)), h.alphaMap && (p.alphaMap.value = h.alphaMap, t(h.alphaMap, p.alphaMapTransform)), h.alphaTest > 0 && (p.alphaTest.value = h.alphaTest);
  }
  function d(p, h) {
    p.specular.value.copy(h.specular), p.shininess.value = Math.max(h.shininess, 1e-4);
  }
  function u(p, h) {
    h.gradientMap && (p.gradientMap.value = h.gradientMap);
  }
  function f(p, h) {
    p.metalness.value = h.metalness, h.metalnessMap && (p.metalnessMap.value = h.metalnessMap, t(h.metalnessMap, p.metalnessMapTransform)), p.roughness.value = h.roughness, h.roughnessMap && (p.roughnessMap.value = h.roughnessMap, t(h.roughnessMap, p.roughnessMapTransform)), h.envMap && (p.envMapIntensity.value = h.envMapIntensity);
  }
  function m(p, h, T) {
    p.ior.value = h.ior, h.sheen > 0 && (p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen), p.sheenRoughness.value = h.sheenRoughness, h.sheenColorMap && (p.sheenColorMap.value = h.sheenColorMap, t(h.sheenColorMap, p.sheenColorMapTransform)), h.sheenRoughnessMap && (p.sheenRoughnessMap.value = h.sheenRoughnessMap, t(h.sheenRoughnessMap, p.sheenRoughnessMapTransform))), h.clearcoat > 0 && (p.clearcoat.value = h.clearcoat, p.clearcoatRoughness.value = h.clearcoatRoughness, h.clearcoatMap && (p.clearcoatMap.value = h.clearcoatMap, t(h.clearcoatMap, p.clearcoatMapTransform)), h.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = h.clearcoatRoughnessMap, t(h.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), h.clearcoatNormalMap && (p.clearcoatNormalMap.value = h.clearcoatNormalMap, t(h.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale), h.side === Et && p.clearcoatNormalScale.value.negate())), h.dispersion > 0 && (p.dispersion.value = h.dispersion), h.iridescence > 0 && (p.iridescence.value = h.iridescence, p.iridescenceIOR.value = h.iridescenceIOR, p.iridescenceThicknessMinimum.value = h.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = h.iridescenceThicknessRange[1], h.iridescenceMap && (p.iridescenceMap.value = h.iridescenceMap, t(h.iridescenceMap, p.iridescenceMapTransform)), h.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = h.iridescenceThicknessMap, t(h.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), h.transmission > 0 && (p.transmission.value = h.transmission, p.transmissionSamplerMap.value = T.texture, p.transmissionSamplerSize.value.set(T.width, T.height), h.transmissionMap && (p.transmissionMap.value = h.transmissionMap, t(h.transmissionMap, p.transmissionMapTransform)), p.thickness.value = h.thickness, h.thicknessMap && (p.thicknessMap.value = h.thicknessMap, t(h.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = h.attenuationDistance, p.attenuationColor.value.copy(h.attenuationColor)), h.anisotropy > 0 && (p.anisotropyVector.value.set(h.anisotropy * Math.cos(h.anisotropyRotation), h.anisotropy * Math.sin(h.anisotropyRotation)), h.anisotropyMap && (p.anisotropyMap.value = h.anisotropyMap, t(h.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = h.specularIntensity, p.specularColor.value.copy(h.specularColor), h.specularColorMap && (p.specularColorMap.value = h.specularColorMap, t(h.specularColorMap, p.specularColorMapTransform)), h.specularIntensityMap && (p.specularIntensityMap.value = h.specularIntensityMap, t(h.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function g(p, h) {
    h.matcap && (p.matcap.value = h.matcap);
  }
  function M(p, h) {
    const T = e.get(h).light;
    p.referencePosition.value.setFromMatrixPosition(T.matrixWorld), p.nearDistance.value = T.shadow.camera.near, p.farDistance.value = T.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: r
  };
}
function xm(i, e, t, n) {
  let r = {}, s = {}, a = [];
  const o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(T, b) {
    const S = b.program;
    n.uniformBlockBinding(T, S);
  }
  function c(T, b) {
    let S = r[T.id];
    S === void 0 && (g(T), S = d(T), r[T.id] = S, T.addEventListener("dispose", p));
    const k = b.program;
    n.updateUBOMapping(T, k);
    const R = e.render.frame;
    s[T.id] !== R && (f(T), s[T.id] = R);
  }
  function d(T) {
    const b = u();
    T.__bindingPointIndex = b;
    const S = i.createBuffer(), k = T.__size, R = T.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, S), i.bufferData(i.UNIFORM_BUFFER, k, R), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, b, S), S;
  }
  function u() {
    for (let T = 0; T < o; T++)
      if (a.indexOf(T) === -1)
        return a.push(T), T;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(T) {
    const b = r[T.id], S = T.uniforms, k = T.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, b);
    for (let R = 0, C = S.length; R < C; R++) {
      const I = Array.isArray(S[R]) ? S[R] : [S[R]];
      for (let y = 0, x = I.length; y < x; y++) {
        const w = I[y];
        if (m(w, R, y, k) === !0) {
          const X = w.__offset, B = Array.isArray(w.value) ? w.value : [w.value];
          let q = 0;
          for (let J = 0; J < B.length; J++) {
            const G = B[J], Z = M(G);
            typeof G == "number" || typeof G == "boolean" ? (w.__data[0] = G, i.bufferSubData(i.UNIFORM_BUFFER, X + q, w.__data)) : G.isMatrix3 ? (w.__data[0] = G.elements[0], w.__data[1] = G.elements[1], w.__data[2] = G.elements[2], w.__data[3] = 0, w.__data[4] = G.elements[3], w.__data[5] = G.elements[4], w.__data[6] = G.elements[5], w.__data[7] = 0, w.__data[8] = G.elements[6], w.__data[9] = G.elements[7], w.__data[10] = G.elements[8], w.__data[11] = 0) : (G.toArray(w.__data, q), q += Z.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, X, w.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(T, b, S, k) {
    const R = T.value, C = b + "_" + S;
    if (k[C] === void 0)
      return typeof R == "number" || typeof R == "boolean" ? k[C] = R : k[C] = R.clone(), !0;
    {
      const I = k[C];
      if (typeof R == "number" || typeof R == "boolean") {
        if (I !== R)
          return k[C] = R, !0;
      } else if (I.equals(R) === !1)
        return I.copy(R), !0;
    }
    return !1;
  }
  function g(T) {
    const b = T.uniforms;
    let S = 0;
    const k = 16;
    for (let C = 0, I = b.length; C < I; C++) {
      const y = Array.isArray(b[C]) ? b[C] : [b[C]];
      for (let x = 0, w = y.length; x < w; x++) {
        const X = y[x], B = Array.isArray(X.value) ? X.value : [X.value];
        for (let q = 0, J = B.length; q < J; q++) {
          const G = B[q], Z = M(G), V = S % k, se = V % Z.boundary, ae = V + se;
          S += se, ae !== 0 && k - ae < Z.storage && (S += k - ae), X.__data = new Float32Array(Z.storage / Float32Array.BYTES_PER_ELEMENT), X.__offset = S, S += Z.storage;
        }
      }
    }
    const R = S % k;
    return R > 0 && (S += k - R), T.__size = S, T.__cache = {}, this;
  }
  function M(T) {
    const b = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof T == "number" || typeof T == "boolean" ? (b.boundary = 4, b.storage = 4) : T.isVector2 ? (b.boundary = 8, b.storage = 8) : T.isVector3 || T.isColor ? (b.boundary = 16, b.storage = 12) : T.isVector4 ? (b.boundary = 16, b.storage = 16) : T.isMatrix3 ? (b.boundary = 48, b.storage = 48) : T.isMatrix4 ? (b.boundary = 64, b.storage = 64) : T.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", T), b;
  }
  function p(T) {
    const b = T.target;
    b.removeEventListener("dispose", p);
    const S = a.indexOf(b.__bindingPointIndex);
    a.splice(S, 1), i.deleteBuffer(r[b.id]), delete r[b.id], delete s[b.id];
  }
  function h() {
    for (const T in r)
      i.deleteBuffer(r[T]);
    a = [], r = {}, s = {};
  }
  return {
    bind: l,
    update: c,
    dispose: h
  };
}
class Mm {
  constructor(e = {}) {
    const {
      canvas: t = oh(),
      context: n = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: d = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: f = !1
    } = e;
    this.isWebGLRenderer = !0;
    let m;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      m = n.getContextAttributes().alpha;
    } else
      m = a;
    const g = new Uint32Array(4), M = new Int32Array(4);
    let p = null, h = null;
    const T = [], b = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Pt, this.toneMapping = gn, this.toneMappingExposure = 1;
    const S = this;
    let k = !1, R = 0, C = 0, I = null, y = -1, x = null;
    const w = new st(), X = new st();
    let B = null;
    const q = new Be(0);
    let J = 0, G = t.width, Z = t.height, V = 1, se = null, ae = null;
    const fe = new st(0, 0, G, Z), A = new st(0, 0, G, Z);
    let Q = !1;
    const N = new xa();
    let $ = !1, ie = !1;
    const te = new it(), pe = new it(), Te = new H(), Re = new st(), Xe = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Fe = !1;
    function Je() {
      return I === null ? V : 1;
    }
    let U = n;
    function vt(v, D) {
      return t.getContext(v, D);
    }
    try {
      const v = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: d,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${ha}`), t.addEventListener("webglcontextlost", K, !1), t.addEventListener("webglcontextrestored", ue, !1), t.addEventListener("webglcontextcreationerror", he, !1), U === null) {
        const D = "webgl2";
        if (U = vt(D, v), U === null)
          throw vt(D) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (v) {
      throw console.error("THREE.WebGLRenderer: " + v.message), v;
    }
    let Ne, Oe, Ee, Qe, be, E, _, F, j, ee, Y, ye, ce, me, ke, ne, _e, Ae, we, ge, ze, Ue, Ke, P;
    function le() {
      Ne = new Tf(U), Ne.init(), Ue = new hm(U, Ne), Oe = new xf(U, Ne, e, Ue), Ee = new om(U, Ne), Oe.reverseDepthBuffer && f && Ee.buffers.depth.setReversed(!0), Qe = new Cf(U), be = new Xp(), E = new cm(U, Ne, Ee, be, Oe, Ue, Qe), _ = new yf(S), F = new bf(S), j = new Ih(U), Ke = new gf(U, j), ee = new Af(U, j, Qe, Ke), Y = new Pf(U, ee, j, Qe), we = new Rf(U, Oe, E), ne = new Mf(be), ye = new Wp(S, _, F, Ne, Oe, Ke, ne), ce = new vm(S, be), me = new Yp(), ke = new em(Ne), Ae = new _f(S, _, F, Ee, Y, m, l), _e = new sm(S, Y, Oe), P = new xm(U, Qe, Oe, Ee), ge = new vf(U, Ne, Qe), ze = new wf(U, Ne, Qe), Qe.programs = ye.programs, S.capabilities = Oe, S.extensions = Ne, S.properties = be, S.renderLists = me, S.shadowMap = _e, S.state = Ee, S.info = Qe;
    }
    le();
    const W = new _m(S, U);
    this.xr = W, this.getContext = function() {
      return U;
    }, this.getContextAttributes = function() {
      return U.getContextAttributes();
    }, this.forceContextLoss = function() {
      const v = Ne.get("WEBGL_lose_context");
      v && v.loseContext();
    }, this.forceContextRestore = function() {
      const v = Ne.get("WEBGL_lose_context");
      v && v.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(v) {
      v !== void 0 && (V = v, this.setSize(G, Z, !1));
    }, this.getSize = function(v) {
      return v.set(G, Z);
    }, this.setSize = function(v, D, O = !0) {
      if (W.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      G = v, Z = D, t.width = Math.floor(v * V), t.height = Math.floor(D * V), O === !0 && (t.style.width = v + "px", t.style.height = D + "px"), this.setViewport(0, 0, v, D);
    }, this.getDrawingBufferSize = function(v) {
      return v.set(G * V, Z * V).floor();
    }, this.setDrawingBufferSize = function(v, D, O) {
      G = v, Z = D, V = O, t.width = Math.floor(v * O), t.height = Math.floor(D * O), this.setViewport(0, 0, v, D);
    }, this.getCurrentViewport = function(v) {
      return v.copy(w);
    }, this.getViewport = function(v) {
      return v.copy(fe);
    }, this.setViewport = function(v, D, O, z) {
      v.isVector4 ? fe.set(v.x, v.y, v.z, v.w) : fe.set(v, D, O, z), Ee.viewport(w.copy(fe).multiplyScalar(V).round());
    }, this.getScissor = function(v) {
      return v.copy(A);
    }, this.setScissor = function(v, D, O, z) {
      v.isVector4 ? A.set(v.x, v.y, v.z, v.w) : A.set(v, D, O, z), Ee.scissor(X.copy(A).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return Q;
    }, this.setScissorTest = function(v) {
      Ee.setScissorTest(Q = v);
    }, this.setOpaqueSort = function(v) {
      se = v;
    }, this.setTransparentSort = function(v) {
      ae = v;
    }, this.getClearColor = function(v) {
      return v.copy(Ae.getClearColor());
    }, this.setClearColor = function() {
      Ae.setClearColor.apply(Ae, arguments);
    }, this.getClearAlpha = function() {
      return Ae.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ae.setClearAlpha.apply(Ae, arguments);
    }, this.clear = function(v = !0, D = !0, O = !0) {
      let z = 0;
      if (v) {
        let L = !1;
        if (I !== null) {
          const re = I.texture.format;
          L = re === _a || re === ma || re === pa;
        }
        if (L) {
          const re = I.texture.type, de = re === sn || re === kn || re === Bi || re === gi || re === ua || re === fa, ve = Ae.getClearColor(), xe = Ae.getClearAlpha(), Ce = ve.r, De = ve.g, Me = ve.b;
          de ? (g[0] = Ce, g[1] = De, g[2] = Me, g[3] = xe, U.clearBufferuiv(U.COLOR, 0, g)) : (M[0] = Ce, M[1] = De, M[2] = Me, M[3] = xe, U.clearBufferiv(U.COLOR, 0, M));
        } else
          z |= U.COLOR_BUFFER_BIT;
      }
      D && (z |= U.DEPTH_BUFFER_BIT), O && (z |= U.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), U.clear(z);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", K, !1), t.removeEventListener("webglcontextrestored", ue, !1), t.removeEventListener("webglcontextcreationerror", he, !1), me.dispose(), ke.dispose(), be.dispose(), _.dispose(), F.dispose(), Y.dispose(), Ke.dispose(), P.dispose(), ye.dispose(), W.dispose(), W.removeEventListener("sessionstart", ya), W.removeEventListener("sessionend", Sa), yn.stop();
    };
    function K(v) {
      v.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), k = !0;
    }
    function ue() {
      console.log("THREE.WebGLRenderer: Context Restored."), k = !1;
      const v = Qe.autoReset, D = _e.enabled, O = _e.autoUpdate, z = _e.needsUpdate, L = _e.type;
      le(), Qe.autoReset = v, _e.enabled = D, _e.autoUpdate = O, _e.needsUpdate = z, _e.type = L;
    }
    function he(v) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", v.statusMessage);
    }
    function Pe(v) {
      const D = v.target;
      D.removeEventListener("dispose", Pe), rt(D);
    }
    function rt(v) {
      ut(v), be.remove(v);
    }
    function ut(v) {
      const D = be.get(v).programs;
      D !== void 0 && (D.forEach(function(O) {
        ye.releaseProgram(O);
      }), v.isShaderMaterial && ye.releaseShaderCache(v));
    }
    this.renderBufferDirect = function(v, D, O, z, L, re) {
      D === null && (D = Xe);
      const de = L.isMesh && L.matrixWorld.determinant() < 0, ve = zl(v, D, O, z, L);
      Ee.setMaterial(z, de);
      let xe = O.index, Ce = 1;
      if (z.wireframe === !0) {
        if (xe = ee.getWireframeAttribute(O), xe === void 0) return;
        Ce = 2;
      }
      const De = O.drawRange, Me = O.attributes.position;
      let Ve = De.start * Ce, Ze = (De.start + De.count) * Ce;
      re !== null && (Ve = Math.max(Ve, re.start * Ce), Ze = Math.min(Ze, (re.start + re.count) * Ce)), xe !== null ? (Ve = Math.max(Ve, 0), Ze = Math.min(Ze, xe.count)) : Me != null && (Ve = Math.max(Ve, 0), Ze = Math.min(Ze, Me.count));
      const et = Ze - Ve;
      if (et < 0 || et === 1 / 0) return;
      Ke.setup(L, z, ve, O, xe);
      let xt, $e = ge;
      if (xe !== null && (xt = j.get(xe), $e = ze, $e.setIndex(xt)), L.isMesh)
        z.wireframe === !0 ? (Ee.setLineWidth(z.wireframeLinewidth * Je()), $e.setMode(U.LINES)) : $e.setMode(U.TRIANGLES);
      else if (L.isLine) {
        let Se = z.linewidth;
        Se === void 0 && (Se = 1), Ee.setLineWidth(Se * Je()), L.isLineSegments ? $e.setMode(U.LINES) : L.isLineLoop ? $e.setMode(U.LINE_LOOP) : $e.setMode(U.LINE_STRIP);
      } else L.isPoints ? $e.setMode(U.POINTS) : L.isSprite && $e.setMode(U.TRIANGLES);
      if (L.isBatchedMesh)
        if (L._multiDrawInstances !== null)
          $e.renderMultiDrawInstances(L._multiDrawStarts, L._multiDrawCounts, L._multiDrawCount, L._multiDrawInstances);
        else if (Ne.get("WEBGL_multi_draw"))
          $e.renderMultiDraw(L._multiDrawStarts, L._multiDrawCounts, L._multiDrawCount);
        else {
          const Se = L._multiDrawStarts, qt = L._multiDrawCounts, We = L._multiDrawCount, Ut = xe ? j.get(xe).bytesPerElement : 1, Wn = be.get(z).currentProgram.getUniforms();
          for (let Tt = 0; Tt < We; Tt++)
            Wn.setValue(U, "_gl_DrawID", Tt), $e.render(Se[Tt] / Ut, qt[Tt]);
        }
      else if (L.isInstancedMesh)
        $e.renderInstances(Ve, et, L.count);
      else if (O.isInstancedBufferGeometry) {
        const Se = O._maxInstanceCount !== void 0 ? O._maxInstanceCount : 1 / 0, qt = Math.min(O.instanceCount, Se);
        $e.renderInstances(Ve, et, qt);
      } else
        $e.render(Ve, et);
    };
    function qe(v, D, O) {
      v.transparent === !0 && v.side === en && v.forceSinglePass === !1 ? (v.side = Et, v.needsUpdate = !0, Xi(v, D, O), v.side = vn, v.needsUpdate = !0, Xi(v, D, O), v.side = en) : Xi(v, D, O);
    }
    this.compile = function(v, D, O = null) {
      O === null && (O = v), h = ke.get(O), h.init(D), b.push(h), O.traverseVisible(function(L) {
        L.isLight && L.layers.test(D.layers) && (h.pushLight(L), L.castShadow && h.pushShadow(L));
      }), v !== O && v.traverseVisible(function(L) {
        L.isLight && L.layers.test(D.layers) && (h.pushLight(L), L.castShadow && h.pushShadow(L));
      }), h.setupLights();
      const z = /* @__PURE__ */ new Set();
      return v.traverse(function(L) {
        if (!(L.isMesh || L.isPoints || L.isLine || L.isSprite))
          return;
        const re = L.material;
        if (re)
          if (Array.isArray(re))
            for (let de = 0; de < re.length; de++) {
              const ve = re[de];
              qe(ve, O, L), z.add(ve);
            }
          else
            qe(re, O, L), z.add(re);
      }), b.pop(), h = null, z;
    }, this.compileAsync = function(v, D, O = null) {
      const z = this.compile(v, D, O);
      return new Promise((L) => {
        function re() {
          if (z.forEach(function(de) {
            be.get(de).currentProgram.isReady() && z.delete(de);
          }), z.size === 0) {
            L(v);
            return;
          }
          setTimeout(re, 10);
        }
        Ne.get("KHR_parallel_shader_compile") !== null ? re() : setTimeout(re, 10);
      });
    };
    let Lt = null;
    function Xt(v) {
      Lt && Lt(v);
    }
    function ya() {
      yn.stop();
    }
    function Sa() {
      yn.start();
    }
    const yn = new Sl();
    yn.setAnimationLoop(Xt), typeof self < "u" && yn.setContext(self), this.setAnimationLoop = function(v) {
      Lt = v, W.setAnimationLoop(v), v === null ? yn.stop() : yn.start();
    }, W.addEventListener("sessionstart", ya), W.addEventListener("sessionend", Sa), this.render = function(v, D) {
      if (D !== void 0 && D.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (k === !0) return;
      if (v.matrixWorldAutoUpdate === !0 && v.updateMatrixWorld(), D.parent === null && D.matrixWorldAutoUpdate === !0 && D.updateMatrixWorld(), W.enabled === !0 && W.isPresenting === !0 && (W.cameraAutoUpdate === !0 && W.updateCamera(D), D = W.getCamera()), v.isScene === !0 && v.onBeforeRender(S, v, D, I), h = ke.get(v, b.length), h.init(D), b.push(h), pe.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse), N.setFromProjectionMatrix(pe), ie = this.localClippingEnabled, $ = ne.init(this.clippingPlanes, ie), p = me.get(v, T.length), p.init(), T.push(p), W.enabled === !0 && W.isPresenting === !0) {
        const re = S.xr.getDepthSensingMesh();
        re !== null && Lr(re, D, -1 / 0, S.sortObjects);
      }
      Lr(v, D, 0, S.sortObjects), p.finish(), S.sortObjects === !0 && p.sort(se, ae), Fe = W.enabled === !1 || W.isPresenting === !1 || W.hasDepthSensing() === !1, Fe && Ae.addToRenderList(p, v), this.info.render.frame++, $ === !0 && ne.beginShadows();
      const O = h.state.shadowsArray;
      _e.render(O, v, D), $ === !0 && ne.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const z = p.opaque, L = p.transmissive;
      if (h.setupLights(), D.isArrayCamera) {
        const re = D.cameras;
        if (L.length > 0)
          for (let de = 0, ve = re.length; de < ve; de++) {
            const xe = re[de];
            ba(z, L, v, xe);
          }
        Fe && Ae.render(v);
        for (let de = 0, ve = re.length; de < ve; de++) {
          const xe = re[de];
          Ea(p, v, xe, xe.viewport);
        }
      } else
        L.length > 0 && ba(z, L, v, D), Fe && Ae.render(v), Ea(p, v, D);
      I !== null && (E.updateMultisampleRenderTarget(I), E.updateRenderTargetMipmap(I)), v.isScene === !0 && v.onAfterRender(S, v, D), Ke.resetDefaultState(), y = -1, x = null, b.pop(), b.length > 0 ? (h = b[b.length - 1], $ === !0 && ne.setGlobalState(S.clippingPlanes, h.state.camera)) : h = null, T.pop(), T.length > 0 ? p = T[T.length - 1] : p = null;
    };
    function Lr(v, D, O, z) {
      if (v.visible === !1) return;
      if (v.layers.test(D.layers)) {
        if (v.isGroup)
          O = v.renderOrder;
        else if (v.isLOD)
          v.autoUpdate === !0 && v.update(D);
        else if (v.isLight)
          h.pushLight(v), v.castShadow && h.pushShadow(v);
        else if (v.isSprite) {
          if (!v.frustumCulled || N.intersectsSprite(v)) {
            z && Re.setFromMatrixPosition(v.matrixWorld).applyMatrix4(pe);
            const de = Y.update(v), ve = v.material;
            ve.visible && p.push(v, de, ve, O, Re.z, null);
          }
        } else if ((v.isMesh || v.isLine || v.isPoints) && (!v.frustumCulled || N.intersectsObject(v))) {
          const de = Y.update(v), ve = v.material;
          if (z && (v.boundingSphere !== void 0 ? (v.boundingSphere === null && v.computeBoundingSphere(), Re.copy(v.boundingSphere.center)) : (de.boundingSphere === null && de.computeBoundingSphere(), Re.copy(de.boundingSphere.center)), Re.applyMatrix4(v.matrixWorld).applyMatrix4(pe)), Array.isArray(ve)) {
            const xe = de.groups;
            for (let Ce = 0, De = xe.length; Ce < De; Ce++) {
              const Me = xe[Ce], Ve = ve[Me.materialIndex];
              Ve && Ve.visible && p.push(v, de, Ve, O, Re.z, Me);
            }
          } else ve.visible && p.push(v, de, ve, O, Re.z, null);
        }
      }
      const re = v.children;
      for (let de = 0, ve = re.length; de < ve; de++)
        Lr(re[de], D, O, z);
    }
    function Ea(v, D, O, z) {
      const L = v.opaque, re = v.transmissive, de = v.transparent;
      h.setupLightsView(O), $ === !0 && ne.setGlobalState(S.clippingPlanes, O), z && Ee.viewport(w.copy(z)), L.length > 0 && Wi(L, D, O), re.length > 0 && Wi(re, D, O), de.length > 0 && Wi(de, D, O), Ee.buffers.depth.setTest(!0), Ee.buffers.depth.setMask(!0), Ee.buffers.color.setMask(!0), Ee.setPolygonOffset(!1);
    }
    function ba(v, D, O, z) {
      if ((O.isScene === !0 ? O.overrideMaterial : null) !== null)
        return;
      h.state.transmissionRenderTarget[z.id] === void 0 && (h.state.transmissionRenderTarget[z.id] = new Hn(1, 1, {
        generateMipmaps: !0,
        type: Ne.has("EXT_color_buffer_half_float") || Ne.has("EXT_color_buffer_float") ? ki : sn,
        minFilter: Fn,
        samples: 4,
        stencilBuffer: s,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: He.workingColorSpace
      }));
      const re = h.state.transmissionRenderTarget[z.id], de = z.viewport || w;
      re.setSize(de.z, de.w);
      const ve = S.getRenderTarget();
      S.setRenderTarget(re), S.getClearColor(q), J = S.getClearAlpha(), J < 1 && S.setClearColor(16777215, 0.5), S.clear(), Fe && Ae.render(O);
      const xe = S.toneMapping;
      S.toneMapping = gn;
      const Ce = z.viewport;
      if (z.viewport !== void 0 && (z.viewport = void 0), h.setupLightsView(z), $ === !0 && ne.setGlobalState(S.clippingPlanes, z), Wi(v, O, z), E.updateMultisampleRenderTarget(re), E.updateRenderTargetMipmap(re), Ne.has("WEBGL_multisampled_render_to_texture") === !1) {
        let De = !1;
        for (let Me = 0, Ve = D.length; Me < Ve; Me++) {
          const Ze = D[Me], et = Ze.object, xt = Ze.geometry, $e = Ze.material, Se = Ze.group;
          if ($e.side === en && et.layers.test(z.layers)) {
            const qt = $e.side;
            $e.side = Et, $e.needsUpdate = !0, Ta(et, O, z, xt, $e, Se), $e.side = qt, $e.needsUpdate = !0, De = !0;
          }
        }
        De === !0 && (E.updateMultisampleRenderTarget(re), E.updateRenderTargetMipmap(re));
      }
      S.setRenderTarget(ve), S.setClearColor(q, J), Ce !== void 0 && (z.viewport = Ce), S.toneMapping = xe;
    }
    function Wi(v, D, O) {
      const z = D.isScene === !0 ? D.overrideMaterial : null;
      for (let L = 0, re = v.length; L < re; L++) {
        const de = v[L], ve = de.object, xe = de.geometry, Ce = z === null ? de.material : z, De = de.group;
        ve.layers.test(O.layers) && Ta(ve, D, O, xe, Ce, De);
      }
    }
    function Ta(v, D, O, z, L, re) {
      v.onBeforeRender(S, D, O, z, L, re), v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse, v.matrixWorld), v.normalMatrix.getNormalMatrix(v.modelViewMatrix), L.onBeforeRender(S, D, O, z, v, re), L.transparent === !0 && L.side === en && L.forceSinglePass === !1 ? (L.side = Et, L.needsUpdate = !0, S.renderBufferDirect(O, D, z, L, v, re), L.side = vn, L.needsUpdate = !0, S.renderBufferDirect(O, D, z, L, v, re), L.side = en) : S.renderBufferDirect(O, D, z, L, v, re), v.onAfterRender(S, D, O, z, L, re);
    }
    function Xi(v, D, O) {
      D.isScene !== !0 && (D = Xe);
      const z = be.get(v), L = h.state.lights, re = h.state.shadowsArray, de = L.state.version, ve = ye.getParameters(v, L.state, re, D, O), xe = ye.getProgramCacheKey(ve);
      let Ce = z.programs;
      z.environment = v.isMeshStandardMaterial ? D.environment : null, z.fog = D.fog, z.envMap = (v.isMeshStandardMaterial ? F : _).get(v.envMap || z.environment), z.envMapRotation = z.environment !== null && v.envMap === null ? D.environmentRotation : v.envMapRotation, Ce === void 0 && (v.addEventListener("dispose", Pe), Ce = /* @__PURE__ */ new Map(), z.programs = Ce);
      let De = Ce.get(xe);
      if (De !== void 0) {
        if (z.currentProgram === De && z.lightsStateVersion === de)
          return wa(v, ve), De;
      } else
        ve.uniforms = ye.getUniforms(v), v.onBeforeCompile(ve, S), De = ye.acquireProgram(ve, xe), Ce.set(xe, De), z.uniforms = ve.uniforms;
      const Me = z.uniforms;
      return (!v.isShaderMaterial && !v.isRawShaderMaterial || v.clipping === !0) && (Me.clippingPlanes = ne.uniform), wa(v, ve), z.needsLights = Hl(v), z.lightsStateVersion = de, z.needsLights && (Me.ambientLightColor.value = L.state.ambient, Me.lightProbe.value = L.state.probe, Me.directionalLights.value = L.state.directional, Me.directionalLightShadows.value = L.state.directionalShadow, Me.spotLights.value = L.state.spot, Me.spotLightShadows.value = L.state.spotShadow, Me.rectAreaLights.value = L.state.rectArea, Me.ltc_1.value = L.state.rectAreaLTC1, Me.ltc_2.value = L.state.rectAreaLTC2, Me.pointLights.value = L.state.point, Me.pointLightShadows.value = L.state.pointShadow, Me.hemisphereLights.value = L.state.hemi, Me.directionalShadowMap.value = L.state.directionalShadowMap, Me.directionalShadowMatrix.value = L.state.directionalShadowMatrix, Me.spotShadowMap.value = L.state.spotShadowMap, Me.spotLightMatrix.value = L.state.spotLightMatrix, Me.spotLightMap.value = L.state.spotLightMap, Me.pointShadowMap.value = L.state.pointShadowMap, Me.pointShadowMatrix.value = L.state.pointShadowMatrix), z.currentProgram = De, z.uniformsList = null, De;
    }
    function Aa(v) {
      if (v.uniformsList === null) {
        const D = v.currentProgram.getUniforms();
        v.uniformsList = Mr.seqWithValue(D.seq, v.uniforms);
      }
      return v.uniformsList;
    }
    function wa(v, D) {
      const O = be.get(v);
      O.outputColorSpace = D.outputColorSpace, O.batching = D.batching, O.batchingColor = D.batchingColor, O.instancing = D.instancing, O.instancingColor = D.instancingColor, O.instancingMorph = D.instancingMorph, O.skinning = D.skinning, O.morphTargets = D.morphTargets, O.morphNormals = D.morphNormals, O.morphColors = D.morphColors, O.morphTargetsCount = D.morphTargetsCount, O.numClippingPlanes = D.numClippingPlanes, O.numIntersection = D.numClipIntersection, O.vertexAlphas = D.vertexAlphas, O.vertexTangents = D.vertexTangents, O.toneMapping = D.toneMapping;
    }
    function zl(v, D, O, z, L) {
      D.isScene !== !0 && (D = Xe), E.resetTextureUnits();
      const re = D.fog, de = z.isMeshStandardMaterial ? D.environment : null, ve = I === null ? S.outputColorSpace : I.isXRRenderTarget === !0 ? I.texture.colorSpace : Mi, xe = (z.isMeshStandardMaterial ? F : _).get(z.envMap || de), Ce = z.vertexColors === !0 && !!O.attributes.color && O.attributes.color.itemSize === 4, De = !!O.attributes.tangent && (!!z.normalMap || z.anisotropy > 0), Me = !!O.morphAttributes.position, Ve = !!O.morphAttributes.normal, Ze = !!O.morphAttributes.color;
      let et = gn;
      z.toneMapped && (I === null || I.isXRRenderTarget === !0) && (et = S.toneMapping);
      const xt = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color, $e = xt !== void 0 ? xt.length : 0, Se = be.get(z), qt = h.state.lights;
      if ($ === !0 && (ie === !0 || v !== x)) {
        const Ct = v === x && z.id === y;
        ne.setState(z, v, Ct);
      }
      let We = !1;
      z.version === Se.__version ? (Se.needsLights && Se.lightsStateVersion !== qt.state.version || Se.outputColorSpace !== ve || L.isBatchedMesh && Se.batching === !1 || !L.isBatchedMesh && Se.batching === !0 || L.isBatchedMesh && Se.batchingColor === !0 && L.colorTexture === null || L.isBatchedMesh && Se.batchingColor === !1 && L.colorTexture !== null || L.isInstancedMesh && Se.instancing === !1 || !L.isInstancedMesh && Se.instancing === !0 || L.isSkinnedMesh && Se.skinning === !1 || !L.isSkinnedMesh && Se.skinning === !0 || L.isInstancedMesh && Se.instancingColor === !0 && L.instanceColor === null || L.isInstancedMesh && Se.instancingColor === !1 && L.instanceColor !== null || L.isInstancedMesh && Se.instancingMorph === !0 && L.morphTexture === null || L.isInstancedMesh && Se.instancingMorph === !1 && L.morphTexture !== null || Se.envMap !== xe || z.fog === !0 && Se.fog !== re || Se.numClippingPlanes !== void 0 && (Se.numClippingPlanes !== ne.numPlanes || Se.numIntersection !== ne.numIntersection) || Se.vertexAlphas !== Ce || Se.vertexTangents !== De || Se.morphTargets !== Me || Se.morphNormals !== Ve || Se.morphColors !== Ze || Se.toneMapping !== et || Se.morphTargetsCount !== $e) && (We = !0) : (We = !0, Se.__version = z.version);
      let Ut = Se.currentProgram;
      We === !0 && (Ut = Xi(z, D, L));
      let Wn = !1, Tt = !1, Ei = !1;
      const tt = Ut.getUniforms(), kt = Se.uniforms;
      if (Ee.useProgram(Ut.program) && (Wn = !0, Tt = !0, Ei = !0), z.id !== y && (y = z.id, Tt = !0), Wn || x !== v) {
        Ee.buffers.depth.getReversed() ? (te.copy(v.projectionMatrix), ch(te), hh(te), tt.setValue(U, "projectionMatrix", te)) : tt.setValue(U, "projectionMatrix", v.projectionMatrix), tt.setValue(U, "viewMatrix", v.matrixWorldInverse);
        const an = tt.map.cameraPosition;
        an !== void 0 && an.setValue(U, Te.setFromMatrixPosition(v.matrixWorld)), Oe.logarithmicDepthBuffer && tt.setValue(
          U,
          "logDepthBufFC",
          2 / (Math.log(v.far + 1) / Math.LN2)
        ), (z.isMeshPhongMaterial || z.isMeshToonMaterial || z.isMeshLambertMaterial || z.isMeshBasicMaterial || z.isMeshStandardMaterial || z.isShaderMaterial) && tt.setValue(U, "isOrthographic", v.isOrthographicCamera === !0), x !== v && (x = v, Tt = !0, Ei = !0);
      }
      if (L.isSkinnedMesh) {
        tt.setOptional(U, L, "bindMatrix"), tt.setOptional(U, L, "bindMatrixInverse");
        const Ct = L.skeleton;
        Ct && (Ct.boneTexture === null && Ct.computeBoneTexture(), tt.setValue(U, "boneTexture", Ct.boneTexture, E));
      }
      L.isBatchedMesh && (tt.setOptional(U, L, "batchingTexture"), tt.setValue(U, "batchingTexture", L._matricesTexture, E), tt.setOptional(U, L, "batchingIdTexture"), tt.setValue(U, "batchingIdTexture", L._indirectTexture, E), tt.setOptional(U, L, "batchingColorTexture"), L._colorsTexture !== null && tt.setValue(U, "batchingColorTexture", L._colorsTexture, E));
      const bi = O.morphAttributes;
      if ((bi.position !== void 0 || bi.normal !== void 0 || bi.color !== void 0) && we.update(L, O, Ut), (Tt || Se.receiveShadow !== L.receiveShadow) && (Se.receiveShadow = L.receiveShadow, tt.setValue(U, "receiveShadow", L.receiveShadow)), z.isMeshGouraudMaterial && z.envMap !== null && (kt.envMap.value = xe, kt.flipEnvMap.value = xe.isCubeTexture && xe.isRenderTargetTexture === !1 ? -1 : 1), z.isMeshStandardMaterial && z.envMap === null && D.environment !== null && (kt.envMapIntensity.value = D.environmentIntensity), Tt && (tt.setValue(U, "toneMappingExposure", S.toneMappingExposure), Se.needsLights && kl(kt, Ei), re && z.fog === !0 && ce.refreshFogUniforms(kt, re), ce.refreshMaterialUniforms(kt, z, V, Z, h.state.transmissionRenderTarget[v.id]), Mr.upload(U, Aa(Se), kt, E)), z.isShaderMaterial && z.uniformsNeedUpdate === !0 && (Mr.upload(U, Aa(Se), kt, E), z.uniformsNeedUpdate = !1), z.isSpriteMaterial && tt.setValue(U, "center", L.center), tt.setValue(U, "modelViewMatrix", L.modelViewMatrix), tt.setValue(U, "normalMatrix", L.normalMatrix), tt.setValue(U, "modelMatrix", L.matrixWorld), z.isShaderMaterial || z.isRawShaderMaterial) {
        const Ct = z.uniformsGroups;
        for (let an = 0, on = Ct.length; an < on; an++) {
          const Ca = Ct[an];
          P.update(Ca, Ut), P.bind(Ca, Ut);
        }
      }
      return Ut;
    }
    function kl(v, D) {
      v.ambientLightColor.needsUpdate = D, v.lightProbe.needsUpdate = D, v.directionalLights.needsUpdate = D, v.directionalLightShadows.needsUpdate = D, v.pointLights.needsUpdate = D, v.pointLightShadows.needsUpdate = D, v.spotLights.needsUpdate = D, v.spotLightShadows.needsUpdate = D, v.rectAreaLights.needsUpdate = D, v.hemisphereLights.needsUpdate = D;
    }
    function Hl(v) {
      return v.isMeshLambertMaterial || v.isMeshToonMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isShadowMaterial || v.isShaderMaterial && v.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return R;
    }, this.getActiveMipmapLevel = function() {
      return C;
    }, this.getRenderTarget = function() {
      return I;
    }, this.setRenderTargetTextures = function(v, D, O) {
      be.get(v.texture).__webglTexture = D, be.get(v.depthTexture).__webglTexture = O;
      const z = be.get(v);
      z.__hasExternalTextures = !0, z.__autoAllocateDepthBuffer = O === void 0, z.__autoAllocateDepthBuffer || Ne.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), z.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(v, D) {
      const O = be.get(v);
      O.__webglFramebuffer = D, O.__useDefaultFramebuffer = D === void 0;
    }, this.setRenderTarget = function(v, D = 0, O = 0) {
      I = v, R = D, C = O;
      let z = !0, L = null, re = !1, de = !1;
      if (v) {
        const xe = be.get(v);
        if (xe.__useDefaultFramebuffer !== void 0)
          Ee.bindFramebuffer(U.FRAMEBUFFER, null), z = !1;
        else if (xe.__webglFramebuffer === void 0)
          E.setupRenderTarget(v);
        else if (xe.__hasExternalTextures)
          E.rebindTextures(v, be.get(v.texture).__webglTexture, be.get(v.depthTexture).__webglTexture);
        else if (v.depthBuffer) {
          const Me = v.depthTexture;
          if (xe.__boundDepthTexture !== Me) {
            if (Me !== null && be.has(Me) && (v.width !== Me.image.width || v.height !== Me.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            E.setupDepthRenderbuffer(v);
          }
        }
        const Ce = v.texture;
        (Ce.isData3DTexture || Ce.isDataArrayTexture || Ce.isCompressedArrayTexture) && (de = !0);
        const De = be.get(v).__webglFramebuffer;
        v.isWebGLCubeRenderTarget ? (Array.isArray(De[D]) ? L = De[D][O] : L = De[D], re = !0) : v.samples > 0 && E.useMultisampledRTT(v) === !1 ? L = be.get(v).__webglMultisampledFramebuffer : Array.isArray(De) ? L = De[O] : L = De, w.copy(v.viewport), X.copy(v.scissor), B = v.scissorTest;
      } else
        w.copy(fe).multiplyScalar(V).floor(), X.copy(A).multiplyScalar(V).floor(), B = Q;
      if (Ee.bindFramebuffer(U.FRAMEBUFFER, L) && z && Ee.drawBuffers(v, L), Ee.viewport(w), Ee.scissor(X), Ee.setScissorTest(B), re) {
        const xe = be.get(v.texture);
        U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_CUBE_MAP_POSITIVE_X + D, xe.__webglTexture, O);
      } else if (de) {
        const xe = be.get(v.texture), Ce = D || 0;
        U.framebufferTextureLayer(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, xe.__webglTexture, O || 0, Ce);
      }
      y = -1;
    }, this.readRenderTargetPixels = function(v, D, O, z, L, re, de) {
      if (!(v && v.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let ve = be.get(v).__webglFramebuffer;
      if (v.isWebGLCubeRenderTarget && de !== void 0 && (ve = ve[de]), ve) {
        Ee.bindFramebuffer(U.FRAMEBUFFER, ve);
        try {
          const xe = v.texture, Ce = xe.format, De = xe.type;
          if (!Oe.textureFormatReadable(Ce)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Oe.textureTypeReadable(De)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          D >= 0 && D <= v.width - z && O >= 0 && O <= v.height - L && U.readPixels(D, O, z, L, Ue.convert(Ce), Ue.convert(De), re);
        } finally {
          const xe = I !== null ? be.get(I).__webglFramebuffer : null;
          Ee.bindFramebuffer(U.FRAMEBUFFER, xe);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(v, D, O, z, L, re, de) {
      if (!(v && v.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let ve = be.get(v).__webglFramebuffer;
      if (v.isWebGLCubeRenderTarget && de !== void 0 && (ve = ve[de]), ve) {
        const xe = v.texture, Ce = xe.format, De = xe.type;
        if (!Oe.textureFormatReadable(Ce))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Oe.textureTypeReadable(De))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (D >= 0 && D <= v.width - z && O >= 0 && O <= v.height - L) {
          Ee.bindFramebuffer(U.FRAMEBUFFER, ve);
          const Me = U.createBuffer();
          U.bindBuffer(U.PIXEL_PACK_BUFFER, Me), U.bufferData(U.PIXEL_PACK_BUFFER, re.byteLength, U.STREAM_READ), U.readPixels(D, O, z, L, Ue.convert(Ce), Ue.convert(De), 0);
          const Ve = I !== null ? be.get(I).__webglFramebuffer : null;
          Ee.bindFramebuffer(U.FRAMEBUFFER, Ve);
          const Ze = U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return U.flush(), await lh(U, Ze, 4), U.bindBuffer(U.PIXEL_PACK_BUFFER, Me), U.getBufferSubData(U.PIXEL_PACK_BUFFER, 0, re), U.deleteBuffer(Me), U.deleteSync(Ze), re;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(v, D = null, O = 0) {
      v.isTexture !== !0 && (Di("WebGLRenderer: copyFramebufferToTexture function signature has changed."), D = arguments[0] || null, v = arguments[1]);
      const z = Math.pow(2, -O), L = Math.floor(v.image.width * z), re = Math.floor(v.image.height * z), de = D !== null ? D.x : 0, ve = D !== null ? D.y : 0;
      E.setTexture2D(v, 0), U.copyTexSubImage2D(U.TEXTURE_2D, O, 0, 0, de, ve, L, re), Ee.unbindTexture();
    }, this.copyTextureToTexture = function(v, D, O = null, z = null, L = 0) {
      v.isTexture !== !0 && (Di("WebGLRenderer: copyTextureToTexture function signature has changed."), z = arguments[0] || null, v = arguments[1], D = arguments[2], L = arguments[3] || 0, O = null);
      let re, de, ve, xe, Ce, De, Me, Ve, Ze;
      const et = v.isCompressedTexture ? v.mipmaps[L] : v.image;
      O !== null ? (re = O.max.x - O.min.x, de = O.max.y - O.min.y, ve = O.isBox3 ? O.max.z - O.min.z : 1, xe = O.min.x, Ce = O.min.y, De = O.isBox3 ? O.min.z : 0) : (re = et.width, de = et.height, ve = et.depth || 1, xe = 0, Ce = 0, De = 0), z !== null ? (Me = z.x, Ve = z.y, Ze = z.z) : (Me = 0, Ve = 0, Ze = 0);
      const xt = Ue.convert(D.format), $e = Ue.convert(D.type);
      let Se;
      D.isData3DTexture ? (E.setTexture3D(D, 0), Se = U.TEXTURE_3D) : D.isDataArrayTexture || D.isCompressedArrayTexture ? (E.setTexture2DArray(D, 0), Se = U.TEXTURE_2D_ARRAY) : (E.setTexture2D(D, 0), Se = U.TEXTURE_2D), U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL, D.flipY), U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha), U.pixelStorei(U.UNPACK_ALIGNMENT, D.unpackAlignment);
      const qt = U.getParameter(U.UNPACK_ROW_LENGTH), We = U.getParameter(U.UNPACK_IMAGE_HEIGHT), Ut = U.getParameter(U.UNPACK_SKIP_PIXELS), Wn = U.getParameter(U.UNPACK_SKIP_ROWS), Tt = U.getParameter(U.UNPACK_SKIP_IMAGES);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, et.width), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, et.height), U.pixelStorei(U.UNPACK_SKIP_PIXELS, xe), U.pixelStorei(U.UNPACK_SKIP_ROWS, Ce), U.pixelStorei(U.UNPACK_SKIP_IMAGES, De);
      const Ei = v.isDataArrayTexture || v.isData3DTexture, tt = D.isDataArrayTexture || D.isData3DTexture;
      if (v.isRenderTargetTexture || v.isDepthTexture) {
        const kt = be.get(v), bi = be.get(D), Ct = be.get(kt.__renderTarget), an = be.get(bi.__renderTarget);
        Ee.bindFramebuffer(U.READ_FRAMEBUFFER, Ct.__webglFramebuffer), Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER, an.__webglFramebuffer);
        for (let on = 0; on < ve; on++)
          Ei && U.framebufferTextureLayer(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, be.get(v).__webglTexture, L, De + on), v.isDepthTexture ? (tt && U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, be.get(D).__webglTexture, L, Ze + on), U.blitFramebuffer(xe, Ce, re, de, Me, Ve, re, de, U.DEPTH_BUFFER_BIT, U.NEAREST)) : tt ? U.copyTexSubImage3D(Se, L, Me, Ve, Ze + on, xe, Ce, re, de) : U.copyTexSubImage2D(Se, L, Me, Ve, Ze + on, xe, Ce, re, de);
        Ee.bindFramebuffer(U.READ_FRAMEBUFFER, null), Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER, null);
      } else
        tt ? v.isDataTexture || v.isData3DTexture ? U.texSubImage3D(Se, L, Me, Ve, Ze, re, de, ve, xt, $e, et.data) : D.isCompressedArrayTexture ? U.compressedTexSubImage3D(Se, L, Me, Ve, Ze, re, de, ve, xt, et.data) : U.texSubImage3D(Se, L, Me, Ve, Ze, re, de, ve, xt, $e, et) : v.isDataTexture ? U.texSubImage2D(U.TEXTURE_2D, L, Me, Ve, re, de, xt, $e, et.data) : v.isCompressedTexture ? U.compressedTexSubImage2D(U.TEXTURE_2D, L, Me, Ve, et.width, et.height, xt, et.data) : U.texSubImage2D(U.TEXTURE_2D, L, Me, Ve, re, de, xt, $e, et);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, qt), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, We), U.pixelStorei(U.UNPACK_SKIP_PIXELS, Ut), U.pixelStorei(U.UNPACK_SKIP_ROWS, Wn), U.pixelStorei(U.UNPACK_SKIP_IMAGES, Tt), L === 0 && D.generateMipmaps && U.generateMipmap(Se), Ee.unbindTexture();
    }, this.copyTextureToTexture3D = function(v, D, O = null, z = null, L = 0) {
      return v.isTexture !== !0 && (Di("WebGLRenderer: copyTextureToTexture3D function signature has changed."), O = arguments[0] || null, z = arguments[1] || null, v = arguments[2], D = arguments[3], L = arguments[4] || 0), Di('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(v, D, O, z, L);
    }, this.initRenderTarget = function(v) {
      be.get(v).__webglFramebuffer === void 0 && E.setupRenderTarget(v);
    }, this.initTexture = function(v) {
      v.isCubeTexture ? E.setTextureCube(v, 0) : v.isData3DTexture ? E.setTexture3D(v, 0) : v.isDataArrayTexture || v.isCompressedArrayTexture ? E.setTexture2DArray(v, 0) : E.setTexture2D(v, 0), Ee.unbindTexture();
    }, this.resetState = function() {
      R = 0, C = 0, I = null, Ee.reset(), Ke.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return nn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorspace = He._getDrawingBufferColorSpace(e), t.unpackColorSpace = He._getUnpackColorSpace();
  }
}
class ym extends _t {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Wt(), this.environmentIntensity = 1, this.environmentRotation = new Wt(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
class Ht extends $i {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(e) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new Be(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Be(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = hl, this.normalScale = new Ge(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wt(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class Rl extends _t {
  constructor(e, t = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Be(e), this.intensity = t;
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
const hs = /* @__PURE__ */ new it(), ko = /* @__PURE__ */ new H(), Ho = /* @__PURE__ */ new H();
class Sm {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Ge(512, 512), this.map = null, this.mapPass = null, this.matrix = new it(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new xa(), this._frameExtents = new Ge(1, 1), this._viewportCount = 1, this._viewports = [
      new st(0, 0, 1, 1)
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
    ko.setFromMatrixPosition(e.matrixWorld), t.position.copy(ko), Ho.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Ho), t.updateMatrixWorld(), hs.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(hs), n.set(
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
    ), n.multiply(hs);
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
class Em extends Sm {
  constructor() {
    super(new El(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class ds extends Rl {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(_t.DEFAULT_UP), this.updateMatrix(), this.target = new _t(), this.shadow = new Em();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
}
class bm extends Rl {
  constructor(e, t) {
    super(e, t), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
const Vo = /* @__PURE__ */ new it();
class Tm {
  constructor(e, t, n = 0, r = 1 / 0) {
    this.ray = new ml(e, t), this.near = n, this.far = r, this.camera = null, this.layers = new va(), this.params = {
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
    return Vo.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Vo), this;
  }
  intersectObject(e, t = !0, n = []) {
    return ta(e, this, n, t), n.sort(Go), n;
  }
  intersectObjects(e, t = !0, n = []) {
    for (let r = 0, s = e.length; r < s; r++)
      ta(e[r], this, n, t);
    return n.sort(Go), n;
  }
}
function Go(i, e) {
  return i.distance - e.distance;
}
function ta(i, e, t, n) {
  let r = !0;
  if (i.layers.test(e.layers) && i.raycast(e, t) === !1 && (r = !1), r === !0 && n === !0) {
    const s = i.children;
    for (let a = 0, o = s.length; a < o; a++)
      ta(s[a], e, t, !0);
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: ha
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = ha);
class Am {
  constructor() {
    this.interactiveObjects = [], this.diskLeds = [], this.portLeds = [], this.controllerMeshes = [], this.group = new li();
  }
  build(e, t = 1) {
    this.interactiveObjects = [], this.diskLeds = [], this.portLeds = [], this.controllerMeshes = [];
    const n = new Be(2569545).multiplyScalar(t), r = new Ht({
      color: n,
      metalness: 0.65,
      roughness: 0.35
    }), s = new Ht({
      color: new Be(4937059).multiplyScalar(t),
      metalness: 0.8,
      roughness: 0.25
    }), a = new mt(0.14, 7.2, 0.14);
    [
      [-2.1, 0, -1.3],
      [2.1, 0, -1.3],
      [-2.1, 0, 1.3],
      [2.1, 0, 1.3]
    ].forEach((G) => {
      const Z = new nt(a, s);
      Z.position.set(G[0], G[1], G[2]), this.group.add(Z);
    });
    const l = new mt(4.4, 0.16, 2.75), c = new nt(l, r);
    c.position.set(0, 3.6, 0);
    const d = new nt(l, r);
    d.position.set(0, -3.6, 0), this.group.add(c), this.group.add(d);
    const u = e.shelves.length > 0 ? e.shelves : [
      { id: 0, name: "Shelf 0", model: "DS460C", height_u: 4, form_factor: '3.5"', disk_count: 24, disks: [], is_internal: !0 },
      { id: 1, name: "Shelf 1", model: "DS460C (Expansion)", height_u: 4, form_factor: '3.5"', disk_count: 24, disks: [], is_internal: !1 }
    ];
    let f = 2;
    u.forEach((G) => {
      const Z = G.form_factor === '3.5"', V = Z ? 1.6 : 1.1, se = new mt(3.9, V, 2.3), ae = new Ht({
        color: new Be(1581620).multiplyScalar(t),
        metalness: 0.6,
        roughness: 0.4
      }), fe = new nt(se, ae);
      fe.position.set(0, f, 0), fe.userData = { type: "shelf", shelf_id: G.id }, this.group.add(fe), this.interactiveObjects.push(fe);
      const A = new mt(4, V + 0.05, 0.08), Q = new Ht({
        color: 3359061,
        metalness: 0.7,
        roughness: 0.3
      }), N = new nt(A, Q);
      N.position.set(0, f, 1.18), this.group.add(N);
      const $ = new mt(0.25, Z ? 0.45 : 0.32, 0.06), ie = new Ht({
        color: 1976635,
        metalness: 0.5,
        roughness: 0.5
      }), te = new mt(0.04, 0.04, 0.02);
      for (let pe = 0; pe < 2; pe++)
        for (let Te = 0; Te < 12; Te++) {
          const Re = pe * 12 + Te, Xe = -1.65 + Te * 0.3, Fe = f + (Z ? 0.35 : 0.22) - pe * (Z ? 0.52 : 0.36), Je = G.disks[Re], U = Je?.state === "broken", vt = Je?.state === "spare", Ne = new nt($, ie);
          Ne.position.set(Xe, Fe, 1.22), Ne.userData = { type: "disk", shelf_id: G.id, bay: Re, disk: Je }, this.group.add(Ne), this.interactiveObjects.push(Ne);
          const Oe = new Ii({
            color: U ? 15680580 : vt ? 16096779 : 1096065
          }), Ee = new nt(te, Oe);
          Ee.position.set(Xe - 0.08, Fe + (Z ? 0.16 : 0.1), 1.25), this.group.add(Ee), this.diskLeds.push(Ee);
        }
      f -= V + 0.3;
    });
    const m = 1.2, g = f - 0.2, M = new mt(3.9, m, 2.3), p = new Ht({
      color: 1581620,
      metalness: 0.7,
      roughness: 0.3
    }), h = new nt(M, p);
    h.position.set(0, g, 0), this.group.add(h);
    const T = e.nodes[0] || { name: "Node-A", state: "healthy" }, b = e.nodes[1] || { name: "Node-B", state: "healthy" }, S = new mt(1.85, 0.95, 0.08), k = new Ht({
      color: 1976635,
      metalness: 0.6,
      emissive: T.state === "healthy" ? 165063 : 15680580,
      emissiveIntensity: 0.25
    }), R = new Ht({
      color: 1976635,
      metalness: 0.6,
      emissive: b.state === "healthy" ? 165063 : 15680580,
      emissiveIntensity: 0.25
    }), C = new nt(S, k);
    C.position.set(-0.95, g, 1.2), C.userData = { type: "node", node: T, index: 0 }, this.group.add(C), this.interactiveObjects.push(C), this.controllerMeshes.push(C);
    const I = new nt(S, R);
    I.position.set(0.95, g, 1.2), I.userData = { type: "node", node: b, index: 1 }, this.group.add(I), this.interactiveObjects.push(I), this.controllerMeshes.push(I);
    const y = new mt(3.9, m, 0.08), x = new Ht({
      color: 988970,
      metalness: 0.8,
      roughness: 0.3
    }), w = new nt(y, x);
    w.position.set(0, g, -1.18), this.group.add(w);
    const X = new mt(0.18, 0.12, 0.06), B = new Ht({ color: 165063, metalness: 0.9 }), q = new mt(0.03, 0.03, 0.02);
    (e.ports.length > 0 ? e.ports : [
      { name: "e0a", type: "ethernet", state: "up" },
      { name: "e0b", type: "ethernet", state: "up" },
      { name: "e0c", type: "ethernet", state: "up" },
      { name: "e0d", type: "ethernet", state: "up" },
      { name: "0a", type: "fc", state: "up" },
      { name: "0b", type: "fc", state: "up" }
    ]).forEach((G, Z) => {
      const V = -1.6 + Z % 4 * 0.35, se = g + 0.2 - Math.floor(Z / 4) * 0.35, ae = new nt(X, B);
      ae.position.set(V, se, -1.22), ae.userData = { type: "port", port: G, node: T }, this.group.add(ae), this.interactiveObjects.push(ae);
      const fe = new nt(q, new Ii({ color: G.state === "up" ? 2278750 : 15680580 }));
      fe.position.set(V, se + 0.08, -1.24), this.group.add(fe), this.portLeds.push(fe);
      const A = 0.4 + Z % 4 * 0.35, Q = g + 0.2 - Math.floor(Z / 4) * 0.35, N = new nt(X, B);
      N.position.set(A, Q, -1.22), N.userData = { type: "port", port: G, node: b }, this.group.add(N), this.interactiveObjects.push(N);
      const $ = new nt(q, new Ii({ color: G.state === "up" ? 2278750 : 15680580 }));
      $.position.set(A, Q + 0.08, -1.24), this.group.add($), this.portLeds.push($);
    });
  }
  update(e, t = 1) {
    this.diskLeds.forEach((n, r) => {
      if (r % 2 === 0) {
        const s = Math.sin(e * 5 * t + r) * 0.5 + 0.5;
        n.material.opacity = 0.3 + s * 0.7;
      }
    }), this.portLeds.forEach((n, r) => {
      const s = Math.sin(e * 12 * t + r) > 0 ? 1 : 0.3;
      n.material.opacity = s;
    }), this.controllerMeshes.forEach((n, r) => {
      const s = Math.sin(e * 2 * t + r) * 0.1 + 0.25;
      n.material.emissiveIntensity = s;
    });
  }
}
class wm {
  constructor(e, t) {
    this.animFrameId = null, this.isInteracting = !1, this.targetRotationY = 0.35, this.targetRotationX = 0.12, this.raycaster = new Tm(), this.pointer = new Ge(), this.animate = (n) => {
      this.animFrameId = requestAnimationFrame(this.animate);
      const r = n * 1e-3, s = this.config.animation_speed || 1;
      this.rackModel && (this.rackModel.group.rotation.y += (this.targetRotationY - this.rackModel.group.rotation.y) * 0.08, this.rackModel.group.rotation.x += (this.targetRotationX - this.rackModel.group.rotation.x) * 0.08, this.rackModel.update(r, s)), this.renderer.render(this.scene, this.camera);
    }, this.container = e, this.onObjectClickCallback = t;
  }
  init(e, t) {
    this.config = e, this.discovery = t;
    const n = this.container.clientWidth || 500, r = this.container.clientHeight || 420;
    this.scene = new ym(), this.scene.background = new Be(659229), this.camera = new Dt(45, n / r, 0.1, 100), this.applyCameraPreset(e.camera_preset || "isometric"), this.renderer = new Mm({ antialias: !0, alpha: !0, powerPreference: "high-performance" }), this.renderer.setSize(n, r), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.container.innerHTML = "", this.renderer.domElement.className = "viewport-canvas", this.container.appendChild(this.renderer.domElement);
    const s = new bm(16777215, 0.95);
    this.scene.add(s);
    const a = new ds(9684477, 1.8);
    a.position.set(5, 8, 6), this.scene.add(a);
    const o = new ds(3718648, 1.2);
    o.position.set(-5, 4, -6), this.scene.add(o);
    const l = new ds(4674921, 0.8);
    l.position.set(0, -5, 0), this.scene.add(l);
    const c = new li();
    this.rackModel = new Am(), this.rackModel.build(t, e.rack_brightness || 1.3), c.add(this.rackModel.group), this.scene.add(c), this.setupInteractivity(), this.animate(0);
  }
  setCameraPreset(e) {
    this.applyCameraPreset(e);
  }
  applyCameraPreset(e) {
    switch (e) {
      case "front":
        this.camera.position.set(0, 0, 9.2), this.targetRotationY = 0, this.targetRotationX = 0;
        break;
      case "rear":
        this.camera.position.set(0, 0, -9.2), this.targetRotationY = Math.PI, this.targetRotationX = 0;
        break;
      case "top":
        this.camera.position.set(0, 9.5, 3.5), this.targetRotationY = 0, this.targetRotationX = 0.9;
        break;
      case "isometric":
      default:
        this.camera.position.set(0, 0.4, 9), this.targetRotationY = 0.35, this.targetRotationX = 0.12;
        break;
    }
    this.camera.lookAt(0, 0, 0);
  }
  setupInteractivity() {
    let e = 0, t = 0, n = 0, r = 0;
    const s = (l) => {
      this.isInteracting = !0, e = l.clientX, t = l.clientY, n = l.clientX, r = l.clientY;
    }, a = (l) => {
      if (!this.isInteracting) return;
      const c = (l.clientX - e) * 5e-3, d = (l.clientY - t) * 5e-3;
      this.targetRotationY += c, this.targetRotationX = Math.max(-0.6, Math.min(0.8, this.targetRotationX + d)), e = l.clientX, t = l.clientY;
    }, o = (l) => {
      this.isInteracting = !1, Math.hypot(l.clientX - n, l.clientY - r) < 6 && this.handleClick(l);
    };
    this.renderer.domElement.addEventListener("pointerdown", s), window.addEventListener("pointermove", a), window.addEventListener("pointerup", o);
  }
  handleClick(e) {
    if (!this.rackModel || !this.onObjectClickCallback) return;
    const t = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = (e.clientX - t.left) / t.width * 2 - 1, this.pointer.y = -((e.clientY - t.top) / t.height) * 2 + 1, this.raycaster.setFromCamera(this.pointer, this.camera);
    const n = this.raycaster.intersectObjects(this.rackModel.interactiveObjects, !0);
    if (n.length > 0) {
      const s = n[0].object.userData;
      s && s.type && this.onObjectClickCallback(s);
    }
  }
  updateData(e) {
    this.discovery = e, this.rackModel && (this.rackModel.group.clear(), this.rackModel.build(e, this.config.rack_brightness || 1.3));
  }
  resize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const e = this.container.clientWidth || 500, t = this.container.clientHeight || 420;
    this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), this.renderer.setSize(e, t);
  }
  destroy() {
    this.animFrameId && cancelAnimationFrame(this.animFrameId), this.renderer && this.renderer.dispose();
  }
}
const Pl = {
  name: "NetApp ONTAP Card",
  description: "Enterprise Storage Monitoring Card",
  healthy: "Healthy",
  warning: "Warning",
  critical: "Critical",
  unknown: "Unknown",
  nodes: "Nodes",
  controllers: "Controllers",
  aggregates: "Aggregates",
  volumes: "Volumes",
  disks: "Disks",
  ports: "Ports",
  svms: "Storage VMs",
  shares: "CIFS Shares",
  capacity: "Capacity",
  used: "Used",
  total: "Total",
  free: "Available",
  iops: "IOPS",
  latency: "Latency",
  throughput: "Throughput",
  read: "Read",
  write: "Write",
  online: "Online",
  offline: "Offline"
}, Dl = {
  switch_2d: "2D View",
  switch_3d: "3D Digital Twin",
  physical: "Physical Hardware",
  logical: "Logical Topology",
  no_cluster_found: "No NetApp ONTAP Cluster detected. Check integration or entity_prefix."
}, Ll = {
  cpu_load: "CPU Utilization",
  mem_load: "Memory Usage",
  temperature: "Temperature",
  efficiency: "Efficiency Ratio",
  active_alerts: "Active Alerts"
}, Ul = {
  general: "General Settings",
  title: "Title",
  mode: "Render Mode",
  cluster_name: "Cluster Filter",
  entity_prefix: "Entity Prefix",
  auto_discovery: "Dynamic Entity Auto-Discovery",
  layers: "Visible Layers",
  show_header: "Show Header",
  show_topology: "Show Topology Browser",
  show_performance: "Show Performance Gauges",
  show_capacity: "Show Capacity Bars",
  show_health: "Show Health & Component Glow",
  show_network: "Show Network Ports",
  show_alerts: "Show EMS Alerts Banner",
  rendering_3d: "3D Digital Twin Options",
  camera_preset: "Camera Angle Preset",
  animation_speed: "Animation Speed Multiplier",
  particle_density: "Particle Telemetry Density",
  particle_stream_type: "Particle Stream Protocol",
  enable_glow: "Enable Component Health Glow",
  enable_heat_overlay: "Enable Controller Heat Map",
  enable_particles: "Enable 3D Telemetry Streams",
  theme_mode: "Theme Style"
}, Cm = {
  common: Pl,
  views: Dl,
  metrics: Ll,
  editor: Ul
}, Rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  common: Pl,
  default: Cm,
  editor: Ul,
  metrics: Ll,
  views: Dl
}, Symbol.toStringTag, { value: "Module" })), Il = {
  name: "NetApp ONTAP Karte",
  description: "Enterprise Storage Monitoring Karte",
  healthy: "Fehlerfrei",
  warning: "Warnung",
  critical: "Kritisch",
  unknown: "Unbekannt",
  nodes: "Knoten",
  controllers: "Controller",
  aggregates: "Aggregate",
  volumes: "Volumes",
  disks: "Festplatten",
  ports: "Ports",
  svms: "Storage VMs",
  shares: "CIFS Freigaben",
  capacity: "Kapazität",
  used: "Belegt",
  total: "Gesamt",
  free: "Verfügbar",
  iops: "IOPS",
  latency: "Latenz",
  throughput: "Durchsatz",
  read: "Lesen",
  write: "Schreiben",
  online: "Online",
  offline: "Offline"
}, Nl = {
  switch_2d: "2D Rack Ansicht",
  switch_3d: "3D Digitaler Zwilling",
  physical: "Physische Ansicht",
  logical: "Logische Topologie",
  no_cluster_found: "Kein NetApp ONTAP Cluster gefunden. Bitte Integration prüfen."
}, Fl = {
  cpu_load: "CPU Auslastung",
  mem_load: "Speicherauslastung",
  temperature: "Temperatur",
  efficiency: "Effizienzrate",
  active_alerts: "Aktive Warnungen"
}, Ol = {
  general: "Allgemeine Einstellungen",
  title: "Titel",
  mode: "Render-Modus",
  cluster_name: "Cluster Filter",
  entity_prefix: "Entitäts-Präfix",
  auto_discovery: "Automatische Entitätserkennung",
  layers: "Sichtbare Ebenen",
  show_header: "Kopfzeile anzeigen",
  show_topology: "Topologie-Browser anzeigen",
  show_performance: "Performance-Metriken anzeigen",
  show_capacity: "Kapazitätsbalken anzeigen",
  show_health: "Status & Hardware-Leuchten anzeigen",
  show_network: "Netzwerk-Ports anzeigen",
  show_alerts: "EMS-Warnungsbanner anzeigen",
  rendering_3d: "3D Digital Twin Optionen",
  camera_preset: "Kamera-Voreinstellung",
  animation_speed: "Animations-Geschwindigkeit",
  particle_density: "Partikel-Telemetriedichte",
  particle_stream_type: "Partikel-Stream Protokolle",
  enable_glow: "Hardware-Statusleuchten aktivieren",
  enable_heat_overlay: "Controller-Wärmekarte aktivieren",
  enable_particles: "3D Telemetrieströme aktivieren",
  theme_mode: "Design Schema"
}, Pm = {
  common: Il,
  views: Nl,
  metrics: Fl,
  editor: Ol
}, Dm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  common: Il,
  default: Pm,
  editor: Ol,
  metrics: Fl,
  views: Nl
}, Symbol.toStringTag, { value: "Module" })), us = {
  en: Rm,
  de: Dm
};
function je(i, e = "", t = "", n = "en") {
  const r = n.startsWith("de") ? "de" : "en", s = i.split(".");
  let a = us[r] || us.en;
  for (const l of s)
    if (a && a[l] !== void 0)
      a = a[l];
    else {
      a = void 0;
      break;
    }
  if (a === void 0 && r !== "en") {
    a = us.en;
    for (const l of s)
      if (a && a[l] !== void 0)
        a = a[l];
      else {
        a = void 0;
        break;
      }
  }
  let o = typeof a == "string" ? a : i;
  return e !== "" && t !== "" && (o = o.replace(e, t)), o;
}
const Lm = Wo`
  :host {
    --ontap-primary: #0284c7;
    --ontap-primary-dark: #0369a1;
    --ontap-accent: #38bdf8;
    --ontap-bg-dark: #090d16;
    --ontap-bg-card: rgba(15, 23, 42, 0.9);
    --ontap-border: rgba(56, 189, 248, 0.25);
    --ontap-healthy: #10b981;
    --ontap-warning: #f59e0b;
    --ontap-critical: #ef4444;
    --ontap-text-main: #f8fafc;
    --ontap-text-muted: #94a3b8;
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
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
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
    gap: 14px;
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
    cursor: pointer;
  }

  .netapp-logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
    color: white;
    font-weight: 900;
    font-size: 19px;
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
    font-weight: 500;
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .fw-badge {
    background: rgba(56, 189, 248, 0.15);
    color: var(--ontap-accent);
    padding: 1px 6px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 10px;
    border: 1px solid rgba(56, 189, 248, 0.3);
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
    cursor: pointer;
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
    cursor: pointer;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .metric-card:hover {
    transform: translateY(-2px);
    border-color: rgba(56, 189, 248, 0.4);
    background: rgba(255, 255, 255, 0.06);
  }

  .metric-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--ontap-accent), transparent);
    opacity: 0.5;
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
    color: #fff;
    letter-spacing: -0.3px;
  }

  .metric-sub {
    font-size: 10px;
    color: var(--ontap-text-muted);
    display: flex;
    justify-content: space-between;
  }

  /* Viewport canvas */
  .viewport-wrapper {
    position: relative;
    width: 100%;
    min-height: 420px;
    border-radius: 12px;
    background: #080d1a;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .viewport-canvas {
    width: 100%;
    height: 100%;
    display: block;
    cursor: grab;
  }

  .viewport-canvas:active {
    cursor: grabbing;
  }

  /* Viewport Controls Overlay */
  .viewport-overlay {
    position: absolute;
    bottom: 12px;
    right: 12px;
    display: flex;
    gap: 6px;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(8px);
    padding: 4px 8px;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .view-btn {
    background: rgba(255, 255, 255, 0.08);
    border: none;
    color: var(--ontap-text-main);
    border-radius: 12px;
    padding: 3px 8px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s;
  }

  .view-btn:hover {
    background: var(--ontap-primary);
  }

  /* Hardware Info Floating Overlay */
  .hw-info-banner {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(8px);
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 10px;
    pointer-events: none;
  }

  .hw-info-title {
    font-weight: 700;
    color: var(--ontap-accent);
    font-size: 11px;
  }

  /* Modal Overlay Dialog */
  .sensor-overlay-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 16px;
    animation: fadeIn 0.2s ease;
  }

  .sensor-modal {
    background: #0f172a;
    border: 1px solid var(--ontap-accent);
    border-radius: 14px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.8);
    width: 100%;
    max-width: 440px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .modal-header {
    background: rgba(2, 132, 199, 0.15);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding: 12px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .modal-title-wrap {
    display: flex;
    flex-direction: column;
  }

  .modal-title {
    font-size: 15px;
    font-weight: 700;
    color: #fff;
  }

  .modal-sub {
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .modal-close-btn {
    background: transparent;
    border: none;
    color: var(--ontap-text-muted);
    font-size: 20px;
    cursor: pointer;
    line-height: 1;
    padding: 4px;
  }

  .modal-close-btn:hover {
    color: #fff;
  }

  .modal-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 340px;
    overflow-y: auto;
  }

  .modal-status-pill {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
  }

  .modal-status-pill.healthy {
    background: rgba(16, 185, 129, 0.2);
    color: var(--ontap-healthy);
    border: 1px solid rgba(16, 185, 129, 0.4);
  }

  .modal-status-pill.warning {
    background: rgba(245, 158, 11, 0.2);
    color: var(--ontap-warning);
    border: 1px solid rgba(245, 158, 11, 0.4);
  }

  .modal-status-pill.critical {
    background: rgba(239, 68, 68, 0.2);
    color: var(--ontap-critical);
    border: 1px solid rgba(239, 68, 68, 0.4);
  }

  .attr-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
  }

  .attr-table tr {
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .attr-table td {
    padding: 6px 0;
  }

  .attr-label {
    color: var(--ontap-text-muted);
    font-weight: 500;
  }

  .attr-val {
    color: #fff;
    font-weight: 600;
    text-align: right;
  }

  .more-info-btn {
    margin-top: 8px;
    background: var(--ontap-primary);
    border: none;
    color: white;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
  }

  .more-info-btn:hover {
    background: var(--ontap-primary-dark);
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  /* Topology section */
  .topology-section {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
  }

  .topology-title {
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
    cursor: pointer;
  }

  .tree-node:hover {
    color: var(--ontap-accent);
  }
`;
var Um = Object.defineProperty, $n = (i, e, t, n) => {
  for (var r = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (r = a(e, t, r) || r);
  return r && Um(e, t, r), r;
};
class Mn extends ci {
  constructor() {
    super(...arguments), this._discovery = null, this._viewMode = "3d", this._topologyMode = "physical", this._isTopologyExpanded = !1, this._activeModal = null, this.sceneManager = null, this.resizeObserver = null;
  }
  static {
    this.styles = Lm;
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => Fm), document.createElement("netapp-ontap-card-editor");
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
    if (!e) throw new Error("Invalid configuration");
    this._config = { ...Ko, ...e }, this._viewMode = this._config.mode || "3d";
  }
  getCardSize() {
    return 7;
  }
  updated(e) {
    if (super.updated(e), e.has("hass") && this.hass) {
      const t = ka.discover(this.hass, this._config);
      t && (this._discovery = t, this.sceneManager && this._viewMode === "3d" && this.sceneManager.updateData(t));
    }
    (e.has("_viewMode") || e.has("_config")) && this.setup3DScene();
  }
  firstUpdated() {
    this.setup3DScene(), this.setupResizeObserver(), this.setup2DInteractions();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.sceneManager && (this.sceneManager.destroy(), this.sceneManager = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
  }
  setupResizeObserver() {
    const e = this.shadowRoot?.querySelector(".viewport-wrapper");
    e && window.ResizeObserver && (this.resizeObserver = new ResizeObserver(() => {
      this.sceneManager && this._viewMode === "3d" && this.sceneManager.resize();
    }), this.resizeObserver.observe(e));
  }
  setup3DScene() {
    if (this._viewMode !== "3d" || !this._discovery) {
      this.sceneManager && (this.sceneManager.destroy(), this.sceneManager = null);
      return;
    }
    requestAnimationFrame(() => {
      const e = this.shadowRoot?.querySelector("#three-viewport");
      e && (this.sceneManager || (this.sceneManager = new wm(e, (t) => this.handle3DObjectClick(t))), this.sceneManager.init(this._config, this._discovery));
    });
  }
  setup2DInteractions() {
    const e = this.shadowRoot?.querySelector(".viewport-wrapper");
    e && e.addEventListener("click", (t) => {
      const n = t.target.closest(".interactive-elem");
      if (!n || !this._discovery) return;
      const r = n.dataset.type;
      if (r === "disk") {
        const s = parseInt(n.dataset.shelf || "0", 10), a = parseInt(n.dataset.bay || "0", 10), l = this._discovery.shelves.find((c) => c.id === s)?.disks.find((c) => c.bay === a) || {
          name: `${s}.${a}`,
          uid: `SN-${s}-${a}`,
          state: "present",
          type: "HDD",
          form_factor: '3.5"',
          shelf_id: s,
          bay: a
        };
        this.openDiskModal(l);
      } else if (r === "node") {
        const s = n.dataset.node, a = this._discovery.nodes.find((o) => o.name === s) || this._discovery.nodes[0];
        a && this.openNodeModal(a);
      } else if (r === "port") {
        const s = n.dataset.name, a = this._discovery.ports.find((o) => o.name === s) || {
          uuid: "port",
          name: s || "e0a",
          type: "ethernet",
          state: "up",
          speed_gbps: 25
        };
        this.openPortModal(a);
      } else (r === "cluster" || r === "aggregate") && this.openClusterModal();
    });
  }
  handle3DObjectClick(e) {
    if (!(!e || !this._discovery)) {
      if (e.type === "disk") {
        const t = e.disk || {
          name: `${e.shelf_id}.${e.bay}`,
          uid: `SN-${e.shelf_id}-${e.bay}`,
          state: "present",
          type: "HDD",
          form_factor: '3.5"',
          shelf_id: e.shelf_id,
          bay: e.bay
        };
        this.openDiskModal(t);
      } else if (e.type === "node")
        this.openNodeModal(e.node || this._discovery.nodes[0]);
      else if (e.type === "port")
        this.openPortModal(e.port);
      else if (e.type === "shelf") {
        const t = this._discovery.shelves.find((n) => n.id === e.shelf_id);
        t && this.openShelfModal(t);
      }
    }
  }
  openDiskModal(e) {
    this._activeModal = {
      title: `Disk: ${e.name}`,
      subtitle: `${e.form_factor || '3.5"'} ${e.type || "HDD"} Drive Bay`,
      type: "disk",
      status: e.state.toUpperCase(),
      statusClass: e.state === "broken" ? "critical" : e.state === "spare" ? "warning" : "healthy",
      entity_id: e.entity_id,
      attributes: [
        { label: "Bay Number", value: e.bay },
        { label: "Shelf Enclosure", value: `Shelf ${e.shelf_id}` },
        { label: "Drive Type", value: e.type },
        { label: "Form Factor", value: e.form_factor || '3.5"' },
        { label: "Hardware Model", value: e.model || "X357_HVIPC10TA07" },
        { label: "Vendor", value: e.vendor || "NETAPP" },
        { label: "Firmware Version", value: e.firmware_version || "NA04" },
        { label: "Serial Number", value: e.serial_number || e.uid },
        { label: "Assigned Controller", value: e.node_name || this._discovery?.nodes[0]?.name || "N/A" }
      ]
    };
  }
  openNodeModal(e) {
    this._activeModal = {
      title: `Controller: ${e.name}`,
      subtitle: "Hardware Node & Engine",
      type: "node",
      status: e.state.toUpperCase(),
      statusClass: e.state === "healthy" ? "healthy" : "critical",
      entity_id: e.health_entity_id || e.entity_id,
      attributes: [
        { label: "Model Architecture", value: e.model || "FAS8300" },
        { label: "ONTAP Firmware", value: e.firmware_version || e.version || this._discovery?.version || "ONTAP 9.x" },
        { label: "Serial Number", value: e.serial_number || "SN-ONTAP-01" },
        { label: "CPU Utilization", value: `${e.cpu_percent || 24}%` },
        { label: "Memory Load", value: `${e.memory_used_percent || 42}%` },
        { label: "Thermal Sensor", value: `${e.temperature_c || 36} °C` },
        { label: "Active Alerts", value: e.alerts && e.alerts.length > 0 ? e.alerts.join(", ") : "None (Optimal)" }
      ]
    };
  }
  openPortModal(e) {
    this._activeModal = {
      title: `Port: ${e.name}`,
      subtitle: `${e.type.toUpperCase()} Network Interface`,
      type: "port",
      status: e.state.toUpperCase(),
      statusClass: e.state === "up" ? "healthy" : "critical",
      entity_id: e.entity_id,
      attributes: [
        { label: "Interface Type", value: e.type === "fc" ? "Fibre Channel (FC)" : "Ethernet 10/25GbE" },
        { label: "Link Speed", value: `${e.speed_gbps || 25} Gbps` },
        { label: "MAC Address", value: e.mac_address || "00:A0:98:2D:4F:1A" },
        { label: "MTU Frame Size", value: e.mtu || 9e3 },
        { label: "Host Controller", value: e.node_name || this._discovery?.nodes[0]?.name || "Node-A" }
      ]
    };
  }
  openShelfModal(e) {
    this._activeModal = {
      title: `${e.name}: ${e.model}`,
      subtitle: `${e.height_u}U Drive Enclosure (${e.form_factor})`,
      type: "cluster",
      status: "ONLINE",
      statusClass: "healthy",
      attributes: [
        { label: "Enclosure Model", value: e.model },
        { label: "Chassis Height", value: `${e.height_u} HE / Rack Units` },
        { label: "Drive Form Factor", value: e.form_factor },
        { label: "Physical Drive Count", value: `${e.disk_count} Installed Disks` },
        { label: "Shelf Enclosure Type", value: e.is_internal ? "Internal (Primary)" : "External Expansion SAS Shelf" },
        { label: "Cluster Firmware", value: this._discovery?.version || "ONTAP 9.x" }
      ]
    };
  }
  openClusterModal() {
    this._discovery && (this._activeModal = {
      title: `Cluster: ${this._discovery.cluster_name}`,
      subtitle: "NetApp High-Availability Storage Array",
      type: "cluster",
      status: this._discovery.healthy ? "HEALTHY" : "ATTENTION",
      statusClass: this._discovery.healthy ? "healthy" : "critical",
      entity_id: this._discovery.topology_entity_id || this._discovery.health_entity_id,
      attributes: [
        { label: "ONTAP Release", value: this._discovery.version },
        { label: "Total Disks", value: `${this._discovery.disks.length} Drives (${this._discovery.shelves.length} Shelves)` },
        { label: "Controllers", value: `${this._discovery.nodes.length} High-Availability Nodes` },
        { label: "Aggregates", value: `${this._discovery.aggregates.length} Storage Pools` },
        { label: "Total Capacity", value: yt.formatBytes(this._discovery.total_capacity_bytes) },
        { label: "Space Used", value: `${this._discovery.overall_used_percent}% (${yt.formatBytes(this._discovery.used_capacity_bytes)})` },
        { label: "Space Available", value: yt.formatBytes(this._discovery.available_capacity_bytes) }
      ]
    });
  }
  closeModal() {
    this._activeModal = null;
  }
  openMoreInfo(e) {
    if (!e) return;
    const t = new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    });
    this.dispatchEvent(t), this.closeModal();
  }
  setCameraView(e) {
    this.sceneManager && this.sceneManager.setCameraPreset(e);
  }
  toggleViewMode() {
    this._viewMode = this._viewMode === "3d" ? "2d" : "3d";
  }
  toggleTopology() {
    this._isTopologyExpanded = !this._isTopologyExpanded;
  }
  render() {
    if (!this._config) return dt``;
    const e = this.hass?.language || "en", t = this._discovery || ka.discover(this.hass, this._config);
    if (!t)
      return dt`
        <ha-card>
          <div class="card-container" style="padding: 24px; text-align: center; color: #94a3b8;">
            <p>${je("views.no_cluster_found", "", "", e)}</p>
          </div>
        </ha-card>
      `;
    const n = this._config.title || t.cluster_name, r = t.healthy;
    return dt`
      <ha-card>
        <div class="card-container">
          <!-- 1. Card Header -->
          ${this._config.show_header !== !1 ? dt`
                <div class="header">
                  <div class="header-left" @click=${() => this.openClusterModal()}>
                    <div class="netapp-logo-badge">N</div>
                    <div class="cluster-meta">
                      <h2 class="cluster-title">${n}</h2>
                      <div class="cluster-sub">
                        <span class="fw-badge">FW: ${t.version}</span>
                        <span>• ${t.nodes.length} Nodes • ${t.disks.length} Drives</span>
                      </div>
                    </div>
                  </div>

                  <div class="header-controls">
                    <div
                      class="health-pill ${r ? "healthy" : "critical"}"
                      @click=${() => this.openClusterModal()}
                    >
                      <span class="pulse-dot"></span>
                      ${je(r ? "common.healthy" : "common.critical", "", "", e)}
                    </div>

                    <button class="mode-switch-btn" @click=${this.toggleViewMode}>
                      ${this._viewMode === "3d" ? "📐 " + je("views.switch_2d", "", "", e) : "🧊 " + je("views.switch_3d", "", "", e)}
                    </button>
                  </div>
                </div>
              ` : ""}

          <!-- 2. Performance KPI Dashboard Grid -->
          ${this._config.show_performance !== !1 ? dt`
                <div class="metrics-grid">
                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${je("common.iops", "", "", e)}</span>
                    <span class="metric-value">${yt.formatMetric(t.total_iops)}</span>
                    <div class="metric-sub">
                      <span>R: ${yt.formatMetric(t.read_iops)}</span>
                      <span>W: ${yt.formatMetric(t.write_iops)}</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${je("common.latency", "", "", e)}</span>
                    <span class="metric-value">${t.avg_latency_ms} ms</span>
                    <div class="metric-sub">
                      <span>R: ${t.read_latency_ms}ms</span>
                      <span>W: ${t.write_latency_ms}ms</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${je("common.throughput", "", "", e)}</span>
                    <span class="metric-value">${yt.formatThroughput(t.total_throughput_bps)}</span>
                    <div class="metric-sub">
                      <span>R: ${yt.formatThroughput(t.read_throughput_bps)}</span>
                      <span>W: ${yt.formatThroughput(t.write_throughput_bps)}</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${je("common.capacity", "", "", e)}</span>
                    <span class="metric-value">${t.overall_used_percent}%</span>
                    <div class="metric-sub">
                      <span>${yt.formatBytes(t.used_capacity_bytes)}</span>
                      <span>/ ${yt.formatBytes(t.total_capacity_bytes)}</span>
                    </div>
                  </div>
                </div>
              ` : ""}

          <!-- 3. Active Alerts -->
          ${this._config.show_alerts !== !1 && t.alerts.length > 0 ? dt`
                <div class="alert-banner" @click=${() => this.openClusterModal()} style="cursor: pointer;">
                  <span>⚠️</span>
                  <span>${t.alerts[0]}</span>
                </div>
              ` : ""}

          <!-- 4. Interactive Viewport -->
          <div class="viewport-wrapper">
            ${this._viewMode === "3d" ? dt`
                  <div id="three-viewport" class="viewport-canvas"></div>
                  
                  <div class="hw-info-banner">
                    <span class="hw-info-title">NetApp Digital Twin</span>
                    <span>FW: ${t.version} • ${t.shelves.length} Enclosures</span>
                  </div>

                  <div class="viewport-overlay">
                    <button class="view-btn" @click=${() => this.setCameraView("front")}>💽 Front (Disks)</button>
                    <button class="view-btn" @click=${() => this.setCameraView("rear")}>🔌 Rear (Ports)</button>
                    <button class="view-btn" @click=${() => this.setCameraView("isometric")}>📐 3D Angle</button>
                  </div>
                ` : dt`
                  <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                    ${mc(vc.render(t, this._config.show_network !== !1, this._config.show_health !== !1))}
                  </div>
                `}
          </div>

          <!-- 5. Logical Topology Drawer -->
          ${this._config.show_topology !== !1 ? dt`
                <div class="topology-section">
                  <div
                    class="topology-title"
                    style="cursor: pointer; display: flex; justify-content: space-between;"
                    @click=${this.toggleTopology}
                  >
                    <span>🗂️ ${je("views.logical", "", "", e)}</span>
                    <span>${this._isTopologyExpanded ? "▲" : "▼"}</span>
                  </div>

                  ${this._isTopologyExpanded ? dt`
                        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px;">
                          <div
                            style="font-weight: 700; color: #38bdf8; cursor: pointer;"
                            @click=${() => this.openClusterModal()}
                          >
                            🌐 Cluster: ${t.cluster_name} (FW: ${t.version})
                          </div>

                          ${t.nodes.map(
      (s) => dt`
                              <div class="tree-node" @click=${() => this.openNodeModal(s)}>
                                <span>🖥️ Node: ${s.name} (${s.model})</span>
                                <span style="color: ${s.state === "healthy" ? "#10b981" : "#ef4444"}; font-weight: 600;">
                                  ${s.state.toUpperCase()}
                                </span>
                              </div>
                            `
    )}

                          ${t.aggregates.map(
      (s) => dt`
                              <div class="tree-node" @click=${() => this.openClusterModal()}>
                                <span>🗄️ Aggregate: ${s.name} (${s.raid_type})</span>
                                <span>${s.used_percent}% used (${yt.formatBytes(s.size_total_bytes)})</span>
                              </div>
                            `
    )}

                          ${t.volumes.map(
      (s) => dt`
                              <div class="tree-node" style="margin-left: 24px;" @click=${() => this.openClusterModal()}>
                                <span>📦 Volume: ${s.name} (${s.svm_name || "svm"})</span>
                                <span>${s.used_percent}% used | ${s.iops || 0} IOPS</span>
                              </div>
                            `
    )}
                        </div>
                      ` : ""}
                </div>
              ` : ""}
        </div>

        <!-- 6. Sensor Details Interactive Modal Overlay -->
        ${this._activeModal ? dt`
              <div class="sensor-overlay-backdrop" @click=${this.closeModal}>
                <div class="sensor-modal" @click=${(s) => s.stopPropagation()}>
                  <div class="modal-header">
                    <div class="modal-title-wrap">
                      <span class="modal-title">${this._activeModal.title}</span>
                      <span class="modal-sub">${this._activeModal.subtitle}</span>
                    </div>
                    <button class="modal-close-btn" @click=${this.closeModal}>✕</button>
                  </div>

                  <div class="modal-body">
                    <div class="modal-status-pill ${this._activeModal.statusClass}">
                      <span class="pulse-dot"></span>
                      ${this._activeModal.status}
                    </div>

                    <table class="attr-table">
                      <tbody>
                        ${this._activeModal.attributes.map(
      (s) => dt`
                            <tr>
                              <td class="attr-label">${s.label}</td>
                              <td class="attr-val">${s.value}</td>
                            </tr>
                          `
    )}
                      </tbody>
                    </table>

                    ${this._activeModal.entity_id ? dt`
                          <button
                            class="more-info-btn"
                            @click=${() => this.openMoreInfo(this._activeModal?.entity_id)}
                          >
                            🔍 Open Home Assistant Entity Info
                          </button>
                        ` : ""}
                  </div>
                </div>
              </div>
            ` : ""}
      </ha-card>
    `;
  }
}
$n([
  ca({ attribute: !1 })
], Mn.prototype, "hass");
$n([
  Vn()
], Mn.prototype, "_config");
$n([
  Vn()
], Mn.prototype, "_discovery");
$n([
  Vn()
], Mn.prototype, "_viewMode");
$n([
  Vn()
], Mn.prototype, "_topologyMode");
$n([
  Vn()
], Mn.prototype, "_isTopologyExpanded");
$n([
  Vn()
], Mn.prototype, "_activeModal");
const Im = Wo`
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
  .form-row select:focus {
    border-color: var(--primary-color, #0284c7);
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
var Nm = Object.defineProperty, Bl = (i, e, t, n) => {
  for (var r = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (r = a(e, t, r) || r);
  return r && Nm(e, t, r), r;
};
class Dr extends ci {
  static {
    this.styles = Im;
  }
  setConfig(e) {
    this._config = { ...Ko, ...e };
  }
  _valueChanged(e) {
    if (!this._config || !this.hass) return;
    const t = e.target, n = t.configValue;
    if (!n) return;
    let r = t.type === "checkbox" ? t.checked : t.value;
    (t.type === "range" || t.type === "number") && (r = parseFloat(r)), this._config = {
      ...this._config,
      [n]: r
    };
    const s = new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: !0,
      composed: !0
    });
    this.dispatchEvent(s);
  }
  render() {
    if (!this.hass || !this._config) return dt``;
    const e = this.hass.language || "en";
    return dt`
      <div class="editor-container">
        <!-- Section 1: General & Mode Selection -->
        <div class="editor-section">
          <div class="section-title">⚙️ ${je("editor.general", "", "", e)}</div>

          <div class="form-row">
            <label>${je("editor.title", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.title || ""}
              .configValue=${"title"}
              @input=${this._valueChanged}
              placeholder="NetApp Cluster"
            />
          </div>

          <div class="form-row">
            <label>${je("editor.mode", "", "", e)}</label>
            <select .value=${this._config.mode || "3d"} .configValue=${"mode"} @change=${this._valueChanged}>
              <option value="3d">3D WebGL Digital Twin</option>
              <option value="2d">2D SVG Rack View</option>
            </select>
          </div>

          <div class="form-row">
            <label>${je("editor.cluster_name", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.cluster_name || ""}
              .configValue=${"cluster_name"}
              @input=${this._valueChanged}
              placeholder="e.g. cluster01 (optional filter)"
            />
          </div>

          <div class="form-row">
            <label>${je("editor.entity_prefix", "", "", e)}</label>
            <input
              type="text"
              .value=${this._config.entity_prefix || ""}
              .configValue=${"entity_prefix"}
              @input=${this._valueChanged}
              placeholder="e.g. sensor.netapp_ (optional)"
            />
          </div>
        </div>

        <!-- Section 2: Visible Layers Toggles -->
        <div class="editor-section">
          <div class="section-title">📊 ${je("editor.layers", "", "", e)}</div>
          <div class="checkbox-grid">
            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_header !== !1}
                .configValue=${"show_header"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_header", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_performance !== !1}
                .configValue=${"show_performance"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_performance", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_topology !== !1}
                .configValue=${"show_topology"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_topology", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_capacity !== !1}
                .configValue=${"show_capacity"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_capacity", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_health !== !1}
                .configValue=${"show_health"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_health", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_network !== !1}
                .configValue=${"show_network"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_network", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_alerts !== !1}
                .configValue=${"show_alerts"}
                @change=${this._valueChanged}
              />
              ${je("editor.show_alerts", "", "", e)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.auto_discovery !== !1}
                .configValue=${"auto_discovery"}
                @change=${this._valueChanged}
              />
              ${je("editor.auto_discovery", "", "", e)}
            </label>
          </div>
        </div>

        <!-- Section 3: 3D Visualization Options -->
        <div class="editor-section">
          <div class="section-title">✨ ${je("editor.rendering_3d", "", "", e)}</div>

          <div class="form-row">
            <label>${je("editor.camera_preset", "", "", e)}</label>
            <select .value=${this._config.camera_preset || "isometric"} .configValue=${"camera_preset"} @change=${this._valueChanged}>
              <option value="isometric">Isometric 3D</option>
              <option value="front">Front View (Disks & Status)</option>
              <option value="rear">Rear View (NICs & Ports)</option>
              <option value="top">Top View</option>
            </select>
          </div>

          <div class="form-row">
            <label>Rack Frame Visibility & Brightness</label>
            <div class="range-row">
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                .value=${this._config.rack_brightness ?? 1.3}
                .configValue=${"rack_brightness"}
                @input=${this._valueChanged}
              />
              <span class="range-val">${this._config.rack_brightness ?? 1.3}x</span>
            </div>
          </div>

          <div class="form-row">
            <label>${je("editor.animation_speed", "", "", e)}</label>
            <div class="range-row">
              <input
                type="range"
                min="0.2"
                max="2.5"
                step="0.1"
                .value=${this._config.animation_speed ?? 1}
                .configValue=${"animation_speed"}
                @input=${this._valueChanged}
              />
              <span class="range-val">${this._config.animation_speed ?? 1}x</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
Bl([
  ca({ attribute: !1 })
], Dr.prototype, "hass");
Bl([
  Vn()
], Dr.prototype, "_config");
const Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  NetAppOntapCardEditor: Dr
}, Symbol.toStringTag, { value: "Module" }));
customElements.get("netapp-ontap-card") || customElements.define("netapp-ontap-card", Mn);
customElements.get("netapp-ontap-card-editor") || customElements.define("netapp-ontap-card-editor", Dr);
const na = window;
na.customCards = na.customCards || [];
na.customCards.push({
  type: "netapp-ontap-card",
  name: "NetApp ONTAP Card",
  description: "Enterprise storage monitoring card for NetApp ONTAP appliances with 2D SVG & 3D WebGL Digital Twin visualization.",
  preview: !0
});
console.info(
  `%c ${gc.toUpperCase()} %c v${_c} `,
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #0f172a; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  Mn as NetAppOntapCard,
  Dr as NetAppOntapCardEditor
};
