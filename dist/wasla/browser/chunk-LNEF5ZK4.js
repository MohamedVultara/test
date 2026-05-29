import {
  NotificationBellComponent
} from "./chunk-7IUKRJCH.js";
import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-2Z6RCTZX.js";
import "./chunk-LJ4VCL4A.js";

// src/app/features/wholesaler/shell/wholesaler-shell.component.ts
var _forTrack0 = ($index, $item) => $item.path;
function WholesalerShellComponent_For_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.wholesalerService.cartCount(), " ");
  }
}
function WholesalerShellComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, WholesalerShellComponent_For_15_Conditional_3_Template, 2, 1, "span", 11);
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", item_r2.path);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275conditional(3, item_r2.path === "/wholesaler/cart" && ctx_r0.wholesalerService.cartCount() > 0 ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, item_r2.label));
  }
}
var WholesalerShellComponent = class _WholesalerShellComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.wholesalerService = inject(WholesalerService);
    this.navItems = [
      { path: "/wholesaler/vendors", icon: "storefront", label: "nav.vendors" },
      { path: "/wholesaler/cart", icon: "shopping_cart", label: "nav.cart" },
      { path: "/wholesaler/orders", icon: "receipt_long", label: "nav.orders" },
      { path: "/wholesaler/reviews", icon: "star", label: "nav.reviews" }
    ];
  }
  static {
    this.\u0275fac = function WholesalerShellComponent_Factory(t) {
      return new (t || _WholesalerShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WholesalerShellComponent, selectors: [["app-wholesaler-shell"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 0, consts: [[1, "min-h-[100dvh]", "flex", "flex-col", "bg-[var(--ws-bg)]"], [1, "sticky", "top-0", "z-40", "bg-white/80", "backdrop-blur-lg", "border-b", "border-black/5", "px-4", "py-3"], [1, "flex", "items-center", "justify-between", "max-w-4xl", "mx-auto"], [1, "flex", "items-center", "gap-2"], [1, "p-2", "rounded-full", "hover:bg-black/5", 3, "click"], [1, "material-icons", "text-[1.3rem]", "text-red-500"], [1, "flex-1", "pb-20", "max-w-4xl", "mx-auto", "w-full", "px-4", "py-4"], [1, "fixed", "bottom-0", "inset-x-0", "bg-white", "border-t", "border-black/5", "z-40", "safe-bottom"], [1, "flex", "justify-around", "items-center", "h-16", "max-w-4xl", "mx-auto"], ["routerLinkActive", "text-blue-600", 1, "flex", "flex-col", "items-center", "gap-0.5", "text-[var(--ws-text-3)]", "transition-colors", "relative", 3, "routerLink"], [1, "material-icons", "text-[1.4rem]"], [1, "absolute", "-top-1", "-right-1", "w-4", "h-4", "bg-red-500", "text-white", "text-[0.55rem]", "font-bold", "rounded-full", "flex", "items-center", "justify-center"], [1, "text-[0.625rem]", "font-medium"]], template: function WholesalerShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2);
        \u0275\u0275element(3, "app-wasla-logo");
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275element(5, "app-notification-bell")(6, "app-language-switcher");
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function WholesalerShellComponent_Template_button_click_7_listener() {
          return ctx.auth.logout();
        });
        \u0275\u0275elementStart(8, "span", 5);
        \u0275\u0275text(9, "logout");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(10, "main", 6);
        \u0275\u0275element(11, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "nav", 7)(13, "div", 8);
        \u0275\u0275repeaterCreate(14, WholesalerShellComponent_For_15_Template, 7, 6, "a", 9, _forTrack0);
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
    ], styles: ["\n\n.safe-bottom[_ngcontent-%COMP%] {\n  padding-bottom: env(safe-area-inset-bottom);\n}\n/*# sourceMappingURL=wholesaler-shell.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WholesalerShellComponent, { className: "WholesalerShellComponent", filePath: "src/app/features/wholesaler/shell/wholesaler-shell.component.ts", lineNumber: 73 });
})();

// src/app/features/wholesaler/wholesaler.routes.ts
var WHOLESALER_ROUTES = [
  {
    path: "",
    component: WholesalerShellComponent,
    children: [
      { path: "", redirectTo: "vendors", pathMatch: "full" },
      {
        path: "vendors",
        loadComponent: () => import("./chunk-H7CFO6IQ.js").then((m) => m.VendorListComponent)
      },
      {
        path: "vendors/:id",
        loadComponent: () => import("./chunk-HJRVUXWC.js").then((m) => m.VendorDetailComponent)
      },
      {
        path: "cart",
        loadComponent: () => import("./chunk-P52WZWFB.js").then((m) => m.CartComponent)
      },
      {
        path: "orders",
        loadComponent: () => import("./chunk-IK7WTOUZ.js").then((m) => m.WholesalerOrdersComponent)
      },
      {
        path: "reviews",
        loadComponent: () => import("./chunk-TPSDV2YV.js").then((m) => m.WholesalerReviewsComponent)
      }
    ]
  }
];
export {
  WHOLESALER_ROUTES
};
//# sourceMappingURL=chunk-LNEF5ZK4.js.map
