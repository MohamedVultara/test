import {
  NotificationBellComponent
} from "./chunk-7IUKRJCH.js";
import {
  LanguageSwitcherComponent,
  WaslaLogoComponent
} from "./chunk-URQP3FA2.js";
import "./chunk-BX7CPDT7.js";
import "./chunk-GAGCJGND.js";
import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-JGCNTYD6.js";
import {
  TranslateModule,
  TranslatePipe
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-2Z6RCTZX.js";
import "./chunk-LJ4VCL4A.js";

// src/app/features/vendor/shell/vendor-shell.component.ts
var _forTrack0 = ($index, $item) => $item.path;
function VendorShellComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 11);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r1.path);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, item_r1.label));
  }
}
var VendorShellComponent = class _VendorShellComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.navItems = [
      { path: "/vendor/dashboard", icon: "dashboard", label: "nav.dashboard" },
      { path: "/vendor/pages", icon: "auto_stories", label: "nav.pages" },
      { path: "/vendor/products", icon: "inventory_2", label: "nav.products" },
      { path: "/vendor/orders", icon: "receipt_long", label: "nav.orders" },
      { path: "/vendor/reviews", icon: "star", label: "nav.reviews" }
    ];
  }
  static {
    this.\u0275fac = function VendorShellComponent_Factory(t) {
      return new (t || _VendorShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorShellComponent, selectors: [["app-vendor-shell"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 0, consts: [[1, "min-h-[100dvh]", "flex", "flex-col", "bg-[var(--ws-bg)]"], [1, "sticky", "top-0", "z-40", "bg-white/80", "backdrop-blur-lg", "border-b", "border-black/5", "px-4", "py-3"], [1, "flex", "items-center", "justify-between", "max-w-4xl", "mx-auto"], [1, "flex", "items-center", "gap-2"], [1, "p-2", "rounded-full", "hover:bg-black/5", 3, "click"], [1, "material-icons", "text-[1.3rem]", "text-red-500"], [1, "flex-1", "pb-20", "max-w-4xl", "mx-auto", "w-full", "px-4", "py-4"], [1, "fixed", "bottom-0", "inset-x-0", "bg-white", "border-t", "border-black/5", "z-40", "safe-bottom"], [1, "flex", "justify-around", "items-center", "h-16", "max-w-4xl", "mx-auto"], ["routerLinkActive", "text-blue-600", 1, "flex", "flex-col", "items-center", "gap-0.5", "text-[var(--ws-text-3)]", "transition-colors", 3, "routerLink"], [1, "material-icons", "text-[1.4rem]"], [1, "text-[0.625rem]", "font-medium"]], template: function VendorShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2);
        \u0275\u0275element(3, "app-wasla-logo");
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275element(5, "app-notification-bell")(6, "app-language-switcher");
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function VendorShellComponent_Template_button_click_7_listener() {
          return ctx.auth.logout();
        });
        \u0275\u0275elementStart(8, "span", 5);
        \u0275\u0275text(9, "logout");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(10, "main", 6);
        \u0275\u0275element(11, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "nav", 7)(13, "div", 8);
        \u0275\u0275repeaterCreate(14, VendorShellComponent_For_15_Template, 6, 5, "a", 9, _forTrack0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(14);
        \u0275\u0275repeater(ctx.navItems);
      }
    }, dependencies: [
      RouterOutlet,
      RouterLink,
      RouterLinkActive,
      TranslateModule,
      TranslatePipe,
      NotificationBellComponent,
      LanguageSwitcherComponent,
      WaslaLogoComponent
    ], styles: ["\n\n.safe-bottom[_ngcontent-%COMP%] {\n  padding-bottom: env(safe-area-inset-bottom);\n}\n/*# sourceMappingURL=vendor-shell.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorShellComponent, { className: "VendorShellComponent", filePath: "src/app/features/vendor/shell/vendor-shell.component.ts", lineNumber: 67 });
})();

// src/app/features/vendor/vendor.routes.ts
var VENDOR_ROUTES = [
  {
    path: "",
    component: VendorShellComponent,
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-T2BVEMXV.js").then((m) => m.VendorDashboardComponent)
      },
      {
        path: "pages",
        loadComponent: () => import("./chunk-5D5JV6MD.js").then((m) => m.VendorPagesComponent)
      },
      {
        path: "products",
        loadComponent: () => import("./chunk-J3TSZFCJ.js").then((m) => m.ProductListComponent)
      },
      {
        path: "orders",
        loadComponent: () => import("./chunk-XAQRHABF.js").then((m) => m.VendorOrdersComponent)
      },
      {
        path: "reviews",
        loadComponent: () => import("./chunk-EMEBQYXG.js").then((m) => m.VendorReviewsComponent)
      }
    ]
  }
];
export {
  VENDOR_ROUTES
};
//# sourceMappingURL=chunk-O54KTVKV.js.map
