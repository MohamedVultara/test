import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-7PG2M7Q7.js";
import {
  VendorService
} from "./chunk-ZTXHIS4X.js";
import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import "./chunk-JGCNTYD6.js";
import {
  TranslateModule,
  TranslatePipe
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/vendor/pages/vendor-pages.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function VendorPagesComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "input", 8);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function VendorPagesComponent_Conditional_10_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newPageTitle, $event) || (ctx_r1.newPageTitle = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 9);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function VendorPagesComponent_Conditional_10_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newPageDesc, $event) || (ctx_r1.newPageDesc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 10)(6, "button", 11);
    \u0275\u0275listener("click", function VendorPagesComponent_Conditional_10_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createPage());
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 12);
    \u0275\u0275listener("click", function VendorPagesComponent_Conditional_10_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCreateForm.set(false));
    });
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newPageTitle);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(2, 6, "vendor.page_title"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newPageDesc);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(4, 8, "vendor.page_desc"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 10, "common.save"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 12, "common.cancel"), " ");
  }
}
function VendorPagesComponent_For_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r4.description);
  }
}
function VendorPagesComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 13)(2, "div")(3, "h3", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, VendorPagesComponent_For_12_Conditional_5_Template, 2, 1, "p", 15);
    \u0275\u0275elementStart(6, "p", 16);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 17)(10, "button", 18);
    \u0275\u0275listener("click", function VendorPagesComponent_For_12_Template_button_click_10_listener() {
      const page_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePageActive(page_r4));
    });
    \u0275\u0275elementStart(11, "span", 19);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 20);
    \u0275\u0275listener("click", function VendorPagesComponent_For_12_Template_button_click_13_listener() {
      const page_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePage(page_r4.id));
    });
    \u0275\u0275elementStart(14, "span", 21);
    \u0275\u0275text(15, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const page_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(page_r4.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(5, page_r4.description ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (page_r4.products == null ? null : page_r4.products.length) || 0, " ", \u0275\u0275pipeBind1(8, 9, "vendor.products"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-green-500", page_r4.is_active)("text-gray-400", !page_r4.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r4.is_active ? "visibility" : "visibility_off", " ");
  }
}
function VendorPagesComponent_ForEmpty_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 22);
    \u0275\u0275text(2, "auto_stories");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "vendor.no_pages"));
  }
}
var VendorPagesComponent = class _VendorPagesComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.vendorService = inject(VendorService);
    this.pages = signal([]);
    this.showCreateForm = signal(false);
    this.newPageTitle = "";
    this.newPageDesc = "";
    this.vendorId = "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const vp = yield this.vendorService.getVendorProfile(profile.id);
        if (vp) {
          this.vendorId = vp.id;
          yield this.loadPages();
        }
      }
    });
  }
  loadPages() {
    return __async(this, null, function* () {
      const data = yield this.vendorService.getPages(this.vendorId);
      this.pages.set(data);
    });
  }
  createPage() {
    return __async(this, null, function* () {
      if (!this.newPageTitle.trim())
        return;
      yield this.vendorService.createPage(this.vendorId, this.newPageTitle, this.newPageDesc || void 0);
      this.newPageTitle = "";
      this.newPageDesc = "";
      this.showCreateForm.set(false);
      yield this.loadPages();
    });
  }
  togglePageActive(page) {
    return __async(this, null, function* () {
      yield this.vendorService.updatePage(page.id, {
        is_active: !page.is_active
      });
      yield this.loadPages();
    });
  }
  deletePage(pageId) {
    return __async(this, null, function* () {
      yield this.vendorService.deletePage(pageId);
      yield this.loadPages();
    });
  }
  static {
    this.\u0275fac = function VendorPagesComponent_Factory(t) {
      return new (t || _VendorPagesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorPagesComponent, selectors: [["app-vendor-pages"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 8, consts: [[1, "space-y-4"], [1, "flex", "items-center", "justify-between"], [1, "text-lg", "font-bold"], [1, "ws-btn", "ws-btn--primary", "text-sm", 3, "click"], [1, "material-icons", "text-base", "mr-1"], [1, "ws-card", "p-4", "space-y-3"], [1, "ws-card", "p-4"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], ["type", "text", 1, "ws-input", 3, "ngModelChange", "ngModel", "placeholder"], [1, "ws-input", "min-h-[80px]", 3, "ngModelChange", "ngModel", "placeholder"], [1, "flex", "gap-2"], [1, "ws-btn", "ws-btn--primary", "flex-1", 3, "click"], [1, "ws-btn", "ws-btn--subtle", "flex-1", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "font-semibold"], [1, "text-sm", "text-[var(--ws-text-2)]", "mt-1"], [1, "text-xs", "text-[var(--ws-text-3)]", "mt-2"], [1, "flex", "gap-1"], [1, "p-1.5", "rounded-lg", "hover:bg-black/5", 3, "click"], [1, "material-icons", "text-base"], [1, "p-1.5", "rounded-lg", "hover:bg-red-50", 3, "click"], [1, "material-icons", "text-base", "text-red-500"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function VendorPagesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 3);
        \u0275\u0275listener("click", function VendorPagesComponent_Template_button_click_5_listener() {
          return ctx.showCreateForm.set(true);
        });
        \u0275\u0275elementStart(6, "span", 4);
        \u0275\u0275text(7, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, VendorPagesComponent_Conditional_10_Template, 12, 14, "div", 5);
        \u0275\u0275repeaterCreate(11, VendorPagesComponent_For_12_Template, 16, 11, "div", 6, _forTrack0, false, VendorPagesComponent_ForEmpty_13_Template, 6, 3, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "vendor.my_pages"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, "vendor.new_page"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(10, ctx.showCreateForm() ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.pages());
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslateModule, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorPagesComponent, { className: "VendorPagesComponent", filePath: "src/app/features/vendor/pages/vendor-pages.component.ts", lineNumber: 84 });
})();
export {
  VendorPagesComponent
};
//# sourceMappingURL=chunk-5D5JV6MD.js.map
