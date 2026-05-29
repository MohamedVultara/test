import {
  LanguageSwitcherComponent,
  WaslaLogoComponent
} from "./chunk-URQP3FA2.js";
import "./chunk-BX7CPDT7.js";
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

// src/app/features/admin/shell/admin-shell.component.ts
var _forTrack0 = ($index, $item) => $item.path;
function AdminShellComponent_For_14_Template(rf, ctx) {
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
var AdminShellComponent = class _AdminShellComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.navItems = [
      { path: "/admin/dashboard", icon: "dashboard", label: "nav.dashboard" },
      { path: "/admin/vendors", icon: "factory", label: "nav.vendors" },
      { path: "/admin/wholesalers", icon: "groups", label: "nav.wholesalers" },
      { path: "/admin/orders", icon: "receipt_long", label: "nav.orders" },
      { path: "/admin/create-user", icon: "person_add", label: "nav.create_user" }
    ];
  }
  static {
    this.\u0275fac = function AdminShellComponent_Factory(t) {
      return new (t || _AdminShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminShellComponent, selectors: [["app-admin-shell"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 15, vars: 0, consts: [[1, "min-h-[100dvh]", "flex", "flex-col", "bg-[var(--ws-bg)]"], [1, "sticky", "top-0", "z-40", "bg-white/80", "backdrop-blur-lg", "border-b", "border-black/5", "px-4", "py-3"], [1, "flex", "items-center", "justify-between", "max-w-5xl", "mx-auto"], [1, "flex", "items-center", "gap-2"], [1, "p-2", "rounded-full", "hover:bg-black/5", 3, "click"], [1, "material-icons", "text-[1.3rem]", "text-red-500"], [1, "flex-1", "pb-20", "max-w-5xl", "mx-auto", "w-full", "px-4", "py-4"], [1, "fixed", "bottom-0", "inset-x-0", "bg-white", "border-t", "border-black/5", "z-40", "safe-bottom"], [1, "flex", "justify-around", "items-center", "h-16", "max-w-5xl", "mx-auto"], ["routerLinkActive", "text-blue-600", 1, "flex", "flex-col", "items-center", "gap-0.5", "text-[var(--ws-text-3)]", "transition-colors", 3, "routerLink"], [1, "material-icons", "text-[1.4rem]"], [1, "text-[0.625rem]", "font-medium"]], template: function AdminShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2);
        \u0275\u0275element(3, "app-wasla-logo");
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275element(5, "app-language-switcher");
        \u0275\u0275elementStart(6, "button", 4);
        \u0275\u0275listener("click", function AdminShellComponent_Template_button_click_6_listener() {
          return ctx.auth.logout();
        });
        \u0275\u0275elementStart(7, "span", 5);
        \u0275\u0275text(8, "logout");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(9, "main", 6);
        \u0275\u0275element(10, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "nav", 7)(12, "div", 8);
        \u0275\u0275repeaterCreate(13, AdminShellComponent_For_14_Template, 6, 5, "a", 9, _forTrack0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275repeater(ctx.navItems);
      }
    }, dependencies: [
      RouterOutlet,
      RouterLink,
      RouterLinkActive,
      TranslateModule,
      TranslatePipe,
      LanguageSwitcherComponent,
      WaslaLogoComponent
    ], styles: ["\n\n.safe-bottom[_ngcontent-%COMP%] {\n  padding-bottom: env(safe-area-inset-bottom);\n}\n/*# sourceMappingURL=admin-shell.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminShellComponent, { className: "AdminShellComponent", filePath: "src/app/features/admin/shell/admin-shell.component.ts", lineNumber: 58 });
})();

// src/app/features/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "",
    component: AdminShellComponent,
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-D5BOSIFQ.js").then((m) => m.AdminDashboardComponent)
      },
      {
        path: "vendors",
        loadComponent: () => import("./chunk-HYRJFTAF.js").then((m) => m.AdminVendorsComponent)
      },
      {
        path: "wholesalers",
        loadComponent: () => import("./chunk-CRSOEINW.js").then((m) => m.AdminWholesalersComponent)
      },
      {
        path: "orders",
        loadComponent: () => import("./chunk-GZEF7AZ6.js").then((m) => m.AdminOrdersComponent)
      },
      {
        path: "create-user",
        loadComponent: () => import("./chunk-56TEQSEO.js").then((m) => m.AdminCreateUserComponent)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-AEZWRRVJ.js.map
