import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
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

// src/app/features/wholesaler/orders/wholesaler-orders.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function WholesalerOrdersComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function WholesalerOrdersComponent_For_6_Template_button_click_0_listener() {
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
function WholesalerOrdersComponent_For_8_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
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
function WholesalerOrdersComponent_For_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, WholesalerOrdersComponent_For_8_Conditional_10_For_2_Template, 6, 6, "div", 16, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(order_r5.items);
  }
}
function WholesalerOrdersComponent_For_8_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14)(1, "span", 18);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", order_r5.location_address, " ");
  }
}
function WholesalerOrdersComponent_For_8_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function WholesalerOrdersComponent_For_8_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelOrder(order_r5.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "wholesaler.cancel_order"), " ");
  }
}
function WholesalerOrdersComponent_For_8_Template(rf, ctx) {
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
    \u0275\u0275template(10, WholesalerOrdersComponent_For_8_Conditional_10_Template, 3, 0, "div", 11);
    \u0275\u0275elementStart(11, "div", 12)(12, "span", 13);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 8);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, WholesalerOrdersComponent_For_8_Conditional_19_Template, 4, 1, "p", 14)(20, WholesalerOrdersComponent_For_8_Conditional_20_Template, 3, 3, "button", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", order_r5.id.slice(0, 8), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (order_r5.vendor == null ? null : order_r5.vendor.factory_name) || "Vendor", " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.getStatusBadge(order_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 11, "status." + order_r5.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(10, (order_r5.items == null ? null : order_r5.items.length) ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(14, 13, order_r5.total_amount, "1.0-0"), " ", \u0275\u0275pipeBind1(15, 16, "common.currency"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 18, order_r5.created_at, "short"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(19, order_r5.location_address ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(20, order_r5.status === "pending" ? 20 : -1);
  }
}
function WholesalerOrdersComponent_ForEmpty_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 20);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "wholesaler.no_orders"));
  }
}
var WholesalerOrdersComponent = class _WholesalerOrdersComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.wholesalerService = inject(WholesalerService);
    this.orders = signal([]);
    this.filteredOrders = signal([]);
    this.activeStatus = signal("all");
    this.statuses = ["all", "pending", "confirmed", "out_for_delivery", "delivered", "rejected", "cancelled"];
    this.wholesalerId = "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const wp = yield this.wholesalerService.getWholesalerProfile(profile.id);
        if (wp) {
          this.wholesalerId = wp.id;
          yield this.loadOrders();
        }
      }
    });
  }
  loadOrders() {
    return __async(this, null, function* () {
      const data = yield this.wholesalerService.getMyOrders(this.wholesalerId);
      this.orders.set(data);
      this.applyFilter();
    });
  }
  filterByStatus(status) {
    this.activeStatus.set(status);
    this.applyFilter();
  }
  applyFilter() {
    const s = this.activeStatus();
    this.filteredOrders.set(s === "all" ? this.orders() : this.orders().filter((o) => o.status === s));
  }
  cancelOrder(orderId) {
    return __async(this, null, function* () {
      yield this.wholesalerService.cancelOrder(orderId);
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
    this.\u0275fac = function WholesalerOrdersComponent_Factory(t) {
      return new (t || _WholesalerOrdersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WholesalerOrdersComponent, selectors: [["app-wholesaler-orders"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "flex", "gap-2", "overflow-x-auto", "pb-1"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "class"], [1, "ws-card", "p-4", "space-y-3"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "font-semibold", "text-sm", "mt-0.5"], [1, "ws-badge"], [1, "space-y-1"], [1, "flex", "items-center", "justify-between", "pt-2", "border-t", "border-black/5"], [1, "font-bold"], [1, "text-xs", "text-[var(--ws-text-2)]", "flex", "items-center", "gap-1"], [1, "ws-btn", "ws-btn--danger", "w-full", "text-sm"], [1, "flex", "justify-between", "text-sm"], [1, "font-medium"], [1, "material-icons", "text-xs"], [1, "ws-btn", "ws-btn--danger", "w-full", "text-sm", 3, "click"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function WholesalerOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275repeaterCreate(5, WholesalerOrdersComponent_For_6_Template, 3, 5, "button", 3, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(7, WholesalerOrdersComponent_For_8_Template, 21, 21, "div", 4, _forTrack0, false, WholesalerOrdersComponent_ForEmpty_9_Template, 6, 3, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "wholesaler.my_orders"));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.statuses);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filteredOrders());
      }
    }, dependencies: [TranslateModule, TranslatePipe, DatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WholesalerOrdersComponent, { className: "WholesalerOrdersComponent", filePath: "src/app/features/wholesaler/orders/wholesaler-orders.component.ts", lineNumber: 84 });
})();
export {
  WholesalerOrdersComponent
};
//# sourceMappingURL=chunk-IK7WTOUZ.js.map
