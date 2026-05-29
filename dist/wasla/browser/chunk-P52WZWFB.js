import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-7PG2M7Q7.js";
import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import {
  Router
} from "./chunk-JGCNTYD6.js";
import {
  ToastService,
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/wholesaler/cart/cart.component.ts
var _forTrack0 = ($index, $item) => $item.productId;
function CartComponent_Conditional_4_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 16)(2, "div", 17)(3, "h3", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 18);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 19);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 20);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_For_1_Template_button_click_11_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.wholesalerService.removeFromCart(item_r3.productId));
    });
    \u0275\u0275elementStart(12, "span", 21);
    \u0275\u0275text(13, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 22)(15, "button", 23);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_For_1_Template_button_click_15_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.wholesalerService.updateCartQuantity(item_r3.productId, item_r3.quantity - 1));
    });
    \u0275\u0275elementStart(16, "span", 24);
    \u0275\u0275text(17, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "span", 25);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 23);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_For_1_Template_button_click_20_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.wholesalerService.updateCartQuantity(item_r3.productId, item_r3.quantity + 1));
    });
    \u0275\u0275elementStart(21, "span", 24);
    \u0275\u0275text(22, "add");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "span", 26);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "number");
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r3.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.vendorName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(9, 7, item_r3.price, "1.0-0"), " ", \u0275\u0275pipeBind1(10, 10, "common.currency"), " ");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(item_r3.quantity);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(25, 12, item_r3.price * item_r3.quantity, "1.0-0"), " ", \u0275\u0275pipeBind1(26, 15, "common.currency"), " ");
  }
}
function CartComponent_Conditional_4_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12)(1, "span", 24);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(4, 3, "wholesaler.location_set"), " (", ctx_r3.locationLat.toFixed(4), ", ", ctx_r3.locationLng.toFixed(4), ") ");
  }
}
function CartComponent_Conditional_4_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
  }
}
function CartComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275repeaterCreate(0, CartComponent_Conditional_4_For_1_Template, 27, 17, "div", 2, _forTrack0);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 5);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 6)(12, "h3", 7);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div")(16, "label", 8);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 9);
    \u0275\u0275twoWayListener("ngModelChange", function CartComponent_Conditional_4_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.locationAddress, $event) || (ctx_r3.locationAddress = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 10);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.getMyLocation());
    });
    \u0275\u0275elementStart(21, "span", 11);
    \u0275\u0275text(22, "my_location");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, CartComponent_Conditional_4_Conditional_25_Template, 5, 5, "p", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 2)(27, "label", 8);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "textarea", 13);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function CartComponent_Conditional_4_Template_textarea_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.notes, $event) || (ctx_r3.notes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 14);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.placeOrder());
    });
    \u0275\u0275template(33, CartComponent_Conditional_4_Conditional_33_Template, 2, 0, "span", 15);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.wholesalerService.cart());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 14, "wholesaler.total"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(9, 16, ctx_r3.wholesalerService.cartTotal(), "1.0-0"), " ", \u0275\u0275pipeBind1(10, 19, "common.currency"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 21, "wholesaler.delivery_location"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 23, "wholesaler.address"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.locationAddress);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 25, "wholesaler.use_my_location"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(25, ctx_r3.locationLat && ctx_r3.locationLng ? 25 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 27, "wholesaler.order_notes"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.notes);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(31, 29, "wholesaler.notes_placeholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.placing());
    \u0275\u0275advance();
    \u0275\u0275conditional(33, ctx_r3.placing() ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 31, "wholesaler.place_order"), " ");
  }
}
function CartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "span", 28);
    \u0275\u0275text(2, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 29);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "wholesaler.cart_empty"));
  }
}
var CartComponent = class _CartComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.toast = inject(ToastService);
    this.wholesalerService = inject(WholesalerService);
    this.locationLat = null;
    this.locationLng = null;
    this.locationAddress = "";
    this.notes = "";
    this.placing = signal(false);
  }
  getMyLocation() {
    if (!navigator.geolocation) {
      this.toast.error("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition((pos) => {
      this.locationLat = pos.coords.latitude;
      this.locationLng = pos.coords.longitude;
      this.toast.success("Location captured");
    }, () => {
      this.toast.error("Could not get location");
    });
  }
  placeOrder() {
    return __async(this, null, function* () {
      const cart = this.wholesalerService.cart();
      if (cart.length === 0)
        return;
      const vendorGroups = /* @__PURE__ */ new Map();
      for (const item of cart) {
        const existing = vendorGroups.get(item.vendorId) || [];
        existing.push(item);
        vendorGroups.set(item.vendorId, existing);
      }
      this.placing.set(true);
      for (const [vendorId, items] of vendorGroups) {
        const dto = {
          vendorId,
          notes: this.notes,
          locationLat: this.locationLat,
          locationLng: this.locationLng,
          locationAddress: this.locationAddress || null,
          items
        };
        yield this.wholesalerService.placeOrder(dto);
      }
      this.placing.set(false);
      this.router.navigate(["/wholesaler/orders"]);
    });
  }
  static {
    this.\u0275fac = function CartComponent_Factory(t) {
      return new (t || _CartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "ws-card", "p-4"], [1, "flex", "justify-between", "items-center"], [1, "font-bold"], [1, "text-lg", "font-bold", "text-blue-600"], [1, "ws-card", "p-4", "space-y-3"], [1, "font-semibold", "text-sm"], [1, "ws-label", "mb-1", "block"], ["type", "text", 1, "ws-input", 3, "ngModelChange", "ngModel"], [1, "ws-btn", "ws-btn--subtle", "w-full", "text-sm", 3, "click"], [1, "material-icons", "text-base", "mr-1"], [1, "text-xs", "text-green-600", "flex", "items-center", "gap-1"], [1, "ws-input", "min-h-[60px]", 3, "ngModelChange", "ngModel", "placeholder"], [1, "ws-btn", "ws-btn--primary", "w-full", 3, "click", "disabled"], [1, "material-icons", "animate-spin", "text-base", "mr-2"], [1, "flex", "items-start", "justify-between"], [1, "flex-1"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "text-sm", "font-bold", "text-blue-600", "mt-1"], [1, "p-1", "rounded-lg", "hover:bg-red-50", 3, "click"], [1, "material-icons", "text-red-500", "text-base"], [1, "flex", "items-center", "gap-2", "mt-2"], [1, "w-7", "h-7", "rounded-lg", "bg-black/5", "flex", "items-center", "justify-center", 3, "click"], [1, "material-icons", "text-sm"], [1, "text-sm", "font-medium", "w-8", "text-center"], [1, "text-sm", "font-medium", "ml-auto"], [1, "text-center", "py-16", "text-[var(--ws-text-3)]"], [1, "material-icons", "text-5xl", "mb-3"], [1, "text-sm"]], template: function CartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, CartComponent_Conditional_4_Template, 36, 33)(5, CartComponent_Conditional_5_Template, 6, 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "wholesaler.cart"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(4, ctx.wholesalerService.cart().length > 0 ? 4 : 5);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslateModule, TranslatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src/app/features/wholesaler/cart/cart.component.ts", lineNumber: 118 });
})();
export {
  CartComponent
};
//# sourceMappingURL=chunk-P52WZWFB.js.map
