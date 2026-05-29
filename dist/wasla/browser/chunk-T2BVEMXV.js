import {
  NotificationService
} from "./chunk-GAGCJGND.js";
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
  DecimalPipe,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/vendor/dashboard/vendor-dashboard.component.ts
var VendorDashboardComponent = class _VendorDashboardComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.vendorService = inject(VendorService);
    this.notifService = inject(NotificationService);
    this.stats = signal({
      totalProducts: 0,
      totalOrders: 0,
      pendingOrders: 0,
      totalRevenue: 0,
      avgRating: 0,
      totalReviews: 0
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.notifService.subscribe();
      const profile = this.auth.profile();
      if (profile) {
        const vendorProfile = yield this.vendorService.getVendorProfile(profile.id);
        if (vendorProfile) {
          const data = yield this.vendorService.getDashboardStats(vendorProfile.id);
          this.stats.set(data);
        }
      }
    });
  }
  static {
    this.\u0275fac = function VendorDashboardComponent_Factory(t) {
      return new (t || _VendorDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorDashboardComponent, selectors: [["app-vendor-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 62, vars: 40, consts: [[1, "space-y-6"], [1, "ws-hero-card"], [1, "ws-hero-card__glow"], [1, "relative", "z-10"], [1, "text-xl", "font-bold"], [1, "text-sm", "text-[var(--ws-text-2)]", "mt-1"], [1, "grid", "grid-cols-2", "gap-3"], [1, "ws-card", "p-4"], [1, "flex", "items-center", "gap-2", "mb-2"], [1, "material-icons", "text-blue-500", "text-lg"], [1, "ws-label"], [1, "text-2xl", "font-bold"], [1, "material-icons", "text-green-500", "text-lg"], [1, "material-icons", "text-amber-500", "text-lg"], [1, "material-icons", "text-yellow-500", "text-lg"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "material-icons", "text-emerald-500", "text-lg"]], template: function VendorDashboardComponent_Template(rf, ctx) {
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
        \u0275\u0275text(14, "inventory_2");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 10);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "p", 11);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 7)(21, "div", 8)(22, "span", 12);
        \u0275\u0275text(23, "receipt_long");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span", 10);
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "p", 11);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 7)(30, "div", 8)(31, "span", 13);
        \u0275\u0275text(32, "pending");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "span", 10);
        \u0275\u0275text(34);
        \u0275\u0275pipe(35, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "p", 11);
        \u0275\u0275text(37);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "div", 7)(39, "div", 8)(40, "span", 14);
        \u0275\u0275text(41, "star");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "span", 10);
        \u0275\u0275text(43);
        \u0275\u0275pipe(44, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "p", 11);
        \u0275\u0275text(46);
        \u0275\u0275pipe(47, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "p", 15);
        \u0275\u0275text(49);
        \u0275\u0275pipe(50, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(51, "div", 7)(52, "div", 8)(53, "span", 16);
        \u0275\u0275text(54, "payments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "span", 10);
        \u0275\u0275text(56);
        \u0275\u0275pipe(57, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "p", 11);
        \u0275\u0275text(59);
        \u0275\u0275pipe(60, "number");
        \u0275\u0275pipe(61, "translate");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(6, 16, "vendor.welcome"), ", ", (tmp_0_0 = ctx.auth.profile()) == null ? null : tmp_0_0.full_name, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 18, "vendor.dashboard_subtitle"), " ");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 20, "vendor.products"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().totalProducts);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 22, "vendor.orders"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().totalOrders);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 24, "vendor.pending"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stats().pendingOrders);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 26, "vendor.rating"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(47, 28, ctx.stats().avgRating, "1.1-1"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2("", ctx.stats().totalReviews, " ", \u0275\u0275pipeBind1(50, 31, "vendor.reviews"), "");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 33, "vendor.revenue"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(60, 35, ctx.stats().totalRevenue, "1.0-0"), " ", \u0275\u0275pipeBind1(61, 38, "common.currency"), "");
      }
    }, dependencies: [TranslateModule, TranslatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorDashboardComponent, { className: "VendorDashboardComponent", filePath: "src/app/features/vendor/dashboard/vendor-dashboard.component.ts", lineNumber: 75 });
})();
export {
  VendorDashboardComponent
};
//# sourceMappingURL=chunk-T2BVEMXV.js.map
