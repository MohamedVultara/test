import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
import {
  ActivatedRoute
} from "./chunk-JGCNTYD6.js";
import {
  TranslateModule,
  TranslatePipe
} from "./chunk-2Z64JD4T.js";
import {
  DecimalPipe,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/wholesaler/vendor-detail/vendor-detail.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function VendorDetailComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.vendor().logo_url, \u0275\u0275sanitizeUrl);
  }
}
function VendorDetailComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "span", 16);
    \u0275\u0275text(2, "factory");
    \u0275\u0275elementEnd()();
  }
}
function VendorDetailComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6)(1, "span", 17);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.vendor().city, " ");
  }
}
function VendorDetailComponent_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.vendor().description);
  }
}
function VendorDetailComponent_Conditional_1_For_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 19);
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", product_r3.image_url, \u0275\u0275sanitizeUrl);
  }
}
function VendorDetailComponent_Conditional_1_For_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "span", 33);
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd()();
  }
}
function VendorDetailComponent_Conditional_1_For_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r3.description);
  }
}
function VendorDetailComponent_Conditional_1_For_21_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, "product.min"), ": ", product_r3.min_order_amount, "");
  }
}
function VendorDetailComponent_Conditional_1_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 18);
    \u0275\u0275template(2, VendorDetailComponent_Conditional_1_For_21_Conditional_2_Template, 1, 1, "img", 19)(3, VendorDetailComponent_Conditional_1_For_21_Conditional_3_Template, 3, 0);
    \u0275\u0275elementStart(4, "div", 20)(5, "h3", 21);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, VendorDetailComponent_Conditional_1_For_21_Conditional_7_Template, 2, 1, "p", 22);
    \u0275\u0275elementStart(8, "p", 23);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 24)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, VendorDetailComponent_Conditional_1_For_21_Conditional_16_Template, 3, 4, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 25)(18, "div", 26)(19, "button", 27);
    \u0275\u0275listener("click", function VendorDetailComponent_Conditional_1_For_21_Template_button_click_19_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.decreaseQty(product_r3.id));
    });
    \u0275\u0275elementStart(20, "span", 28);
    \u0275\u0275text(21, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "span", 29);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 27);
    \u0275\u0275listener("click", function VendorDetailComponent_Conditional_1_For_21_Template_button_click_24_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.increaseQty(product_r3.id));
    });
    \u0275\u0275elementStart(25, "span", 28);
    \u0275\u0275text(26, "add");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "button", 30);
    \u0275\u0275listener("click", function VendorDetailComponent_Conditional_1_For_21_Template_button_click_27_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.addToCart(product_r3));
    });
    \u0275\u0275elementStart(28, "span", 31);
    \u0275\u0275text(29, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, product_r3.image_url ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(product_r3.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(7, product_r3.description ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(10, 11, product_r3.price, "1.0-0"), " ", \u0275\u0275pipeBind1(11, 14, "common.currency"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(15, 16, "product.stock"), ": ", product_r3.available_amount, "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(16, product_r3.min_order_amount ? 16 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.getQty(product_r3.id));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.getQty(product_r3.id) === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 18, "wholesaler.add_to_cart"), " ");
  }
}
function VendorDetailComponent_Conditional_1_ForEmpty_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 34);
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "wholesaler.no_products"));
  }
}
function VendorDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "div", 2);
    \u0275\u0275elementStart(2, "div", 3);
    \u0275\u0275template(3, VendorDetailComponent_Conditional_1_Conditional_3_Template, 1, 1, "img", 4)(4, VendorDetailComponent_Conditional_1_Conditional_4_Template, 3, 0);
    \u0275\u0275elementStart(5, "div")(6, "h1", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, VendorDetailComponent_Conditional_1_Conditional_8_Template, 4, 1, "p", 6);
    \u0275\u0275elementStart(9, "div", 7)(10, "span", 8);
    \u0275\u0275text(11, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 9);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 10);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(16, VendorDetailComponent_Conditional_1_Conditional_16_Template, 2, 1, "p", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "h2", 12);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(20, VendorDetailComponent_Conditional_1_For_21_Template, 32, 20, "div", 13, _forTrack0, false, VendorDetailComponent_Conditional_1_ForEmpty_22_Template, 6, 3, "div", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(3, ctx_r0.vendor().logo_url ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.vendor().factory_name);
    \u0275\u0275advance();
    \u0275\u0275conditional(8, ctx_r0.vendor().city ? 8 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.vendor().rating.toFixed(1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r0.vendor().total_reviews, ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(16, ctx_r0.vendor().description ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 8, "wholesaler.available_products"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.products());
  }
}
function VendorDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 36)(1, "div", 37)(2, "div", 37);
  }
}
var VendorDetailComponent = class _VendorDetailComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.wholesalerService = inject(WholesalerService);
    this.vendor = signal(null);
    this.products = signal([]);
    this.quantities = {};
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const vendorId = this.route.snapshot.paramMap.get("id");
      const [vendor, products] = yield Promise.all([
        this.wholesalerService.getVendorDetail(vendorId),
        this.wholesalerService.getVendorProducts(vendorId)
      ]);
      this.vendor.set(vendor);
      this.products.set(products);
      products.forEach((p) => {
        this.quantities[p.id] = p.min_order_amount || 1;
      });
    });
  }
  getQty(productId) {
    return this.quantities[productId] || 0;
  }
  increaseQty(productId) {
    const product = this.products().find((p) => p.id === productId);
    if (product && (this.quantities[productId] || 0) < product.available_amount) {
      this.quantities[productId] = (this.quantities[productId] || 0) + 1;
    }
  }
  decreaseQty(productId) {
    if ((this.quantities[productId] || 0) > 0) {
      this.quantities[productId]--;
    }
  }
  addToCart(product) {
    const qty = this.quantities[product.id] || 0;
    if (qty === 0)
      return;
    const item = {
      productId: product.id,
      productName: product.name,
      vendorId: this.vendor().id,
      vendorName: this.vendor().factory_name,
      price: product.price,
      quantity: qty,
      minOrderAmount: product.min_order_amount,
      availableAmount: product.available_amount
    };
    this.wholesalerService.addToCart(item);
  }
  static {
    this.\u0275fac = function VendorDetailComponent_Factory(t) {
      return new (t || _VendorDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorDetailComponent, selectors: [["app-vendor-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 1, consts: [[1, "space-y-4"], [1, "ws-hero-card"], [1, "ws-hero-card__glow"], [1, "relative", "z-10", "flex", "gap-4", "items-center"], ["alt", "", 1, "w-16", "h-16", "rounded-xl", "object-cover", 3, "src"], [1, "text-xl", "font-bold"], [1, "text-sm", "text-[var(--ws-text-2)]", "flex", "items-center", "gap-1", "mt-0.5"], [1, "flex", "items-center", "gap-1", "mt-1"], [1, "material-icons", "text-yellow-400", "text-sm"], [1, "text-sm", "font-medium"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "relative", "z-10", "text-sm", "text-[var(--ws-text-2)]", "mt-3"], [1, "text-base", "font-bold"], [1, "ws-card", "p-4"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "w-16", "h-16", "rounded-xl", "bg-white/60", "flex", "items-center", "justify-center"], [1, "material-icons", "text-blue-400", "text-2xl"], [1, "material-icons", "text-xs"], [1, "flex", "gap-3"], ["alt", "", 1, "w-20", "h-20", "rounded-lg", "object-cover", "flex-shrink-0", 3, "src"], [1, "flex-1", "min-w-0"], [1, "font-semibold", "text-sm"], [1, "text-xs", "text-[var(--ws-text-3)]", "mt-0.5", "line-clamp-2"], [1, "text-sm", "font-bold", "text-blue-600", "mt-1"], [1, "flex", "items-center", "gap-3", "mt-1", "text-xs", "text-[var(--ws-text-3)]"], [1, "flex", "items-center", "gap-3", "mt-3", "pt-3", "border-t", "border-black/5"], [1, "flex", "items-center", "gap-2"], [1, "w-8", "h-8", "rounded-lg", "bg-black/5", "flex", "items-center", "justify-center", 3, "click"], [1, "material-icons", "text-base"], [1, "text-sm", "font-medium", "w-8", "text-center"], [1, "ws-btn", "ws-btn--primary", "flex-1", "text-sm", 3, "click", "disabled"], [1, "material-icons", "text-base", "mr-1"], [1, "w-20", "h-20", "rounded-lg", "bg-blue-50", "flex", "items-center", "justify-center", "flex-shrink-0"], [1, "material-icons", "text-blue-300", "text-2xl"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"], [1, "ws-skeleton", "h-32", "w-full"], [1, "ws-skeleton", "h-20", "w-full"]], template: function VendorDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, VendorDetailComponent_Conditional_1_Template, 23, 10)(2, VendorDetailComponent_Conditional_2_Template, 3, 0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(1, ctx.vendor() ? 1 : 2);
      }
    }, dependencies: [TranslateModule, TranslatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorDetailComponent, { className: "VendorDetailComponent", filePath: "src/app/features/wholesaler/vendor-detail/vendor-detail.component.ts", lineNumber: 118 });
})();
export {
  VendorDetailComponent
};
//# sourceMappingURL=chunk-HJRVUXWC.js.map
