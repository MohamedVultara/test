import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
import {
  RouterLink
} from "./chunk-JGCNTYD6.js";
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
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/wholesaler/vendor-list/vendor-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/wholesaler/vendors", a0];
function VendorListComponent_For_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 7);
  }
  if (rf & 2) {
    const vendor_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", vendor_r1.logo_url, \u0275\u0275sanitizeUrl);
  }
}
function VendorListComponent_For_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2, "factory");
    \u0275\u0275elementEnd()();
  }
}
function VendorListComponent_For_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10)(1, "span", 18);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vendor_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", vendor_r1.city, " ");
  }
}
function VendorListComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 5);
    \u0275\u0275template(1, VendorListComponent_For_10_Conditional_1_Template, 1, 1, "img", 7)(2, VendorListComponent_For_10_Conditional_2_Template, 3, 0);
    \u0275\u0275elementStart(3, "div", 8)(4, "h3", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, VendorListComponent_For_10_Conditional_6_Template, 4, 1, "p", 10);
    \u0275\u0275elementStart(7, "div", 11)(8, "span", 12);
    \u0275\u0275text(9, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 13);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "span", 15);
    \u0275\u0275text(15, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const vendor_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c0, vendor_r1.id));
    \u0275\u0275advance();
    \u0275\u0275conditional(1, vendor_r1.logo_url ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(vendor_r1.factory_name);
    \u0275\u0275advance();
    \u0275\u0275conditional(6, vendor_r1.city ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(vendor_r1.rating.toFixed(1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", vendor_r1.total_reviews, ")");
  }
}
function VendorListComponent_ForEmpty_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 19);
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "wholesaler.no_vendors"));
  }
}
var VendorListComponent = class _VendorListComponent {
  constructor() {
    this.wholesalerService = inject(WholesalerService);
    this.vendors = signal([]);
    this.filteredVendors = signal([]);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const data = yield this.wholesalerService.getVerifiedVendors();
      this.vendors.set(data);
      this.filteredVendors.set(data);
    });
  }
  onSearch(event) {
    const query = event.target.value.toLowerCase();
    if (!query) {
      this.filteredVendors.set(this.vendors());
    } else {
      this.filteredVendors.set(this.vendors().filter((v) => v.factory_name.toLowerCase().includes(query) || (v.city?.toLowerCase().includes(query) ?? false)));
    }
  }
  static {
    this.\u0275fac = function VendorListComponent_Factory(t) {
      return new (t || _VendorListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorListComponent, selectors: [["app-vendor-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 7, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "relative"], [1, "material-icons", "absolute", "left-3", "top-1/2", "-translate-y-1/2", "text-[var(--ws-text-4)]", "text-lg"], ["type", "text", 1, "ws-input", "pl-10", 3, "input", "placeholder"], [1, "ws-card", "p-4", "flex", "gap-3", "ws-tap", "block", 3, "routerLink"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], ["alt", "", 1, "w-14", "h-14", "rounded-xl", "object-cover", "flex-shrink-0", 3, "src"], [1, "flex-1", "min-w-0"], [1, "font-semibold", "text-sm", "truncate"], [1, "text-xs", "text-[var(--ws-text-3)]", "flex", "items-center", "gap-0.5", "mt-0.5"], [1, "flex", "items-center", "gap-1", "mt-1"], [1, "material-icons", "text-yellow-400", "text-sm"], [1, "text-xs", "font-medium"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "material-icons", "text-[var(--ws-text-4)]"], [1, "w-14", "h-14", "rounded-xl", "bg-gradient-to-br", "from-blue-50", "to-indigo-50", "flex", "items-center", "justify-center", "flex-shrink-0"], [1, "material-icons", "text-blue-400"], [1, "material-icons", "text-[0.75rem]"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function VendorListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2)(5, "span", 3);
        \u0275\u0275text(6, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "input", 4);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275listener("input", function VendorListComponent_Template_input_input_7_listener($event) {
          return ctx.onSearch($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275repeaterCreate(9, VendorListComponent_For_10_Template, 16, 8, "a", 5, _forTrack0, false, VendorListComponent_ForEmpty_11_Template, 6, 3, "div", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "wholesaler.browse_vendors"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 5, "wholesaler.search_vendors"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filteredVendors());
      }
    }, dependencies: [RouterLink, TranslateModule, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorListComponent, { className: "VendorListComponent", filePath: "src/app/features/wholesaler/vendor-list/vendor-list.component.ts", lineNumber: 68 });
})();
export {
  VendorListComponent
};
//# sourceMappingURL=chunk-H7CFO6IQ.js.map
