import {
  LanguageService
} from "./chunk-BX7CPDT7.js";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-2Z6RCTZX.js";

// src/app/shared/components/wasla-logo/wasla-logo.component.ts
var WaslaLogoComponent = class _WaslaLogoComponent {
  static {
    this.\u0275fac = function WaslaLogoComponent_Factory(t) {
      return new (t || _WaslaLogoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WaslaLogoComponent, selectors: [["app-wasla-logo"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 0, consts: [[1, "flex", "items-center", "gap-2"], [1, "w-8", "h-8", "rounded-lg", "bg-gradient-to-br", "from-blue-600", "to-indigo-600", "flex", "items-center", "justify-center"], [1, "text-white", "font-bold", "text-sm"], [1, "font-bold", "text-lg", "tracking-tight", "text-gray-900"]], template: function WaslaLogoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
        \u0275\u0275text(3, "W");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "span", 3);
        \u0275\u0275text(5, "Wasla");
        \u0275\u0275elementEnd()();
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WaslaLogoComponent, { className: "WaslaLogoComponent", filePath: "src/app/shared/components/wasla-logo/wasla-logo.component.ts", lineNumber: 17 });
})();

// src/app/shared/components/language-switcher/language-switcher.component.ts
var LanguageSwitcherComponent = class _LanguageSwitcherComponent {
  constructor() {
    this.langService = inject(LanguageService);
  }
  static {
    this.\u0275fac = function LanguageSwitcherComponent_Factory(t) {
      return new (t || _LanguageSwitcherComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LanguageSwitcherComponent, selectors: [["app-language-switcher"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 1, consts: [[1, "ws-btn", "ws-btn--subtle", "text-xs", "gap-1", 3, "click"], [1, "material-icons", "text-base"]], template: function LanguageSwitcherComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "button", 0);
        \u0275\u0275listener("click", function LanguageSwitcherComponent_Template_button_click_0_listener() {
          return ctx.langService.toggle();
        });
        \u0275\u0275elementStart(1, "span", 1);
        \u0275\u0275text(2, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.langService.currentLang() === "ar" ? "EN" : "\u0639\u0631\u0628\u064A", " ");
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LanguageSwitcherComponent, { className: "LanguageSwitcherComponent", filePath: "src/app/shared/components/language-switcher/language-switcher.component.ts", lineNumber: 17 });
})();

export {
  WaslaLogoComponent,
  LanguageSwitcherComponent
};
//# sourceMappingURL=chunk-URQP3FA2.js.map
