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
  ɵɵtextInterpolate1
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/admin/vendors/admin-vendors.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminVendorsComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function AdminVendorsComponent_For_6_Template_button_click_0_listener() {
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
function AdminVendorsComponent_For_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12)(1, "span", 15);
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vendor_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", vendor_r5.papers_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "admin.view_papers"), " ");
  }
}
function AdminVendorsComponent_For_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function AdminVendorsComponent_For_8_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const vendor_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.approve(vendor_r5.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 17);
    \u0275\u0275listener("click", function AdminVendorsComponent_For_8_Conditional_15_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const vendor_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reject(vendor_r5.id));
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "admin.approve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "admin.reject"), " ");
  }
}
function AdminVendorsComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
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
    \u0275\u0275template(13, AdminVendorsComponent_For_8_Conditional_13_Template, 5, 4, "a", 12);
    \u0275\u0275elementStart(14, "div", 13);
    \u0275\u0275template(15, AdminVendorsComponent_For_8_Conditional_15_Template, 6, 6);
    \u0275\u0275elementStart(16, "button", 14);
    \u0275\u0275listener("click", function AdminVendorsComponent_For_8_Template_button_click_16_listener() {
      const vendor_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleActive(vendor_r5));
    });
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const vendor_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(vendor_r5.factory_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(vendor_r5.city);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 9, vendor_r5.created_at, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r2.getVerificationBadge(vendor_r5.verification_status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 12, "verification." + vendor_r5.verification_status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(13, vendor_r5.papers_url ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(15, vendor_r5.verification_status === "pending" ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 14, vendor_r5.is_active ? "admin.deactivate" : "admin.activate"), " ");
  }
}
function AdminVendorsComponent_ForEmpty_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 18);
    \u0275\u0275text(2, "factory");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 19);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "admin.no_vendors"));
  }
}
var AdminVendorsComponent = class _AdminVendorsComponent {
  constructor() {
    this.adminService = inject(AdminService);
    this.toast = inject(ToastService);
    this.vendors = signal([]);
    this.filteredVendors = signal([]);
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
      const data = yield this.adminService.getAllVendors();
      this.vendors.set(data);
      this.applyFilter();
    });
  }
  filterBy(tab) {
    this.activeTab.set(tab);
    this.applyFilter();
  }
  applyFilter() {
    const tab = this.activeTab();
    this.filteredVendors.set(tab === "all" ? this.vendors() : this.vendors().filter((v) => v.verification_status === tab));
  }
  approve(vendorId) {
    return __async(this, null, function* () {
      const ok = yield this.adminService.updateVendorVerification(vendorId, "approved", true);
      if (ok) {
        this.toast.success("Vendor approved");
        yield this.load();
      }
    });
  }
  reject(vendorId) {
    return __async(this, null, function* () {
      const ok = yield this.adminService.updateVendorVerification(vendorId, "rejected", false);
      if (ok) {
        this.toast.success("Vendor rejected");
        yield this.load();
      }
    });
  }
  toggleActive(vendor) {
    return __async(this, null, function* () {
      const ok = yield this.adminService.toggleVendorActive(vendor.id, !vendor.is_active);
      if (ok) {
        this.toast.success(vendor.is_active ? "Vendor deactivated" : "Vendor activated");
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
    this.\u0275fac = function AdminVendorsComponent_Factory(t) {
      return new (t || _AdminVendorsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminVendorsComponent, selectors: [["app-admin-vendors"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "flex", "gap-2", "overflow-x-auto", "pb-1"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "class"], [1, "ws-card", "p-4", "space-y-3"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "ws-badge", "whitespace-nowrap", "cursor-pointer", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "font-semibold", "text-sm"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "text-xs", "text-[var(--ws-text-3)]", "mt-0.5"], [1, "ws-badge"], ["target", "_blank", 1, "text-xs", "text-blue-600", "flex", "items-center", "gap-1", "hover:underline", 3, "href"], [1, "flex", "gap-2"], [1, "ws-btn", "ws-btn--subtle", "text-sm", 3, "click"], [1, "material-icons", "text-sm"], [1, "ws-btn", "ws-btn--primary", "flex-1", "text-sm", 3, "click"], [1, "ws-btn", "ws-btn--danger", "flex-1", "text-sm", 3, "click"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function AdminVendorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275repeaterCreate(5, AdminVendorsComponent_For_6_Template, 3, 5, "button", 3, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(7, AdminVendorsComponent_For_8_Template, 19, 16, "div", 4, _forTrack0, false, AdminVendorsComponent_ForEmpty_9_Template, 6, 3, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "admin.manage_vendors"));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.tabs);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filteredVendors());
      }
    }, dependencies: [TranslateModule, TranslatePipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminVendorsComponent, { className: "AdminVendorsComponent", filePath: "src/app/features/admin/vendors/admin-vendors.component.ts", lineNumber: 90 });
})();
export {
  AdminVendorsComponent
};
//# sourceMappingURL=chunk-HYRJFTAF.js.map
