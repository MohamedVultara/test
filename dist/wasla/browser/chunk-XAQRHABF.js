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
  DatePipe,
  DecimalPipe,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/vendor/orders/vendor-orders.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function VendorOrdersComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function VendorOrdersComponent_For_6_Template_button_click_0_listener() {
      const status_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterByStatus(status_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.activeStatus() === status_r2 ? "ws-badge--blue" : "bg-black/5 text-[var(--ws-text-2)]");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "status." + status_r2), " ");
  }
}
function VendorOrdersComponent_For_8_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r4.product == null ? null : item_r4.product.name, " \xD7 ", item_r4.quantity, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, item_r4.subtotal, "1.0-0"));
  }
}
function VendorOrdersComponent_For_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, VendorOrdersComponent_For_8_Conditional_10_For_2_Template, 6, 6, "div", 17, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(order_r5.items);
  }
}
function VendorOrdersComponent_For_8_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", order_r5.notes, " ");
  }
}
function VendorOrdersComponent_For_8_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "button", 19);
    \u0275\u0275listener("click", function VendorOrdersComponent_For_8_Conditional_20_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateStatus(order_r5.id, "confirmed"));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 20);
    \u0275\u0275listener("click", function VendorOrdersComponent_For_8_Conditional_20_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateStatus(order_r5.id, "rejected"));
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "vendor.confirm"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "vendor.reject"), " ");
  }
}
function VendorOrdersComponent_For_8_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function VendorOrdersComponent_For_8_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateStatus(order_r5.id, "out_for_delivery"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "vendor.ship"), " ");
  }
}
function VendorOrdersComponent_For_8_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function VendorOrdersComponent_For_8_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateStatus(order_r5.id, "delivered"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "vendor.mark_delivered"), " ");
  }
}
function VendorOrdersComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 7)(2, "div")(3, "p", 8);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 10);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, VendorOrdersComponent_For_8_Conditional_10_Template, 3, 0, "div", 11);
    \u0275\u0275elementStart(11, "div", 12)(12, "span", 13);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 8);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, VendorOrdersComponent_For_8_Conditional_19_Template, 2, 1, "p", 14)(20, VendorOrdersComponent_For_8_Conditional_20_Template, 7, 6, "div", 15)(21, VendorOrdersComponent_For_8_Conditional_21_Template, 3, 3, "button", 16)(22, VendorOrdersComponent_For_8_Conditional_22_Template, 3, 3, "button", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", order_r5.id.slice(0, 8), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (order_r5.wholesaler == null ? null : order_r5.wholesaler.business_name) || "Wholesaler", " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.getStatusBadge(order_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 13, "status." + order_r5.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(10, (order_r5.items == null ? null : order_r5.items.length) ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(14, 15, order_r5.total_amount, "1.0-0"), " ", \u0275\u0275pipeBind1(15, 18, "common.currency"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 20, order_r5.created_at, "short"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(19, order_r5.notes ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(20, order_r5.status === "pending" ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(21, order_r5.status === "confirmed" ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(22, order_r5.status === "out_for_delivery" ? 22 : -1);
  }
}
function VendorOrdersComponent_ForEmpty_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 22);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "vendor.no_orders"));
  }
}
var VendorOrdersComponent = class _VendorOrdersComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.vendorService = inject(VendorService);
    this.orders = signal([]);
    this.filteredOrders = signal([]);
    this.activeStatus = signal("all");
    this.statuses = ["all", "pending", "confirmed", "out_for_delivery", "delivered", "rejected", "cancelled"];
    this.vendorId = "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const vp = yield this.vendorService.getVendorProfile(profile.id);
        if (vp) {
          this.vendorId = vp.id;
          yield this.loadOrders();
        }
      }
    });
  }
  loadOrders() {
    return __async(this, null, function* () {
      const data = yield this.vendorService.getVendorOrders(this.vendorId);
      this.orders.set(data);
      this.applyFilter();
    });
  }
  filterByStatus(status) {
    this.activeStatus.set(status);
    this.applyFilter();
  }
  applyFilter() {
    const status = this.activeStatus();
    if (status === "all") {
      this.filteredOrders.set(this.orders());
    } else {
      this.filteredOrders.set(this.orders().filter((o) => o.status === status));
    }
  }
  updateStatus(orderId, status) {
    return __async(this, null, function* () {
      yield this.vendorService.updateOrderStatus(orderId, status);
      yield this.loadOrders();
    });
  }
  getStatusBadge(status) {
    switch (status) {
      case "pending":
        return "ws-badge--amber";
      case "confirmed":
        return "ws-badge--blue";
      case "out_for_delivery":
        return "ws-badge--blue";
      case "delivered":
        return "ws-badge--green";
      case "rejected":
        return "ws-badge--red";
      case "cancelled":
        return "ws-badge--red";
      default:
        return "";
    }
  }
  static {
    this.\u0275fac = function VendorOrdersComponent_Factory(t) {
      return new (t || _VendorOrdersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorOrdersComponent, selectors: [["app-vendor-orders"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "flex", "gap-2", "overflow-x-auto", "pb-1"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "class"], [1, "ws-card", "p-4", "space-y-3"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "font-semibold", "text-sm", "mt-0.5"], [1, "ws-badge"], [1, "space-y-1"], [1, "flex", "items-center", "justify-between", "pt-2", "border-t", "border-black/5"], [1, "font-bold"], [1, "text-xs", "text-[var(--ws-text-2)]", "bg-black/[0.02]", "rounded-lg", "px-3", "py-2"], [1, "flex", "gap-2"], [1, "ws-btn", "ws-btn--primary", "w-full", "text-sm"], [1, "flex", "justify-between", "text-sm"], [1, "font-medium"], [1, "ws-btn", "ws-btn--primary", "flex-1", "text-sm", 3, "click"], [1, "ws-btn", "ws-btn--danger", "flex-1", "text-sm", 3, "click"], [1, "ws-btn", "ws-btn--primary", "w-full", "text-sm", 3, "click"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function VendorOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275repeaterCreate(5, VendorOrdersComponent_For_6_Template, 3, 5, "button", 3, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(7, VendorOrdersComponent_For_8_Template, 23, 23, "div", 4, _forTrack0, false, VendorOrdersComponent_ForEmpty_9_Template, 6, 3, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "vendor.orders"));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.statuses);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filteredOrders());
      }
    }, dependencies: [TranslateModule, TranslatePipe, DatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorOrdersComponent, { className: "VendorOrdersComponent", filePath: "src/app/features/vendor/orders/vendor-orders.component.ts", lineNumber: 110 });
})();
export {
  VendorOrdersComponent
};
//# sourceMappingURL=chunk-XAQRHABF.js.map
