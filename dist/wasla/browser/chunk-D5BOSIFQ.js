import {
  AdminService
} from "./chunk-AUSSVIED.js";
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/admin/dashboard/admin-dashboard.component.ts
function AdminDashboardComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.stats().pendingVendors, " ", \u0275\u0275pipeBind1(2, 2, "admin.pending"), " ");
  }
}
function AdminDashboardComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.stats().pendingWholesalers, " ", \u0275\u0275pipeBind1(2, 2, "admin.pending"), " ");
  }
}
var AdminDashboardComponent = class _AdminDashboardComponent {
  constructor() {
    this.adminService = inject(AdminService);
    this.stats = signal({
      totalVendors: 0,
      totalWholesalers: 0,
      totalOrders: 0,
      totalRevenue: 0,
      pendingVendors: 0,
      pendingWholesalers: 0
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const data = yield this.adminService.getDashboardStats();
      this.stats.set(data);
    });
  }
  static {
    this.\u0275fac = function AdminDashboardComponent_Factory(t) {
      return new (t || _AdminDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 50, vars: 27, consts: [[1, "space-y-6"], [1, "ws-hero-card"], [1, "ws-hero-card__glow"], [1, "relative", "z-10"], [1, "text-xl", "font-bold"], [1, "text-sm", "text-[var(--ws-text-2)]", "mt-1"], [1, "grid", "grid-cols-2", "gap-3"], [1, "ws-card", "p-4"], [1, "flex", "items-center", "gap-2", "mb-2"], [1, "material-icons", "text-blue-500", "text-lg"], [1, "ws-label"], [1, "text-2xl", "font-bold"], [1, "ws-badge", "ws-badge--amber", "text-[0.6rem]", "mt-1"], [1, "material-icons", "text-indigo-500", "text-lg"], [1, "material-icons", "text-green-500", "text-lg"], [1, "material-icons", "text-emerald-500", "text-lg"]], template: function AdminDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "div", 2);
        \u0275\u0275elementStart(3, "div", 3)(4, "h1", 4);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "span", 9);
        \u0275\u0275text(14, "factory");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 10);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "p", 11);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, AdminDashboardComponent_Conditional_20_Template, 3, 4, "span", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 7)(22, "div", 8)(23, "span", 13);
        \u0275\u0275text(24, "groups");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span", 10);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "p", 11);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd();
        \u0275\u0275template(30, AdminDashboardComponent_Conditional_30_Template, 3, 4, "span", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 7)(32, "div", 8)(33, "span", 14);
        \u0275\u0275text(34, "receipt_long");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "span", 10);
        \u0275\u0275text(36);
        \u0275\u0275pipe(37, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "p", 11);
        \u0275\u0275text(39);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "div", 7)(41, "div", 8)(42, "span", 15);
        \u0275\u0275text(43, "payments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "span", 10);
        \u0275\u0275text(45);
        \u0275\u0275pipe(46, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "p", 11);
        \u0275\u0275text(48);
        \u0275\u0275pipe(49, "number");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 12, "admin.dashboard"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 14, "admin.dashboard_subtitle"));
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 16, "admin.vendors"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().totalVendors);
        \u0275\u0275advance();
        \u0275\u0275conditional(20, ctx.stats().pendingVendors > 0 ? 20 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 18, "admin.wholesalers"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().totalWholesalers);
        \u0275\u0275advance();
        \u0275\u0275conditional(30, ctx.stats().pendingWholesalers > 0 ? 30 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 20, "admin.orders"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().totalOrders);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 22, "admin.revenue"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(49, 24, ctx.stats().totalRevenue, "1.0-0"));
      }
    }, dependencies: [TranslateModule, TranslatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src/app/features/admin/dashboard/admin-dashboard.component.ts", lineNumber: 66 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-D5BOSIFQ.js.map
