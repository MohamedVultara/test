import {
  SupabaseService,
  ToastService
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  ɵɵdefineInjectable
} from "./chunk-2Z6RCTZX.js";
import {
  __async,
  __spreadValues
} from "./chunk-LJ4VCL4A.js";

// src/app/core/services/admin.service.ts
var AdminService = class _AdminService {
  constructor() {
    this.sb = inject(SupabaseService);
    this.toast = inject(ToastService);
  }
  // ── Users ──
  getAllProfiles() {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("profiles").select("*").order("created_at", { ascending: false });
      return data || [];
    });
  }
  // ── Vendors ──
  getAllVendors() {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("vendor_profiles").select("*").order("created_at", { ascending: false });
      return data || [];
    });
  }
  updateVendorVerification(vendorId, status, isVerified) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("vendor_profiles").update({ verification_status: status, is_verified: isVerified }).eq("id", vendorId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  toggleVendorActive(vendorId, isActive) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("vendor_profiles").update({ is_active: isActive }).eq("id", vendorId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Wholesalers ──
  getAllWholesalers() {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("wholesaler_profiles").select("*").order("created_at", { ascending: false });
      return data || [];
    });
  }
  updateWholesalerVerification(wholesalerId, status) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("wholesaler_profiles").update({ verification_status: status }).eq("id", wholesalerId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Orders ──
  getAllOrders() {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("orders").select("*, items:order_items(*, product:products(*)), vendor:vendor_profiles(*), wholesaler:wholesaler_profiles(*)").order("created_at", { ascending: false });
      return data || [];
    });
  }
  // ── Admin Create User ──
  createUserAsAdmin(email, password, role, meta) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.auth.signUp({
        email,
        password,
        options: {
          data: __spreadValues({ role }, meta)
        }
      });
      if (error) {
        this.toast.error(error.message);
        return null;
      }
      return data;
    });
  }
  // ── Dashboard Stats ──
  getDashboardStats() {
    return __async(this, null, function* () {
      const [vendors, wholesalers, orders, pendingVendors, pendingWholesalers] = yield Promise.all([
        this.sb.from("vendor_profiles").select("id", { count: "exact" }),
        this.sb.from("wholesaler_profiles").select("id", { count: "exact" }),
        this.sb.from("orders").select("id, status, total_amount"),
        this.sb.from("vendor_profiles").select("id", { count: "exact" }).eq("verification_status", "pending"),
        this.sb.from("wholesaler_profiles").select("id", { count: "exact" }).eq("verification_status", "pending")
      ]);
      const orderData = orders.data || [];
      return {
        totalVendors: vendors.count || 0,
        totalWholesalers: wholesalers.count || 0,
        totalOrders: orderData.length,
        totalRevenue: orderData.filter((o) => o.status === "delivered").reduce((sum, o) => sum + o.total_amount, 0),
        pendingVendors: pendingVendors.count || 0,
        pendingWholesalers: pendingWholesalers.count || 0
      };
    });
  }
  static {
    this.\u0275fac = function AdminService_Factory(t) {
      return new (t || _AdminService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminService, factory: _AdminService.\u0275fac, providedIn: "root" });
  }
};

export {
  AdminService
};
//# sourceMappingURL=chunk-AUSSVIED.js.map
