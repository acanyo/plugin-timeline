const X = globalThis, he = X.ShadowRoot && (X.ShadyCSS === void 0 || X.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, pe = /* @__PURE__ */ Symbol(), Se = /* @__PURE__ */ new WeakMap();
let qe = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== pe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (he && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Se.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Se.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const rt = (o) => new qe(typeof o == "string" ? o : o + "", void 0, pe), st = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((n, i, s) => n + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + o[s + 1], o[0]);
  return new qe(t, o, pe);
}, ot = (o, e) => {
  if (he) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), i = X.litNonce;
    i !== void 0 && n.setAttribute("nonce", i), n.textContent = t.cssText, o.appendChild(n);
  }
}, Ee = he ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return rt(t);
})(o) : o;
const { is: lt, defineProperty: at, getOwnPropertyDescriptor: ct, getOwnPropertyNames: ht, getOwnPropertySymbols: pt, getPrototypeOf: dt } = Object, te = globalThis, ze = te.trustedTypes, ut = ze ? ze.emptyScript : "", mt = te.reactiveElementPolyfillSupport, N = (o, e) => o, G = { toAttribute(o, e) {
  switch (e) {
    case Boolean:
      o = o ? ut : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, e) {
  let t = o;
  switch (e) {
    case Boolean:
      t = o !== null;
      break;
    case Number:
      t = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(o);
      } catch {
        t = null;
      }
  }
  return t;
} }, de = (o, e) => !lt(o, e), Ce = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: de };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), te.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let I = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ce) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, n, t);
      i !== void 0 && at(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: i, set: s } = ct(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: i, set(r) {
      const l = i?.call(this);
      s?.call(this, r), this.requestUpdate(e, l, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ce;
  }
  static _$Ei() {
    if (this.hasOwnProperty(N("elementProperties"))) return;
    const e = dt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(N("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(N("properties"))) {
      const t = this.properties, n = [...ht(t), ...pt(t)];
      for (const i of n) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, i] of t) this.elementProperties.set(n, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const i = this._$Eu(t, n);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const i of n) t.unshift(Ee(i));
    } else e !== void 0 && t.push(Ee(e));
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
    return ot(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, n);
    if (i !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : G).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, i = n._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const s = n.getPropertyOptions(i), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : G;
      this._$Em = i;
      const l = r.fromAttribute(t, s.type);
      this[i] = l ?? this._$Ej?.get(i) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, i = !1, s) {
    if (e !== void 0) {
      const r = this.constructor;
      if (i === !1 && (s = this[e]), n ??= r.getPropertyOptions(e), !((n.hasChanged ?? de)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: i, wrapped: s }, r) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), s !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [i, s] of this._$Ep) this[i] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [i, s] of n) {
        const { wrapped: r } = s, l = this[i];
        r !== !0 || this._$AL.has(i) || l === void 0 || this.C(i, void 0, s, l);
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
I.elementStyles = [], I.shadowRootOptions = { mode: "open" }, I[N("elementProperties")] = /* @__PURE__ */ new Map(), I[N("finalized")] = /* @__PURE__ */ new Map(), mt?.({ ReactiveElement: I }), (te.reactiveElementVersions ??= []).push("2.1.2");
const ue = globalThis, Re = (o) => o, J = ue.trustedTypes, Pe = J ? J.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, Ze = "$lit$", _ = `lit$${Math.random().toFixed(9).slice(2)}$`, Qe = "?" + _, gt = `<${Qe}>`, E = document, B = () => E.createComment(""), D = (o) => o === null || typeof o != "object" && typeof o != "function", me = Array.isArray, ft = (o) => me(o) || typeof o?.[Symbol.iterator] == "function", le = `[ 	
\f\r]`, L = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ie = /-->/g, Me = />/g, T = RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Le = /'/g, Oe = /"/g, Fe = /^(?:script|style|textarea|title)$/i, kt = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), y = kt(1), z = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Ne = /* @__PURE__ */ new WeakMap(), S = E.createTreeWalker(E, 129);
function We(o, e) {
  if (!me(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Pe !== void 0 ? Pe.createHTML(e) : e;
}
const xt = (o, e) => {
  const t = o.length - 1, n = [];
  let i, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = L;
  for (let l = 0; l < t; l++) {
    const a = o[l];
    let p, c, h = -1, d = 0;
    for (; d < a.length && (r.lastIndex = d, c = r.exec(a), c !== null); ) d = r.lastIndex, r === L ? c[1] === "!--" ? r = Ie : c[1] !== void 0 ? r = Me : c[2] !== void 0 ? (Fe.test(c[2]) && (i = RegExp("</" + c[2], "g")), r = T) : c[3] !== void 0 && (r = T) : r === T ? c[0] === ">" ? (r = i ?? L, h = -1) : c[1] === void 0 ? h = -2 : (h = r.lastIndex - c[2].length, p = c[1], r = c[3] === void 0 ? T : c[3] === '"' ? Oe : Le) : r === Oe || r === Le ? r = T : r === Ie || r === Me ? r = L : (r = T, i = void 0);
    const u = r === T && o[l + 1].startsWith("/>") ? " " : "";
    s += r === L ? a + gt : h >= 0 ? (n.push(p), a.slice(0, h) + Ze + a.slice(h) + _ + u) : a + _ + (h === -2 ? l : u);
  }
  return [We(o, s + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class j {
  constructor({ strings: e, _$litType$: t }, n) {
    let i;
    this.parts = [];
    let s = 0, r = 0;
    const l = e.length - 1, a = this.parts, [p, c] = xt(e, t);
    if (this.el = j.createElement(p, n), S.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = S.nextNode()) !== null && a.length < l; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(Ze)) {
          const d = c[r++], u = i.getAttribute(h).split(_), k = /([.?@])?(.*)/.exec(d);
          a.push({ type: 1, index: s, name: k[2], strings: u, ctor: k[1] === "." ? wt : k[1] === "?" ? $t : k[1] === "@" ? yt : ne }), i.removeAttribute(h);
        } else h.startsWith(_) && (a.push({ type: 6, index: s }), i.removeAttribute(h));
        if (Fe.test(i.tagName)) {
          const h = i.textContent.split(_), d = h.length - 1;
          if (d > 0) {
            i.textContent = J ? J.emptyScript : "";
            for (let u = 0; u < d; u++) i.append(h[u], B()), S.nextNode(), a.push({ type: 2, index: ++s });
            i.append(h[d], B());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Qe) a.push({ type: 2, index: s });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(_, h + 1)) !== -1; ) a.push({ type: 7, index: s }), h += _.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = E.createElement("template");
    return n.innerHTML = e, n;
  }
}
function M(o, e, t = o, n) {
  if (e === z) return e;
  let i = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = D(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== s && (i?._$AO?.(!1), s === void 0 ? i = void 0 : (i = new s(o), i._$AT(o, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = i : t._$Cl = i), i !== void 0 && (e = M(o, i._$AS(o, e.values), i, n)), e;
}
class bt {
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
    const { el: { content: t }, parts: n } = this._$AD, i = (e?.creationScope ?? E).importNode(t, !0);
    S.currentNode = i;
    let s = S.nextNode(), r = 0, l = 0, a = n[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let p;
        a.type === 2 ? p = new q(s, s.nextSibling, this, e) : a.type === 1 ? p = new a.ctor(s, a.name, a.strings, this, e) : a.type === 6 && (p = new vt(s, this, e)), this._$AV.push(p), a = n[++l];
      }
      r !== a?.index && (s = S.nextNode(), r++);
    }
    return S.currentNode = E, i;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class q {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, i) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = M(this, e, t), D(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== z && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ft(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, i = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = j.createElement(We(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const s = new bt(i, this), r = s.u(this.options);
      s.p(t), this.T(r), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = Ne.get(e.strings);
    return t === void 0 && Ne.set(e.strings, t = new j(e)), t;
  }
  k(e) {
    me(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, i = 0;
    for (const s of e) i === t.length ? t.push(n = new q(this.O(B()), this.O(B()), this, this.options)) : n = t[i], n._$AI(s), i++;
    i < t.length && (this._$AR(n && n._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Re(e).nextSibling;
      Re(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class ne {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, i, s) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, i) {
    const s = this.strings;
    let r = !1;
    if (s === void 0) e = M(this, e, t, 0), r = !D(e) || e !== this._$AH && e !== z, r && (this._$AH = e);
    else {
      const l = e;
      let a, p;
      for (e = s[0], a = 0; a < s.length - 1; a++) p = M(this, l[n + a], t, a), p === z && (p = this._$AH[a]), r ||= !D(p) || p !== this._$AH[a], p === f ? e = f : e !== f && (e += (p ?? "") + s[a + 1]), this._$AH[a] = p;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class wt extends ne {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class $t extends ne {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class yt extends ne {
  constructor(e, t, n, i, s) {
    super(e, t, n, i, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? f) === z) return;
    const n = this._$AH, i = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== f && (n === f || i);
    i && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class vt {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
}
const _t = ue.litHtmlPolyfillSupport;
_t?.(j, q), (ue.litHtmlVersions ??= []).push("3.3.3");
const At = (o, e, t) => {
  const n = t?.renderBefore ?? e;
  let i = n._$litPart$;
  if (i === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = i = new q(e.insertBefore(B(), s), s, void 0, t ?? {});
  }
  return i._$AI(o), i;
};
const ge = globalThis;
let U = class extends I {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = At(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return z;
  }
};
U._$litElement$ = !0, U.finalized = !0, ge.litElementHydrateSupport?.({ LitElement: U });
const Tt = ge.litElementPolyfillSupport;
Tt?.({ LitElement: U });
(ge.litElementVersions ??= []).push("4.2.2");
const St = { CHILD: 2 }, Et = (o) => (...e) => ({ _$litDirective$: o, values: e });
class zt {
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
class ae extends zt {
  constructor(e) {
    if (super(e), this.it = f, e.type !== St.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(e) {
    if (e === f || e == null) return this._t = void 0, this.it = e;
    if (e === z) return e;
    if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (e === this.it) return this._t;
    this.it = e;
    const t = [e];
    return t.raw = t, this._t = { _$litType$: this.constructor.resultType, strings: t, values: [] };
  }
}
ae.directiveName = "unsafeHTML", ae.resultType = 1;
const Ct = Et(ae);
const Rt = (o) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(o, e);
  }) : customElements.define(o, e);
};
const Pt = { attribute: !0, type: String, converter: G, reflect: !1, hasChanged: de }, It = (o = Pt, e, t) => {
  const { kind: n, metadata: i } = t;
  let s = globalThis.litPropertyMetadata.get(i);
  if (s === void 0 && globalThis.litPropertyMetadata.set(i, s = /* @__PURE__ */ new Map()), n === "setter" && ((o = Object.create(o)).wrapped = !0), s.set(t.name, o), n === "accessor") {
    const { name: r } = t;
    return { set(l) {
      const a = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(r, a, o, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, o, l), l;
    } };
  }
  if (n === "setter") {
    const { name: r } = t;
    return function(l) {
      const a = this[r];
      e.call(this, l), this.requestUpdate(r, a, o, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function fe(o) {
  return (e, t) => typeof t == "object" ? It(o, e, t) : ((n, i, s) => {
    const r = i.hasOwnProperty(s);
    return i.constructor.createProperty(s, n), r ? Object.getOwnPropertyDescriptor(i, s) : void 0;
  })(o, e, t);
}
function ie(o) {
  return fe({ ...o, state: !0, attribute: !1 });
}
const Mt = st`
  :host {
    display: block;
    --timeline-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

    --timeline-text-color: #374151;
    --timeline-text-color-dark: #e5e7eb;
    --timeline-line-color: #e5e7eb;
    --timeline-line-color-dark: #4b5563;
    --timeline-bg-color: transparent;
    --timeline-bg-color-hover: #f9fafb;
    --timeline-bg-color-dark: transparent;
    --timeline-bg-color-hover-dark: #1f2937;
    --timeline-marker-bg: #fff;
    --timeline-marker-bg-dark: #374151;
    --timeline-marker-border: #9ca3af;
    --timeline-marker-border-dark: #6b7280;
    --timeline-marker-active-bg: #6366f1;
    --timeline-marker-active-bg-dark: #818cf8;
    --timeline-title-color: #111827;
    --timeline-title-color-dark: #f3f4f6;
    --timeline-title-hover-color: #6366f1;
    --timeline-title-hover-color-dark: #818cf8;
    --timeline-date-color: #6b7280;
    --timeline-date-color-dark: #9ca3af;
    --timeline-link-color: #6366f1;
    --timeline-link-color-dark: #818cf8;
    --timeline-link-hover-color: #4f46e5;
    --timeline-link-hover-color-dark: #a5b4fc;
    --timeline-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    --timeline-shadow-dark: 0 1px 2px rgba(0, 0, 0, 0.2);
    --timeline-marker-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    --timeline-marker-shadow-dark: 0 0 0 3px rgba(129, 140, 248, 0.15);
    --timeline-empty-color: #9ca3af;
    --timeline-empty-color-dark: #6b7280;

    font-family: var(--timeline-font-family);
    color: var(--timeline-text-color);
    font-size: 14px;
    line-height: 1.6;
  }

  .timeline-header {
    margin-bottom: 24px;
    padding-left: 36px;
  }

  .timeline-header-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--timeline-text-color);
    margin: 0;
  }

  .timeline {
    position: relative;
    padding: 4px 0;
  }

  .timeline::before {
    content: '';
    position: absolute;
    left: 6px;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--timeline-line-color);
  }

  .timeline-item {
    position: relative;
    padding-left: 28px;
    padding-bottom: 20px;
  }

  .timeline-item:last-child {
    padding-bottom: 0;
  }

  .timeline-marker {
    position: absolute;
    left: 6.5px;
    top: 3px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--timeline-marker-bg);
    border: 2px solid var(--timeline-marker-border);
    z-index: 2;
    transition: all 0.2s ease;
    box-sizing: border-box;
    transform: translateX(-50%);
  }

  .timeline-marker.active {
    background: var(--timeline-marker-active-bg);
    border-color: var(--timeline-marker-active-bg);
    box-shadow: var(--timeline-marker-shadow);
  }

  .timeline-item:hover .timeline-marker {
    border-color: var(--timeline-title-hover-color);
  }

  .timeline-item:hover .timeline-marker.active {
    box-shadow: var(--timeline-marker-shadow);
  }

  .timeline-content {
    background: transparent;
    border: none;
    border-radius: 4px;
    padding: 0 14px 12px 14px;
    transition: background 0.2s ease;
    display: flex;
    gap: 12px;
    align-items: flex-start;
    box-shadow: none;
  }

  .timeline-item.has-image .timeline-content {
    padding: 0 12px 12px 12px;
  }

  .timeline-item:hover .timeline-content {
    background: var(--timeline-bg-color-hover);
  }

  .timeline-image-wrapper {
    flex-shrink: 0;
    width: 120px;
    min-width: 120px;
    overflow: hidden;
    border-radius: 4px;
    background: transparent;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .timeline-image-wrapper:hover {
    opacity: 0.85;
  }

  .timeline-image {
    width: 100%;
    height: 100%;
    min-height: 80px;
    max-height: 120px;
    object-fit: cover;
    display: block;
    border-radius: 4px;
    background: transparent;
    border: none;
    outline: none;
  }

  .timeline-content-inner {
    flex: 1;
    min-width: 0;
  }

  .timeline-date {
    font-size: 12px;
    color: var(--timeline-date-color);
    font-weight: 400;
    margin-bottom: 6px;
    margin-top: 0;
    letter-spacing: 0.01em;
    line-height: 1.5;
  }

  .timeline-title {
    font-size: 15px;
    font-weight: 500;
    color: var(--timeline-title-color);
    margin: 0 0 6px 0;
    line-height: 1.5;
    transition: color 0.2s ease;
  }

  .timeline-item:hover .timeline-title {
    color: var(--timeline-title-hover-color);
  }

  /* Markdown 内容样式 */
  .markdown-content {
    line-height: 1.6;
  }

  .markdown-content p {
    margin: 0 0 8px 0;
  }

  .markdown-content p:last-child {
    margin-bottom: 0;
  }

  .markdown-content strong {
    font-weight: 600;
    color: var(--timeline-title-color);
  }

  .markdown-content em {
    font-style: italic;
  }

  .markdown-content code {
    background: rgba(99, 102, 241, 0.1);
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 0.9em;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  }

  .markdown-content pre {
    background: rgba(99, 102, 241, 0.05);
    padding: 8px 12px;
    border-radius: 4px;
    overflow-x: auto;
    margin: 8px 0;
  }

  .markdown-content pre code {
    background: none;
    padding: 0;
  }

  .markdown-content a {
    color: var(--timeline-link-color);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .markdown-content a:hover {
    color: var(--timeline-link-hover-color);
    text-decoration: underline;
  }

  .markdown-content ul,
  .markdown-content ol {
    margin: 8px 0;
    padding-left: 20px;
  }

  .markdown-content li {
    margin: 4px 0;
  }

  .markdown-content blockquote {
    border-left: 3px solid var(--timeline-link-color);
    padding-left: 12px;
    margin: 8px 0;
    color: var(--timeline-date-color);
  }

  .markdown-content h1,
  .markdown-content h2,
  .markdown-content h3,
  .markdown-content h4,
  .markdown-content h5,
  .markdown-content h6 {
    margin: 12px 0 6px 0;
    font-weight: 600;
    line-height: 1.3;
  }

  .markdown-content h1 {
    font-size: 1.5em;
  }

  .markdown-content h2 {
    font-size: 1.3em;
  }

  .markdown-content h3 {
    font-size: 1.15em;
  }

  .markdown-content h4,
  .markdown-content h5,
  .markdown-content h6 {
    font-size: 1em;
  }

  .markdown-content hr {
    border: none;
    border-top: 1px solid var(--timeline-line-color);
    margin: 12px 0;
  }

  .markdown-content img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
    margin: 8px 0;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .markdown-content img:hover {
    opacity: 0.85;
  }

  .markdown-content table {
    border-collapse: collapse;
    width: 100%;
    margin: 8px 0;
  }

  .markdown-content th,
  .markdown-content td {
    border: 1px solid var(--timeline-line-color);
    padding: 6px 12px;
    text-align: left;
  }

  .markdown-content th {
    background: rgba(99, 102, 241, 0.05);
    font-weight: 600;
  }

  .timeline-description {
    font-size: 13px;
    color: #6b7280;
    line-height: 1.6;
    transition: color 0.3s ease;
  }

  .timeline-loading,
  .timeline-empty {
    padding: 24px;
    text-align: center;
    color: var(--timeline-empty-color);
  }

  .timeline-link {
    margin-top: 8px;
  }

  .timeline-link a {
    font-size: 13px;
    color: var(--timeline-link-color);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .timeline-link a:hover {
    color: var(--timeline-link-hover-color);
    text-decoration: underline;
  }

  /* 暗色主题 - 通过类名控制 */
  :host .timeline.dark {
    color: var(--timeline-text-color-dark);
  }

  :host .timeline.dark .timeline::before {
    background: var(--timeline-line-color-dark);
  }

  :host .timeline.dark .timeline-content {
    background: transparent;
  }

  :host .timeline.dark .timeline-item:hover .timeline-content {
    background: var(--timeline-bg-color-hover-dark);
    box-shadow: var(--timeline-shadow-dark);
  }

  :host .timeline.dark .timeline-title {
    color: var(--timeline-title-color-dark);
  }

  :host .timeline.dark .timeline-item:hover .timeline-title {
    color: var(--timeline-title-hover-color-dark);
  }

  /* 暗色主题下的 Markdown 样式 */
  :host .timeline.dark .markdown-content strong {
    color: var(--timeline-title-color-dark);
  }

  :host .timeline.dark .markdown-content code {
    background: rgba(129, 140, 248, 0.15);
  }

  :host .timeline.dark .markdown-content pre {
    background: rgba(129, 140, 248, 0.08);
  }

  :host .timeline.dark .markdown-content a {
    color: var(--timeline-link-color-dark);
  }

  :host .timeline.dark .markdown-content a:hover {
    color: var(--timeline-link-hover-color-dark);
  }

  :host .timeline.dark .markdown-content blockquote {
    border-left-color: var(--timeline-link-color-dark);
    color: var(--timeline-date-color-dark);
  }

  :host .timeline.dark .markdown-content hr {
    border-top-color: var(--timeline-line-color-dark);
  }

  :host .timeline.dark .markdown-content th,
  :host .timeline.dark .markdown-content td {
    border-color: var(--timeline-line-color-dark);
  }

  :host .timeline.dark .markdown-content th {
    background: rgba(129, 140, 248, 0.08);
  }

  :host .timeline.dark .timeline-date {
    color: var(--timeline-date-color-dark);
  }

  :host .timeline.dark .timeline-link a {
    color: var(--timeline-link-color-dark);
  }

  :host .timeline.dark .timeline-link a:hover {
    color: var(--timeline-link-hover-color-dark);
  }

  :host .timeline.dark .timeline-marker {
    background: var(--timeline-marker-bg-dark);
    border-color: var(--timeline-marker-border-dark);
  }

  :host .timeline.dark .timeline-marker.active {
    background: var(--timeline-marker-active-bg-dark);
    border-color: var(--timeline-marker-active-bg-dark);
    box-shadow: var(--timeline-marker-shadow-dark);
  }

  :host .timeline.dark .timeline-item:hover .timeline-marker.active {
    box-shadow: var(--timeline-marker-shadow-hover-dark);
  }

  :host .timeline.dark .timeline-loading,
  :host .timeline.dark .timeline-empty {
    color: var(--timeline-empty-color-dark);
  }

  /* 水平布局 */
  :host([orientation="horizontal"]) .timeline {
    display: flex;
    padding: 0 4px;
  }

  :host([orientation="horizontal"]) .timeline::before {
    left: 0;
    right: 0;
    top: 6px;
    bottom: auto;
    width: auto;
    height: 1px;
  }

  :host([orientation="horizontal"]) .timeline-item {
    flex: 1;
    padding-left: 0;
    padding-top: 16px;
    padding-bottom: 0;
    margin-right: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  :host([orientation="horizontal"]) .timeline-item:last-child {
    margin-right: 0;
  }

  :host([orientation="horizontal"]) .timeline-marker {
    left: 50%;
    top: 3px;
    transform: translateX(-50%);
  }

  :host([orientation="horizontal"]) .timeline-item:hover .timeline-marker {
    transform: translateX(-50%);
  }

  :host([orientation="horizontal"]) .timeline-content {
    padding: 0;
    margin-top: 0;
    width: 100%;
    text-align: center;
    align-items: center;
    justify-content: center;
  }

  :host([orientation="horizontal"]) .timeline-content-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  /* 交替布局 */
  :host([orientation="alternating"]) .timeline {
    position: relative;
    padding: 4px 0;
  }

  :host([orientation="alternating"]) .timeline::before {
    left: 50%;
    transform: translateX(-50%);
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--timeline-line-color);
  }

  :host([orientation="alternating"]) .timeline-item {
    position: relative;
    padding-left: 0;
    padding-right: 0;
    padding-bottom: 20px;
    display: flex;
    align-items: flex-start;
  }

  :host([orientation="alternating"]) .timeline-item:last-child {
    padding-bottom: 0;
  }

  :host([orientation="alternating"]) .timeline-marker {
    position: absolute;
    left: 50%;
    top: 3px;
    transform: translateX(-50%);
    z-index: 2;
  }

  :host([orientation="alternating"]) .timeline-item:hover .timeline-marker {
    transform: translateX(-50%);
  }

  :host([orientation="alternating"]) .timeline-item-right {
    flex-direction: row;
  }

  :host([orientation="alternating"]) .timeline-item-right .timeline-content {
    margin-left: calc(50% + 20px);
    margin-right: 0;
    width: calc(50% - 20px);
    max-width: 400px;
    padding: 0 14px 12px 14px;
    text-align: left;
  }

  :host([orientation="alternating"]) .timeline-item-right.has-image .timeline-content {
    padding: 0 12px 12px 12px;
  }

  /* 左侧内容（奇数索引，1, 3, 5...） */
  :host([orientation="alternating"]) .timeline-item-left {
    flex-direction: row-reverse;
  }

  :host([orientation="alternating"]) .timeline-item-left .timeline-content {
    margin-right: calc(50% + 20px);
    margin-left: 0;
    width: calc(50% - 20px);
    max-width: 400px;
    padding: 0 14px 12px 14px;
    text-align: right;
  }

  :host([orientation="alternating"]) .timeline-item-left.has-image .timeline-content {
    padding: 0 12px 12px 12px;
  }

  /* 交替布局下的图片和内容对齐 */
  :host([orientation="alternating"]) .timeline-item-right .timeline-content {
    justify-content: flex-start;
    flex-direction: row;
  }

  :host([orientation="alternating"]) .timeline-item-left .timeline-content {
    justify-content: flex-end;
    flex-direction: row-reverse;
  }

  :host([orientation="alternating"]) .timeline-item-left .timeline-content-inner {
    text-align: right;
  }

  /* 暗色主题下的交替布局 */
  :host([orientation="alternating"]) .timeline.dark .timeline::before {
    background: var(--timeline-line-color-dark);
  }

  /* 图片预览遮罩层 */
  .image-preview-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    cursor: zoom-out;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .image-preview-container {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .image-preview {
    max-width: 100%;
    max-height: 90vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
    animation: zoomIn 0.3s ease;
  }

  @keyframes zoomIn {
    from {
      transform: scale(0.8);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  .image-preview-close {
    position: absolute;
    top: -50px;
    right: 0;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;
    backdrop-filter: blur(10px);
  }

  .image-preview-close:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .image-preview-close svg {
    width: 24px;
    height: 24px;
  }
`;
function Lt() {
  const o = [
    "html.dark:not([data-color-scheme='light']):not(.light):not([class*='light'])",
    "html[class~='dark']:not([data-color-scheme='light']):not(.light):not([class*='light'])",
    "html[class*='dark']:not([data-color-scheme='light']):not(.light):not([class*='light'])",
    "html[data-color-scheme='dark']:not([data-color-scheme='light'])",
    "html[data-theme='dark']:not([data-theme='light'])",
    "html[theme='dark']:not([theme='light'])",
    "[data-color-scheme='dark']:not([data-color-scheme='light'])",
    "[data-theme='dark']:not([data-theme='light'])",
    "[theme='dark']:not([theme='light'])"
  ], e = document.documentElement, t = document.body;
  return o.some((i) => {
    try {
      return e.matches(i) || t.matches(i);
    } catch {
      return !1;
    }
  }) || e.classList.contains("dark") || e.getAttribute("data-theme") === "dark" || e.getAttribute("data-color-scheme") === "dark" || e.getAttribute("theme") === "dark";
}
function Ot(o) {
  const e = new MutationObserver(o);
  return e.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "data-color-scheme", "theme"]
  }), e.observe(document.body, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "data-color-scheme", "theme"]
  }), e;
}
function Nt() {
  return window.__TIMELINE_API_BASE__ || "/apis/api.timeline.xhhao.com/v1alpha1/timelines";
}
async function Ut(o) {
  if (!o)
    return [];
  const t = `${Nt()}?group=${encodeURIComponent(o)}`, n = await fetch(t);
  if (!n.ok)
    throw new Error(`Failed to fetch timelines: ${n.statusText}`);
  return ((await n.json()).items || []).map((r) => ({
    date: r.spec?.date,
    displayName: r.spec?.displayName,
    image: r.spec?.image,
    active: r.spec?.active || !1,
    relatedLinks: r.spec?.relatedLinks
  })).sort((r, l) => r.date ? l.date ? l.date.localeCompare(r.date) : -1 : 1);
}
function ke() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
let R = ke();
function Xe(o) {
  R = o;
}
const Ve = /[&<>"']/, Ht = new RegExp(Ve.source, "g"), Ge = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, Bt = new RegExp(Ge.source, "g"), Dt = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Ue = (o) => Dt[o];
function x(o, e) {
  if (e) {
    if (Ve.test(o))
      return o.replace(Ht, Ue);
  } else if (Ge.test(o))
    return o.replace(Bt, Ue);
  return o;
}
const jt = /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig;
function qt(o) {
  return o.replace(jt, (e, t) => (t = t.toLowerCase(), t === "colon" ? ":" : t.charAt(0) === "#" ? t.charAt(1) === "x" ? String.fromCharCode(parseInt(t.substring(2), 16)) : String.fromCharCode(+t.substring(1)) : ""));
}
const Zt = /(^|[^\[])\^/g;
function g(o, e) {
  let t = typeof o == "string" ? o : o.source;
  e = e || "";
  const n = {
    replace: (i, s) => {
      let r = typeof s == "string" ? s : s.source;
      return r = r.replace(Zt, "$1"), t = t.replace(i, r), n;
    },
    getRegex: () => new RegExp(t, e)
  };
  return n;
}
function He(o) {
  try {
    o = encodeURI(o).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return o;
}
const H = { exec: () => null };
function Be(o, e) {
  const t = o.replace(/\|/g, (s, r, l) => {
    let a = !1, p = r;
    for (; --p >= 0 && l[p] === "\\"; )
      a = !a;
    return a ? "|" : " |";
  }), n = t.split(/ \|/);
  let i = 0;
  if (n[0].trim() || n.shift(), n.length > 0 && !n[n.length - 1].trim() && n.pop(), e)
    if (n.length > e)
      n.splice(e);
    else
      for (; n.length < e; )
        n.push("");
  for (; i < n.length; i++)
    n[i] = n[i].trim().replace(/\\\|/g, "|");
  return n;
}
function F(o, e, t) {
  const n = o.length;
  if (n === 0)
    return "";
  let i = 0;
  for (; i < n && o.charAt(n - i - 1) === e; )
    i++;
  return o.slice(0, n - i);
}
function Qt(o, e) {
  if (o.indexOf(e[1]) === -1)
    return -1;
  let t = 0;
  for (let n = 0; n < o.length; n++)
    if (o[n] === "\\")
      n++;
    else if (o[n] === e[0])
      t++;
    else if (o[n] === e[1] && (t--, t < 0))
      return n;
  return -1;
}
function De(o, e, t, n) {
  const i = e.href, s = e.title ? x(e.title) : null, r = o[1].replace(/\\([\[\]])/g, "$1");
  if (o[0].charAt(0) !== "!") {
    n.state.inLink = !0;
    const l = {
      type: "link",
      raw: t,
      href: i,
      title: s,
      text: r,
      tokens: n.inlineTokens(r)
    };
    return n.state.inLink = !1, l;
  }
  return {
    type: "image",
    raw: t,
    href: i,
    title: s,
    text: x(r)
  };
}
function Ft(o, e) {
  const t = o.match(/^(\s+)(?:```)/);
  if (t === null)
    return e;
  const n = t[1];
  return e.split(`
`).map((i) => {
    const s = i.match(/^\s+/);
    if (s === null)
      return i;
    const [r] = s;
    return r.length >= n.length ? i.slice(n.length) : i;
  }).join(`
`);
}
class K {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || R;
  }
  space(e) {
    const t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0)
      return {
        type: "space",
        raw: t[0]
      };
  }
  code(e) {
    const t = this.rules.block.code.exec(e);
    if (t) {
      const n = t[0].replace(/^ {1,4}/gm, "");
      return {
        type: "code",
        raw: t[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? n : F(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], i = Ft(n, t[3] || "");
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: i
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (/#$/.test(n)) {
        const i = F(n, "#");
        (this.options.pedantic || !i || / $/.test(i)) && (n = i.trim());
      }
      return {
        type: "heading",
        raw: t[0],
        depth: t[1].length,
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  hr(e) {
    const t = this.rules.block.hr.exec(e);
    if (t)
      return {
        type: "hr",
        raw: t[0]
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = t[0].replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`);
      n = F(n.replace(/^ *>[ \t]?/gm, ""), `
`);
      const i = this.lexer.state.top;
      this.lexer.state.top = !0;
      const s = this.lexer.blockTokens(n);
      return this.lexer.state.top = i, {
        type: "blockquote",
        raw: t[0],
        tokens: s,
        text: n
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const i = n.length > 1, s = {
        type: "list",
        raw: "",
        ordered: i,
        start: i ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = i ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = i ? n : "[*+-]");
      const r = new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`);
      let l = "", a = "", p = !1;
      for (; e; ) {
        let c = !1;
        if (!(t = r.exec(e)) || this.rules.block.hr.test(e))
          break;
        l = t[0], e = e.substring(l.length);
        let h = t[2].split(`
`, 1)[0].replace(/^\t+/, (se) => " ".repeat(3 * se.length)), d = e.split(`
`, 1)[0], u = 0;
        this.options.pedantic ? (u = 2, a = h.trimStart()) : (u = t[2].search(/[^ ]/), u = u > 4 ? 1 : u, a = h.slice(u), u += t[1].length);
        let k = !1;
        if (!h && /^ *$/.test(d) && (l += d + `
`, e = e.substring(d.length + 1), c = !0), !c) {
          const se = new RegExp(`^ {0,${Math.min(3, u - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), _e = new RegExp(`^ {0,${Math.min(3, u - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), Ae = new RegExp(`^ {0,${Math.min(3, u - 1)}}(?:\`\`\`|~~~)`), Te = new RegExp(`^ {0,${Math.min(3, u - 1)}}#`);
          for (; e; ) {
            const oe = e.split(`
`, 1)[0];
            if (d = oe, this.options.pedantic && (d = d.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), Ae.test(d) || Te.test(d) || se.test(d) || _e.test(e))
              break;
            if (d.search(/[^ ]/) >= u || !d.trim())
              a += `
` + d.slice(u);
            else {
              if (k || h.search(/[^ ]/) >= 4 || Ae.test(h) || Te.test(h) || _e.test(h))
                break;
              a += `
` + d;
            }
            !k && !d.trim() && (k = !0), l += oe + `
`, e = e.substring(oe.length + 1), h = d.slice(u);
          }
        }
        s.loose || (p ? s.loose = !0 : /\n *\n *$/.test(l) && (p = !0));
        let b = null, A;
        this.options.gfm && (b = /^\[[ xX]\] /.exec(a), b && (A = b[0] !== "[ ] ", a = a.replace(/^\[[ xX]\] +/, ""))), s.items.push({
          type: "list_item",
          raw: l,
          task: !!b,
          checked: A,
          loose: !1,
          text: a,
          tokens: []
        }), s.raw += l;
      }
      s.items[s.items.length - 1].raw = l.trimEnd(), s.items[s.items.length - 1].text = a.trimEnd(), s.raw = s.raw.trimEnd();
      for (let c = 0; c < s.items.length; c++)
        if (this.lexer.state.top = !1, s.items[c].tokens = this.lexer.blockTokens(s.items[c].text, []), !s.loose) {
          const h = s.items[c].tokens.filter((u) => u.type === "space"), d = h.length > 0 && h.some((u) => /\n.*\n/.test(u.raw));
          s.loose = d;
        }
      if (s.loose)
        for (let c = 0; c < s.items.length; c++)
          s.items[c].loose = !0;
      return s;
    }
  }
  html(e) {
    const t = this.rules.block.html.exec(e);
    if (t)
      return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
  }
  def(e) {
    const t = this.rules.block.def.exec(e);
    if (t) {
      const n = t[1].toLowerCase().replace(/\s+/g, " "), i = t[2] ? t[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: i,
        title: s
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !/[:|]/.test(t[2]))
      return;
    const n = Be(t[1]), i = t[2].replace(/^\||\| *$/g, "").split("|"), s = t[3] && t[3].trim() ? t[3].replace(/\n[ \t]*$/, "").split(`
`) : [], r = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === i.length) {
      for (const l of i)
        /^ *-+: *$/.test(l) ? r.align.push("right") : /^ *:-+: *$/.test(l) ? r.align.push("center") : /^ *:-+ *$/.test(l) ? r.align.push("left") : r.align.push(null);
      for (const l of n)
        r.header.push({
          text: l,
          tokens: this.lexer.inline(l)
        });
      for (const l of s)
        r.rows.push(Be(l, r.header.length).map((a) => ({
          text: a,
          tokens: this.lexer.inline(a)
        })));
      return r;
    }
  }
  lheading(e) {
    const t = this.rules.block.lheading.exec(e);
    if (t)
      return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
  }
  paragraph(e) {
    const t = this.rules.block.paragraph.exec(e);
    if (t) {
      const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return {
        type: "paragraph",
        raw: t[0],
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  text(e) {
    const t = this.rules.block.text.exec(e);
    if (t)
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
  }
  escape(e) {
    const t = this.rules.inline.escape.exec(e);
    if (t)
      return {
        type: "escape",
        raw: t[0],
        text: x(t[1])
      };
  }
  tag(e) {
    const t = this.rules.inline.tag.exec(e);
    if (t)
      return !this.lexer.state.inLink && /^<a /i.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
  }
  link(e) {
    const t = this.rules.inline.link.exec(e);
    if (t) {
      const n = t[2].trim();
      if (!this.options.pedantic && /^</.test(n)) {
        if (!/>$/.test(n))
          return;
        const r = F(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = Qt(t[2], "()");
        if (r > -1) {
          const a = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
          t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, a).trim(), t[3] = "";
        }
      }
      let i = t[2], s = "";
      if (this.options.pedantic) {
        const r = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(i);
        r && (i = r[1], s = r[3]);
      } else
        s = t[3] ? t[3].slice(1, -1) : "";
      return i = i.trim(), /^</.test(i) && (this.options.pedantic && !/>$/.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), De(t, {
        href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
        title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const i = (n[2] || n[1]).replace(/\s+/g, " "), s = t[i.toLowerCase()];
      if (!s) {
        const r = n[0].charAt(0);
        return {
          type: "text",
          raw: r,
          text: r
        };
      }
      return De(n, s, n[0], this.lexer);
    }
  }
  emStrong(e, t, n = "") {
    let i = this.rules.inline.emStrongLDelim.exec(e);
    if (!i || i[3] && n.match(/[\p{L}\p{N}]/u))
      return;
    if (!(i[1] || i[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const r = [...i[0]].length - 1;
      let l, a, p = r, c = 0;
      const h = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (h.lastIndex = 0, t = t.slice(-1 * e.length + r); (i = h.exec(t)) != null; ) {
        if (l = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !l)
          continue;
        if (a = [...l].length, i[3] || i[4]) {
          p += a;
          continue;
        } else if ((i[5] || i[6]) && r % 3 && !((r + a) % 3)) {
          c += a;
          continue;
        }
        if (p -= a, p > 0)
          continue;
        a = Math.min(a, a + p + c);
        const d = [...i[0]][0].length, u = e.slice(0, r + i.index + d + a);
        if (Math.min(r, a) % 2) {
          const b = u.slice(1, -1);
          return {
            type: "em",
            raw: u,
            text: b,
            tokens: this.lexer.inlineTokens(b)
          };
        }
        const k = u.slice(2, -2);
        return {
          type: "strong",
          raw: u,
          text: k,
          tokens: this.lexer.inlineTokens(k)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(/\n/g, " ");
      const i = /[^ ]/.test(n), s = /^ /.test(n) && / $/.test(n);
      return i && s && (n = n.substring(1, n.length - 1)), n = x(n, !0), {
        type: "codespan",
        raw: t[0],
        text: n
      };
    }
  }
  br(e) {
    const t = this.rules.inline.br.exec(e);
    if (t)
      return {
        type: "br",
        raw: t[0]
      };
  }
  del(e) {
    const t = this.rules.inline.del.exec(e);
    if (t)
      return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
  }
  autolink(e) {
    const t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, i;
      return t[2] === "@" ? (n = x(t[1]), i = "mailto:" + n) : (n = x(t[1]), i = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: i,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  url(e) {
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let n, i;
      if (t[2] === "@")
        n = x(t[0]), i = "mailto:" + n;
      else {
        let s;
        do
          s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (s !== t[0]);
        n = x(t[0]), t[1] === "www." ? i = "http://" + t[0] : i = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: n,
        href: i,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  inlineText(e) {
    const t = this.rules.inline.text.exec(e);
    if (t) {
      let n;
      return this.lexer.state.inRawBlock ? n = t[0] : n = x(t[0]), {
        type: "text",
        raw: t[0],
        text: n
      };
    }
  }
}
const Wt = /^(?: *(?:\n|$))+/, Xt = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/, Vt = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Z = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Gt = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Je = /(?:[*+-]|\d{1,9}[.)])/, Ke = g(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, Je).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(), xe = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Jt = /^[^\n]+/, be = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Kt = g(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", be).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Yt = g(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Je).getRegex(), re = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", we = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, en = g("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", we).replace("tag", re).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Ye = g(xe).replace("hr", Z).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", re).getRegex(), tn = g(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Ye).getRegex(), $e = {
  blockquote: tn,
  code: Xt,
  def: Kt,
  fences: Vt,
  heading: Gt,
  hr: Z,
  html: en,
  lheading: Ke,
  list: Yt,
  newline: Wt,
  paragraph: Ye,
  table: H,
  text: Jt
}, je = g("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", Z).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", re).getRegex(), nn = {
  ...$e,
  table: je,
  paragraph: g(xe).replace("hr", Z).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", je).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", re).getRegex()
}, rn = {
  ...$e,
  html: g(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", we).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: H,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: g(xe).replace("hr", Z).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Ke).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, et = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, sn = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, tt = /^( {2,}|\\)\n(?!\s*$)/, on = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Q = "\\p{P}\\p{S}", ln = g(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, Q).getRegex(), an = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g, cn = g(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, Q).getRegex(), hn = g("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, Q).getRegex(), pn = g("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, Q).getRegex(), dn = g(/\\([punct])/, "gu").replace(/punct/g, Q).getRegex(), un = g(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), mn = g(we).replace("(?:-->|$)", "-->").getRegex(), gn = g("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", mn).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Y = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, fn = g(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", Y).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), nt = g(/^!?\[(label)\]\[(ref)\]/).replace("label", Y).replace("ref", be).getRegex(), it = g(/^!?\[(ref)\](?:\[\])?/).replace("ref", be).getRegex(), kn = g("reflink|nolink(?!\\()", "g").replace("reflink", nt).replace("nolink", it).getRegex(), ye = {
  _backpedal: H,
  // only used for GFM url
  anyPunctuation: dn,
  autolink: un,
  blockSkip: an,
  br: tt,
  code: sn,
  del: H,
  emStrongLDelim: cn,
  emStrongRDelimAst: hn,
  emStrongRDelimUnd: pn,
  escape: et,
  link: fn,
  nolink: it,
  punctuation: ln,
  reflink: nt,
  reflinkSearch: kn,
  tag: gn,
  text: on,
  url: H
}, xn = {
  ...ye,
  link: g(/^!?\[(label)\]\((.*?)\)/).replace("label", Y).getRegex(),
  reflink: g(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Y).getRegex()
}, ce = {
  ...ye,
  escape: g(et).replace("])", "~|])").getRegex(),
  url: g(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, bn = {
  ...ce,
  br: g(tt).replace("{2,}", "*").getRegex(),
  text: g(ce.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, W = {
  normal: $e,
  gfm: nn,
  pedantic: rn
}, O = {
  normal: ye,
  gfm: ce,
  breaks: bn,
  pedantic: xn
};
class w {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || R, this.options.tokenizer = this.options.tokenizer || new K(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const t = {
      block: W.normal,
      inline: O.normal
    };
    this.options.pedantic ? (t.block = W.pedantic, t.inline = O.pedantic) : this.options.gfm && (t.block = W.gfm, this.options.breaks ? t.inline = O.breaks : t.inline = O.gfm), this.tokenizer.rules = t;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: W,
      inline: O
    };
  }
  /**
   * Static Lex Method
   */
  static lex(e, t) {
    return new w(t).lex(e);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(e, t) {
    return new w(t).inlineTokens(e);
  }
  /**
   * Preprocessing
   */
  lex(e) {
    e = e.replace(/\r\n|\r/g, `
`), this.blockTokens(e, this.tokens);
    for (let t = 0; t < this.inlineQueue.length; t++) {
      const n = this.inlineQueue[t];
      this.inlineTokens(n.src, n.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t = []) {
    this.options.pedantic ? e = e.replace(/\t/g, "    ").replace(/^ +$/gm, "") : e = e.replace(/^( *)(\t+)/gm, (l, a, p) => a + "    ".repeat(p.length));
    let n, i, s, r;
    for (; e; )
      if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some((l) => (n = l.call({ lexer: this }, e, t)) ? (e = e.substring(n.raw.length), t.push(n), !0) : !1))) {
        if (n = this.tokenizer.space(e)) {
          e = e.substring(n.raw.length), n.raw.length === 1 && t.length > 0 ? t[t.length - 1].raw += `
` : t.push(n);
          continue;
        }
        if (n = this.tokenizer.code(e)) {
          e = e.substring(n.raw.length), i = t[t.length - 1], i && (i.type === "paragraph" || i.type === "text") ? (i.raw += `
` + n.raw, i.text += `
` + n.text, this.inlineQueue[this.inlineQueue.length - 1].src = i.text) : t.push(n);
          continue;
        }
        if (n = this.tokenizer.fences(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.heading(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.hr(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.blockquote(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.list(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.html(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.def(e)) {
          e = e.substring(n.raw.length), i = t[t.length - 1], i && (i.type === "paragraph" || i.type === "text") ? (i.raw += `
` + n.raw, i.text += `
` + n.raw, this.inlineQueue[this.inlineQueue.length - 1].src = i.text) : this.tokens.links[n.tag] || (this.tokens.links[n.tag] = {
            href: n.href,
            title: n.title
          });
          continue;
        }
        if (n = this.tokenizer.table(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.lheading(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (s = e, this.options.extensions && this.options.extensions.startBlock) {
          let l = 1 / 0;
          const a = e.slice(1);
          let p;
          this.options.extensions.startBlock.forEach((c) => {
            p = c.call({ lexer: this }, a), typeof p == "number" && p >= 0 && (l = Math.min(l, p));
          }), l < 1 / 0 && l >= 0 && (s = e.substring(0, l + 1));
        }
        if (this.state.top && (n = this.tokenizer.paragraph(s))) {
          i = t[t.length - 1], r && i.type === "paragraph" ? (i.raw += `
` + n.raw, i.text += `
` + n.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = i.text) : t.push(n), r = s.length !== e.length, e = e.substring(n.raw.length);
          continue;
        }
        if (n = this.tokenizer.text(e)) {
          e = e.substring(n.raw.length), i = t[t.length - 1], i && i.type === "text" ? (i.raw += `
` + n.raw, i.text += `
` + n.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = i.text) : t.push(n);
          continue;
        }
        if (e) {
          const l = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(l);
            break;
          } else
            throw new Error(l);
        }
      }
    return this.state.top = !0, t;
  }
  inline(e, t = []) {
    return this.inlineQueue.push({ src: e, tokens: t }), t;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(e, t = []) {
    let n, i, s, r = e, l, a, p;
    if (this.tokens.links) {
      const c = Object.keys(this.tokens.links);
      if (c.length > 0)
        for (; (l = this.tokenizer.rules.inline.reflinkSearch.exec(r)) != null; )
          c.includes(l[0].slice(l[0].lastIndexOf("[") + 1, -1)) && (r = r.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (l = this.tokenizer.rules.inline.blockSkip.exec(r)) != null; )
      r = r.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    for (; (l = this.tokenizer.rules.inline.anyPunctuation.exec(r)) != null; )
      r = r.slice(0, l.index) + "++" + r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; e; )
      if (a || (p = ""), a = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some((c) => (n = c.call({ lexer: this }, e, t)) ? (e = e.substring(n.raw.length), t.push(n), !0) : !1))) {
        if (n = this.tokenizer.escape(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.tag(e)) {
          e = e.substring(n.raw.length), i = t[t.length - 1], i && n.type === "text" && i.type === "text" ? (i.raw += n.raw, i.text += n.text) : t.push(n);
          continue;
        }
        if (n = this.tokenizer.link(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.reflink(e, this.tokens.links)) {
          e = e.substring(n.raw.length), i = t[t.length - 1], i && n.type === "text" && i.type === "text" ? (i.raw += n.raw, i.text += n.text) : t.push(n);
          continue;
        }
        if (n = this.tokenizer.emStrong(e, r, p)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.codespan(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.br(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.del(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (n = this.tokenizer.autolink(e)) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (!this.state.inLink && (n = this.tokenizer.url(e))) {
          e = e.substring(n.raw.length), t.push(n);
          continue;
        }
        if (s = e, this.options.extensions && this.options.extensions.startInline) {
          let c = 1 / 0;
          const h = e.slice(1);
          let d;
          this.options.extensions.startInline.forEach((u) => {
            d = u.call({ lexer: this }, h), typeof d == "number" && d >= 0 && (c = Math.min(c, d));
          }), c < 1 / 0 && c >= 0 && (s = e.substring(0, c + 1));
        }
        if (n = this.tokenizer.inlineText(s)) {
          e = e.substring(n.raw.length), n.raw.slice(-1) !== "_" && (p = n.raw.slice(-1)), a = !0, i = t[t.length - 1], i && i.type === "text" ? (i.raw += n.raw, i.text += n.text) : t.push(n);
          continue;
        }
        if (e) {
          const c = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(c);
            break;
          } else
            throw new Error(c);
        }
      }
    return t;
  }
}
class ee {
  options;
  constructor(e) {
    this.options = e || R;
  }
  code(e, t, n) {
    const i = (t || "").match(/^\S*/)?.[0];
    return e = e.replace(/\n$/, "") + `
`, i ? '<pre><code class="language-' + x(i) + '">' + (n ? e : x(e, !0)) + `</code></pre>
` : "<pre><code>" + (n ? e : x(e, !0)) + `</code></pre>
`;
  }
  blockquote(e) {
    return `<blockquote>
${e}</blockquote>
`;
  }
  html(e, t) {
    return e;
  }
  heading(e, t, n) {
    return `<h${t}>${e}</h${t}>
`;
  }
  hr() {
    return `<hr>
`;
  }
  list(e, t, n) {
    const i = t ? "ol" : "ul", s = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + i + s + `>
` + e + "</" + i + `>
`;
  }
  listitem(e, t, n) {
    return `<li>${e}</li>
`;
  }
  checkbox(e) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph(e) {
    return `<p>${e}</p>
`;
  }
  table(e, t) {
    return t && (t = `<tbody>${t}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + t + `</table>
`;
  }
  tablerow(e) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e, t) {
    const n = t.header ? "th" : "td";
    return (t.align ? `<${n} align="${t.align}">` : `<${n}>`) + e + `</${n}>
`;
  }
  /**
   * span level renderer
   */
  strong(e) {
    return `<strong>${e}</strong>`;
  }
  em(e) {
    return `<em>${e}</em>`;
  }
  codespan(e) {
    return `<code>${e}</code>`;
  }
  br() {
    return "<br>";
  }
  del(e) {
    return `<del>${e}</del>`;
  }
  link(e, t, n) {
    const i = He(e);
    if (i === null)
      return n;
    e = i;
    let s = '<a href="' + e + '"';
    return t && (s += ' title="' + t + '"'), s += ">" + n + "</a>", s;
  }
  image(e, t, n) {
    const i = He(e);
    if (i === null)
      return n;
    e = i;
    let s = `<img src="${e}" alt="${n}"`;
    return t && (s += ` title="${t}"`), s += ">", s;
  }
  text(e) {
    return e;
  }
}
class ve {
  // no need for block level renderers
  strong(e) {
    return e;
  }
  em(e) {
    return e;
  }
  codespan(e) {
    return e;
  }
  del(e) {
    return e;
  }
  html(e) {
    return e;
  }
  text(e) {
    return e;
  }
  link(e, t, n) {
    return "" + n;
  }
  image(e, t, n) {
    return "" + n;
  }
  br() {
    return "";
  }
}
class $ {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || R, this.options.renderer = this.options.renderer || new ee(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.textRenderer = new ve();
  }
  /**
   * Static Parse Method
   */
  static parse(e, t) {
    return new $(t).parse(e);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(e, t) {
    return new $(t).parseInline(e);
  }
  /**
   * Parse Loop
   */
  parse(e, t = !0) {
    let n = "";
    for (let i = 0; i < e.length; i++) {
      const s = e[i];
      if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[s.type]) {
        const r = s, l = this.options.extensions.renderers[r.type].call({ parser: this }, r);
        if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(r.type)) {
          n += l || "";
          continue;
        }
      }
      switch (s.type) {
        case "space":
          continue;
        case "hr": {
          n += this.renderer.hr();
          continue;
        }
        case "heading": {
          const r = s;
          n += this.renderer.heading(this.parseInline(r.tokens), r.depth, qt(this.parseInline(r.tokens, this.textRenderer)));
          continue;
        }
        case "code": {
          const r = s;
          n += this.renderer.code(r.text, r.lang, !!r.escaped);
          continue;
        }
        case "table": {
          const r = s;
          let l = "", a = "";
          for (let c = 0; c < r.header.length; c++)
            a += this.renderer.tablecell(this.parseInline(r.header[c].tokens), { header: !0, align: r.align[c] });
          l += this.renderer.tablerow(a);
          let p = "";
          for (let c = 0; c < r.rows.length; c++) {
            const h = r.rows[c];
            a = "";
            for (let d = 0; d < h.length; d++)
              a += this.renderer.tablecell(this.parseInline(h[d].tokens), { header: !1, align: r.align[d] });
            p += this.renderer.tablerow(a);
          }
          n += this.renderer.table(l, p);
          continue;
        }
        case "blockquote": {
          const r = s, l = this.parse(r.tokens);
          n += this.renderer.blockquote(l);
          continue;
        }
        case "list": {
          const r = s, l = r.ordered, a = r.start, p = r.loose;
          let c = "";
          for (let h = 0; h < r.items.length; h++) {
            const d = r.items[h], u = d.checked, k = d.task;
            let b = "";
            if (d.task) {
              const A = this.renderer.checkbox(!!u);
              p ? d.tokens.length > 0 && d.tokens[0].type === "paragraph" ? (d.tokens[0].text = A + " " + d.tokens[0].text, d.tokens[0].tokens && d.tokens[0].tokens.length > 0 && d.tokens[0].tokens[0].type === "text" && (d.tokens[0].tokens[0].text = A + " " + d.tokens[0].tokens[0].text)) : d.tokens.unshift({
                type: "text",
                text: A + " "
              }) : b += A + " ";
            }
            b += this.parse(d.tokens, p), c += this.renderer.listitem(b, k, !!u);
          }
          n += this.renderer.list(c, l, a);
          continue;
        }
        case "html": {
          const r = s;
          n += this.renderer.html(r.text, r.block);
          continue;
        }
        case "paragraph": {
          const r = s;
          n += this.renderer.paragraph(this.parseInline(r.tokens));
          continue;
        }
        case "text": {
          let r = s, l = r.tokens ? this.parseInline(r.tokens) : r.text;
          for (; i + 1 < e.length && e[i + 1].type === "text"; )
            r = e[++i], l += `
` + (r.tokens ? this.parseInline(r.tokens) : r.text);
          n += t ? this.renderer.paragraph(l) : l;
          continue;
        }
        default: {
          const r = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent)
            return console.error(r), "";
          throw new Error(r);
        }
      }
    }
    return n;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(e, t) {
    t = t || this.renderer;
    let n = "";
    for (let i = 0; i < e.length; i++) {
      const s = e[i];
      if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[s.type]) {
        const r = this.options.extensions.renderers[s.type].call({ parser: this }, s);
        if (r !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
          n += r || "";
          continue;
        }
      }
      switch (s.type) {
        case "escape": {
          const r = s;
          n += t.text(r.text);
          break;
        }
        case "html": {
          const r = s;
          n += t.html(r.text);
          break;
        }
        case "link": {
          const r = s;
          n += t.link(r.href, r.title, this.parseInline(r.tokens, t));
          break;
        }
        case "image": {
          const r = s;
          n += t.image(r.href, r.title, r.text);
          break;
        }
        case "strong": {
          const r = s;
          n += t.strong(this.parseInline(r.tokens, t));
          break;
        }
        case "em": {
          const r = s;
          n += t.em(this.parseInline(r.tokens, t));
          break;
        }
        case "codespan": {
          const r = s;
          n += t.codespan(r.text);
          break;
        }
        case "br": {
          n += t.br();
          break;
        }
        case "del": {
          const r = s;
          n += t.del(this.parseInline(r.tokens, t));
          break;
        }
        case "text": {
          const r = s;
          n += t.text(r.text);
          break;
        }
        default: {
          const r = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent)
            return console.error(r), "";
          throw new Error(r);
        }
      }
    }
    return n;
  }
}
class V {
  options;
  constructor(e) {
    this.options = e || R;
  }
  static passThroughHooks = /* @__PURE__ */ new Set([
    "preprocess",
    "postprocess",
    "processAllTokens"
  ]);
  /**
   * Process markdown before marked
   */
  preprocess(e) {
    return e;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(e) {
    return e;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(e) {
    return e;
  }
}
class wn {
  defaults = ke();
  options = this.setOptions;
  parse = this.#e(w.lex, $.parse);
  parseInline = this.#e(w.lexInline, $.parseInline);
  Parser = $;
  Renderer = ee;
  TextRenderer = ve;
  Lexer = w;
  Tokenizer = K;
  Hooks = V;
  constructor(...e) {
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    let n = [];
    for (const i of e)
      switch (n = n.concat(t.call(this, i)), i.type) {
        case "table": {
          const s = i;
          for (const r of s.header)
            n = n.concat(this.walkTokens(r.tokens, t));
          for (const r of s.rows)
            for (const l of r)
              n = n.concat(this.walkTokens(l.tokens, t));
          break;
        }
        case "list": {
          const s = i;
          n = n.concat(this.walkTokens(s.items, t));
          break;
        }
        default: {
          const s = i;
          this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach((r) => {
            const l = s[r].flat(1 / 0);
            n = n.concat(this.walkTokens(l, t));
          }) : s.tokens && (n = n.concat(this.walkTokens(s.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const i = { ...n };
      if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach((s) => {
        if (!s.name)
          throw new Error("extension name required");
        if ("renderer" in s) {
          const r = t.renderers[s.name];
          r ? t.renderers[s.name] = function(...l) {
            let a = s.renderer.apply(this, l);
            return a === !1 && (a = r.apply(this, l)), a;
          } : t.renderers[s.name] = s.renderer;
        }
        if ("tokenizer" in s) {
          if (!s.level || s.level !== "block" && s.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const r = t[s.level];
          r ? r.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
        }
        "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
      }), i.extensions = t), n.renderer) {
        const s = this.defaults.renderer || new ee(this.defaults);
        for (const r in n.renderer) {
          if (!(r in s))
            throw new Error(`renderer '${r}' does not exist`);
          if (r === "options")
            continue;
          const l = r, a = n.renderer[l], p = s[l];
          s[l] = (...c) => {
            let h = a.apply(s, c);
            return h === !1 && (h = p.apply(s, c)), h || "";
          };
        }
        i.renderer = s;
      }
      if (n.tokenizer) {
        const s = this.defaults.tokenizer || new K(this.defaults);
        for (const r in n.tokenizer) {
          if (!(r in s))
            throw new Error(`tokenizer '${r}' does not exist`);
          if (["options", "rules", "lexer"].includes(r))
            continue;
          const l = r, a = n.tokenizer[l], p = s[l];
          s[l] = (...c) => {
            let h = a.apply(s, c);
            return h === !1 && (h = p.apply(s, c)), h;
          };
        }
        i.tokenizer = s;
      }
      if (n.hooks) {
        const s = this.defaults.hooks || new V();
        for (const r in n.hooks) {
          if (!(r in s))
            throw new Error(`hook '${r}' does not exist`);
          if (r === "options")
            continue;
          const l = r, a = n.hooks[l], p = s[l];
          V.passThroughHooks.has(r) ? s[l] = (c) => {
            if (this.defaults.async)
              return Promise.resolve(a.call(s, c)).then((d) => p.call(s, d));
            const h = a.call(s, c);
            return p.call(s, h);
          } : s[l] = (...c) => {
            let h = a.apply(s, c);
            return h === !1 && (h = p.apply(s, c)), h;
          };
        }
        i.hooks = s;
      }
      if (n.walkTokens) {
        const s = this.defaults.walkTokens, r = n.walkTokens;
        i.walkTokens = function(l) {
          let a = [];
          return a.push(r.call(this, l)), s && (a = a.concat(s.call(this, l))), a;
        };
      }
      this.defaults = { ...this.defaults, ...i };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return w.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return $.parse(e, t ?? this.defaults);
  }
  #e(e, t) {
    return (n, i) => {
      const s = { ...i }, r = { ...this.defaults, ...s };
      this.defaults.async === !0 && s.async === !1 && (r.silent || console.warn("marked(): The async option was set to true by an extension. The async: false option sent to parse will be ignored."), r.async = !0);
      const l = this.#t(!!r.silent, !!r.async);
      if (typeof n > "u" || n === null)
        return l(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return l(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      if (r.hooks && (r.hooks.options = r), r.async)
        return Promise.resolve(r.hooks ? r.hooks.preprocess(n) : n).then((a) => e(a, r)).then((a) => r.hooks ? r.hooks.processAllTokens(a) : a).then((a) => r.walkTokens ? Promise.all(this.walkTokens(a, r.walkTokens)).then(() => a) : a).then((a) => t(a, r)).then((a) => r.hooks ? r.hooks.postprocess(a) : a).catch(l);
      try {
        r.hooks && (n = r.hooks.preprocess(n));
        let a = e(n, r);
        r.hooks && (a = r.hooks.processAllTokens(a)), r.walkTokens && this.walkTokens(a, r.walkTokens);
        let p = t(a, r);
        return r.hooks && (p = r.hooks.postprocess(p)), p;
      } catch (a) {
        return l(a);
      }
    };
  }
  #t(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const i = "<p>An error occurred:</p><pre>" + x(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(i) : i;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}
const C = new wn();
function m(o, e) {
  return C.parse(o, e);
}
m.options = m.setOptions = function(o) {
  return C.setOptions(o), m.defaults = C.defaults, Xe(m.defaults), m;
};
m.getDefaults = ke;
m.defaults = R;
m.use = function(...o) {
  return C.use(...o), m.defaults = C.defaults, Xe(m.defaults), m;
};
m.walkTokens = function(o, e) {
  return C.walkTokens(o, e);
};
m.parseInline = C.parseInline;
m.Parser = $;
m.parser = $.parse;
m.Renderer = ee;
m.TextRenderer = ve;
m.Lexer = w;
m.lexer = w.lex;
m.Tokenizer = K;
m.Hooks = V;
m.parse = m;
m.options;
m.setOptions;
m.use;
m.walkTokens;
m.parseInline;
$.parse;
w.lex;
var $n = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, P = (o, e, t, n) => {
  for (var i = n > 1 ? void 0 : n ? yn(e, t) : e, s = o.length - 1, r; s >= 0; s--)
    (r = o[s]) && (i = (n ? r(e, t, i) : r(i)) || i);
  return n && i && $n(e, t, i), i;
};
m.use({
  async: !1,
  breaks: !0,
  gfm: !0
});
let v = class extends U {
  constructor() {
    super(...arguments), this.groupName = "", this.orientation = "vertical", this.items = [], this.isLoading = !1, this.isDark = !1, this.previewImage = null;
  }
  connectedCallback() {
    super.connectedCallback(), this.detectTheme(), this.observeTheme(), this.groupName && this.fetchTimelines();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.themeObserver && this.themeObserver.disconnect();
  }
  updated(o) {
    super.updated(o), o.has("groupName") && this.groupName && this.fetchTimelines(), this.addMarkdownImageListeners();
  }
  detectTheme() {
    this.isDark = Lt();
  }
  observeTheme() {
    this.themeObserver = Ot(() => {
      this.detectTheme();
    });
  }
  parseMarkdown(o) {
    if (!o) return "";
    try {
      const e = m.parse(o, { async: !1 });
      return typeof e == "string" ? e : o;
    } catch (e) {
      return console.error("Error parsing markdown:", e), o;
    }
  }
  handleImageClick(o) {
    this.previewImage = o;
  }
  addMarkdownImageListeners() {
    this.shadowRoot?.querySelectorAll(".markdown-content img")?.forEach((e) => {
      e.onclick = (t) => {
        t.preventDefault();
        const n = t.target;
        this.handleImageClick(n.src);
      };
    });
  }
  handleClosePreview(o) {
    o && o.stopPropagation(), this.previewImage = null;
  }
  async fetchTimelines() {
    if (this.groupName) {
      this.isLoading = !0;
      try {
        this.items = await Ut(this.groupName);
      } catch (o) {
        console.error("Error fetching timelines:", o), this.items = [];
      } finally {
        this.isLoading = !1;
      }
    }
  }
  render() {
    return this.isLoading ? y`
        <div class="timeline-loading">加载中...</div>
      ` : this.items.length === 0 ? y`
        <div class="timeline-empty">暂无时间轴数据</div>
      ` : (this.orientation && this.setAttribute("orientation", this.orientation), y`
      <div class="timeline ${this.isDark ? "dark" : ""}">
        ${this.items.map(
      (o, e) => {
        const t = this.orientation === "alternating", n = e % 2 === 0, i = t ? n ? "timeline-item-right" : "timeline-item-left" : "", s = o.displayName ? this.parseMarkdown(o.displayName) : "";
        return y`
            <div class="timeline-item ${o.image ? "has-image" : ""} ${i}">
              <div class="timeline-marker ${o.active ? "active" : ""}"></div>
              <div class="timeline-content">
                ${o.image ? y`
                  <div class="timeline-image-wrapper" @click="${() => this.handleImageClick(o.image)}">
                    <img src="${o.image}" alt="${o.displayName || ""}" class="timeline-image" />
                  </div>
                ` : ""}
                <div class="timeline-content-inner">
                  ${o.date ? y`<div class="timeline-date">${o.date}</div>` : ""}
                  ${s ? y`<div class="timeline-title markdown-content">${Ct(s)}</div>` : ""}
                  ${o.relatedLinks ? y`
                    <div class="timeline-link">
                      <a href="${o.relatedLinks}" target="_blank" rel="noopener noreferrer">查看关联</a>
                    </div>
                  ` : ""}
                </div>
              </div>
            </div>
          `;
      }
    )}
      </div>
      
      ${this.previewImage ? y`
        <div class="image-preview-overlay" @click="${this.handleClosePreview}">
          <div class="image-preview-container" @click="${(o) => o.stopPropagation()}">
            <img src="${this.previewImage}" alt="预览" class="image-preview" />
            <button class="image-preview-close" @click="${this.handleClosePreview}" aria-label="关闭">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      ` : ""}
    `);
  }
};
v.styles = Mt;
P([
  fe({ type: String, attribute: "group-name" })
], v.prototype, "groupName", 2);
P([
  fe({ type: String })
], v.prototype, "orientation", 2);
P([
  ie()
], v.prototype, "items", 2);
P([
  ie()
], v.prototype, "isLoading", 2);
P([
  ie()
], v.prototype, "isDark", 2);
P([
  ie()
], v.prototype, "previewImage", 2);
v = P([
  Rt("timeline-view")
], v);
export {
  v as Timeline
};
