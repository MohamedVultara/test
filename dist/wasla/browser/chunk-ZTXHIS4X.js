import {
  SupabaseService,
  ToastService
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  ɵɵdefineInjectable
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/core/services/vendor.service.ts
var VendorService = class _VendorService {
  constructor() {
    this.sb = inject(SupabaseService);
    this.toast = inject(ToastService);
  }
  // ── Vendor Profile ──
  getVendorProfile(userId) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.from("vendor_profiles").select("*").eq("user_id", userId).single();
      if (error)
        return null;
      return data;
    });
  }
  updateVendorProfile(vendorId, updates) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("vendor_profiles").update(updates).eq("id", vendorId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Pages ──
  getPages(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("vendor_pages").select("*, products(*)").eq("vendor_id", vendorId).order("created_at", { ascending: false });
      return data || [];
    });
  }
  createPage(vendorId, title, description) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.from("vendor_pages").insert({ vendor_id: vendorId, title, description }).select().single();
      if (error)
        this.toast.error(error.message);
      return data;
    });
  }
  updatePage(pageId, updates) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("vendor_pages").update(updates).eq("id", pageId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  deletePage(pageId) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("vendor_pages").delete().eq("id", pageId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Products ──
  getProducts(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("products").select("*").eq("vendor_id", vendorId).order("created_at", { ascending: false });
      return data || [];
    });
  }
  getPageProducts(pageId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("products").select("*").eq("page_id", pageId).order("created_at", { ascending: false });
      return data || [];
    });
  }
  createProduct(product) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.from("products").insert(product).select().single();
      if (error)
        this.toast.error(error.message);
      return data;
    });
  }
  updateProduct(productId, updates) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("products").update(updates).eq("id", productId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  deleteProduct(productId) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("products").delete().eq("id", productId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── File Upload ──
  uploadFile(bucket, path, file) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.storage.from(bucket).upload(path, file, {
        upsert: true
      });
      if (error) {
        this.toast.error(error.message);
        return null;
      }
      const { data: { publicUrl } } = this.sb.storage.from(bucket).getPublicUrl(path);
      return publicUrl;
    });
  }
  // ── Orders ──
  getVendorOrders(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("orders").select("*, items:order_items(*, product:products(*)), wholesaler:wholesaler_profiles(*)").eq("vendor_id", vendorId).order("created_at", { ascending: false });
      return data || [];
    });
  }
  updateOrderStatus(orderId, status) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("orders").update({ status, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", orderId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Reviews ──
  getVendorReviews(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("reviews").select("*").eq("target_id", vendorId).eq("target_role", "vendor").order("created_at", { ascending: false });
      return data || [];
    });
  }
  submitReview(review) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("reviews").insert(review);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Dashboard Stats ──
  getDashboardStats(vendorId) {
    return __async(this, null, function* () {
      const [products, orders, reviews] = yield Promise.all([
        this.sb.from("products").select("id", { count: "exact" }).eq("vendor_id", vendorId),
        this.sb.from("orders").select("id, status, total_amount").eq("vendor_id", vendorId),
        this.sb.from("reviews").select("rating").eq("target_id", vendorId).eq("target_role", "vendor")
      ]);
      const orderData = orders.data || [];
      const reviewData = reviews.data || [];
      return {
        totalProducts: products.count || 0,
        totalOrders: orderData.length,
        pendingOrders: orderData.filter((o) => o.status === "pending").length,
        totalRevenue: orderData.filter((o) => o.status === "delivered").reduce((sum, o) => sum + o.total_amount, 0),
        avgRating: reviewData.length > 0 ? reviewData.reduce((sum, r) => sum + r.rating, 0) / reviewData.length : 0,
        totalReviews: reviewData.length
      };
    });
  }
  static {
    this.\u0275fac = function VendorService_Factory(t) {
      return new (t || _VendorService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VendorService, factory: _VendorService.\u0275fac, providedIn: "root" });
  }
};

export {
  VendorService
};
//# sourceMappingURL=chunk-ZTXHIS4X.js.map
