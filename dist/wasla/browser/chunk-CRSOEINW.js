import {
  AdminService
} from "./chunk-AUSSVIED.js";
import {
  ToastService,
  TranslateModule,
  TranslatePipe
} from "./chunk-2Z64JD4T.js";
import {
  DatePipe,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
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

// src/app/features/admin/wholesalers/admin-wholesalers.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminWholesalersComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function AdminWholesalersComponent_For_6_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterBy(tab_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.activeTab() === tab_r2 ? "ws-badge--blue" : "bg-black/5 text-[var(--ws-text-2)]");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "admin." + tab_r2), " ");
  }
}
function AdminWholesalersComponent_For_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12)(1, "span", 14);
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ws_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", ws_r4.papers_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "admin.view_papers"), " ");
  }
}
function AdminWholesalersComponent_For_8_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "button", 15);
    \u0275\u0275listener("click", function AdminWholesalersComponent_For_8_Conditional_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ws_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.approve(ws_r4.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 16);
    \u0275\u0275listener("click", function AdminWholesalersComponent_For_8_Conditional_14_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ws_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reject(ws_r4.id));
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "admin.approve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "admin.reject"), " ");
  }
}
function AdminWholesalersComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 7)(2, "div")(3, "h3", 8);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 10);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 11);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, AdminWholesalersComponent_For_8_Conditional_13_Template, 5, 4, "a", 12)(14, AdminWholesalersComponent_For_8_Conditional_14_Template, 7, 6, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ws_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ws_r4.business_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ws_r4.city, " \xB7 ", ws_r4.phone, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 9, ws_r4.created_at, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r2.getVerificationBadge(ws_r4.verification_status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 12, "verification." + ws_r4.verification_status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(13, ws_r4.papers_url ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(14, ws_r4.verification_status === "pending" ? 14 : -1);
  }
}
function AdminWholesalersComponent_ForEmpty_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 17);
    \u0275\u0275text(2, "groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 18);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "admin.no_wholesalers"));
  }
}
var AdminWholesalersComponent = class _AdminWholesalersComponent {
  constructor() {
    this.adminService = inject(AdminService);
    this.toast = inject(ToastService);
    this.wholesalers = signal([]);
    this.filteredWholesalers = signal([]);
    this.activeTab = signal("all");
    this.tabs = ["all", "pending", "approved", "rejected"];
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.load();
    });
  }
  load() {
    return __async(this, null, function* () {
      const data = yield this.adminService.getAllWholesalers();
      this.wholesalers.set(data);
      this.applyFilter();
    });
  }
  filterBy(tab) {
    this.activeTab.set(tab);
    this.applyFilter();
  }
  applyFilter() {
    const tab = this.activeTab();
    this.filteredWholesalers.set(tab === "all" ? this.wholesalers() : this.wholesalers().filter((w) => w.verification_status === tab));
  }
  approve(id) {
    return __async(this, null, function* () {
      const ok = yield this.adminService.updateWholesalerVerification(id, "approved");
      if (ok) {
        this.toast.success("Wholesaler approved");
        yield this.load();
      }
    });
  }
  reject(id) {
    return __async(this, null, function* () {
      const ok = yield this.adminService.updateWholesalerVerification(id, "rejected");
      if (ok) {
        this.toast.success("Wholesaler rejected");
        yield this.load();
      }
    });
  }
  getVerificationBadge(status) {
    switch (status) {
      case "pending":
        return "ws-badge--amber";
      case "approved":
        return "ws-badge--green";
      case "rejected":
        return "ws-badge--red";
      default:
        return "";
    }
  }
  static {
    this.\u0275fac = function AdminWholesalersComponent_Factory(t) {
      return new (t || _AdminWholesalersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminWholesalersComponent, selectors: [["app-admin-wholesalers"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "flex", "gap-2", "overflow-x-auto", "pb-1"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "class"], [1, "ws-card", "p-4", "space-y-3"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "font-semibold", "text-sm"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "text-xs", "text-[var(--ws-text-3)]", "mt-0.5"], [1, "ws-badge"], ["target", "_blank", 1, "text-xs", "text-blue-600", "flex", "items-center", "gap-1", "hover:underline", 3, "href"], [1, "flex", "gap-2"], [1, "material-icons", "text-sm"], [1, "ws-btn", "ws-btn--primary", "flex-1", "text-sm", 3, "click"], [1, "ws-btn", "ws-btn--danger", "flex-1", "text-sm", 3, "click"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function AdminWholesalersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275repeaterCreate(5, AdminWholesalersComponent_For_6_Template, 3, 5, "button", 3, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(7, AdminWholesalersComponent_For_8_Template, 15, 14, "div", 4, _forTrack0, false, AdminWholesalersComponent_ForEmpty_9_Template, 6, 3, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "admin.manage_wholesalers"));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.tabs);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filteredWholesalers());
      }
    }, dependencies: [TranslateModule, TranslatePipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminWholesalersComponent, { className: "AdminWholesalersComponent", filePath: "src/app/features/admin/wholesalers/admin-wholesalers.component.ts", lineNumber: 83 });
})();
export {
  AdminWholesalersComponent
};
//# sourceMappingURL=chunk-CRSOEINW.js.map
