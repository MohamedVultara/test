import {
  AdminService
} from "./chunk-AUSSVIED.js";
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
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/admin/orders/admin-orders.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminOrdersComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4)(2, "div")(3, "p", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 7);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "span", 9);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 5);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const order_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("#", order_r1.id.slice(0, 8), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (order_r1.vendor == null ? null : order_r1.vendor.factory_name) || "Vendor", " \u2192 ", (order_r1.wholesaler == null ? null : order_r1.wholesaler.business_name) || "Wholesaler", " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.getStatusBadge(order_r1.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "status." + order_r1.status), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(13, 11, order_r1.total_amount, "1.0-0"), " ", \u0275\u0275pipeBind1(14, 14, "common.currency"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 16, order_r1.created_at, "short"));
  }
}
function AdminOrdersComponent_ForEmpty_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 10);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 11);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "admin.no_orders"));
  }
}
var AdminOrdersComponent = class _AdminOrdersComponent {
  constructor() {
    this.adminService = inject(AdminService);
    this.orders = signal([]);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const data = yield this.adminService.getAllOrders();
      this.orders.set(data);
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
    this.\u0275fac = function AdminOrdersComponent_Factory(t) {
      return new (t || _AdminOrdersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminOrdersComponent, selectors: [["app-admin-orders"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "ws-card", "p-4", "space-y-2"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "flex", "items-start", "justify-between"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "text-sm", "font-medium", "mt-0.5"], [1, "ws-badge"], [1, "flex", "items-center", "justify-between", "text-sm"], [1, "font-bold"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function AdminOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(4, AdminOrdersComponent_For_5_Template, 18, 19, "div", 2, _forTrack0, false, AdminOrdersComponent_ForEmpty_6_Template, 6, 3, "div", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "admin.all_orders"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.orders());
      }
    }, dependencies: [TranslateModule, TranslatePipe, DatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminOrdersComponent, { className: "AdminOrdersComponent", filePath: "src/app/features/admin/orders/admin-orders.component.ts", lineNumber: 42 });
})();
export {
  AdminOrdersComponent
};
//# sourceMappingURL=chunk-GZEF7AZ6.js.map
