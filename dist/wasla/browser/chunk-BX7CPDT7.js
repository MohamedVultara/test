import {
  TranslateService
} from "./chunk-2Z64JD4T.js";
import {
  DOCUMENT,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-2Z6RCTZX.js";

// src/app/core/services/language.service.ts
var LanguageService = class _LanguageService {
  constructor() {
    this.translate = inject(TranslateService);
    this.doc = inject(DOCUMENT);
    this.currentLang = signal("ar");
  }
  init() {
    const saved = localStorage.getItem("ws-lang");
    const lang = saved || "ar";
    this.setLanguage(lang);
  }
  setLanguage(lang) {
    this.currentLang.set(lang);
    this.translate.use(lang);
    localStorage.setItem("ws-lang", lang);
    const html = this.doc.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }
  toggle() {
    const next = this.currentLang() === "ar" ? "en" : "ar";
    this.setLanguage(next);
  }
  static {
    this.\u0275fac = function LanguageService_Factory(t) {
      return new (t || _LanguageService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LanguageService, factory: _LanguageService.\u0275fac, providedIn: "root" });
  }
};

export {
  LanguageService
};
//# sourceMappingURL=chunk-BX7CPDT7.js.map
