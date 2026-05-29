import {
  SupabaseService,
  ToastService
} from "./chunk-2Z64JD4T.js";
import {
  computed,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-2Z6RCTZX.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-LJ4VCL4A.js";

// src/app/core/services/wholesaler.service.ts
var WholesalerService = class _WholesalerService {
  constructor() {
    this.sb = inject(SupabaseService);
    this.toast = inject(ToastService);
    this.cart = signal([]);
    this.cartCount = computed(() => this.cart().reduce((sum, item) => sum + item.quantity, 0));
    this.cartTotal = computed(() => this.cart().reduce((sum, item) => sum + item.price * item.quantity, 0));
  }
  // ── Wholesaler Profile ──
  getWholesalerProfile(userId) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.from("wholesaler_profiles").select("*").eq("user_id", userId).single();
      if (error)
        return null;
      return data;
    });
  }
  updateWholesalerProfile(wholesalerId, updates) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("wholesaler_profiles").update(updates).eq("id", wholesalerId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Browse Vendors ──
  getVerifiedVendors() {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("vendor_profiles").select("*").eq("is_verified", true).eq("is_active", true).order("rating", { ascending: false });
      return data || [];
    });
  }
  getVendorDetail(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("vendor_profiles").select("*").eq("id", vendorId).single();
      return data;
    });
  }
  getVendorProducts(vendorId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("products").select("*").eq("vendor_id", vendorId).eq("is_active", true).order("created_at", { ascending: false });
      return data || [];
    });
  }
  // ── Cart ──
  addToCart(item) {
    const current = this.cart();
    const existing = current.find((c) => c.productId === item.productId);
    if (existing) {
      this.cart.set(current.map((c) => c.productId === item.productId ? __spreadProps(__spreadValues({}, c), { quantity: c.quantity + item.quantity }) : c));
    } else {
      this.cart.set([...current, item]);
    }
    this.toast.success("Added to cart");
  }
  updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.cart.set(this.cart().map((c) => c.productId === productId ? __spreadProps(__spreadValues({}, c), { quantity }) : c));
  }
  removeFromCart(productId) {
    this.cart.set(this.cart().filter((c) => c.productId !== productId));
  }
  clearCart() {
    this.cart.set([]);
  }
  // ── Orders ──
  placeOrder(dto) {
    return __async(this, null, function* () {
      const items = dto.items.map((item) => ({
        product_id: item.productId,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity
      }));
      const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);
      const { data: order, error: orderError } = yield this.sb.from("orders").insert({
        wholesaler_id: null,
        // will be set by trigger/RLS
        vendor_id: dto.vendorId,
        status: "pending",
        total_amount: totalAmount,
        notes: dto.notes || null,
        payment_method: "cash",
        location_lat: dto.locationLat,
        location_lng: dto.locationLng,
        location_address: dto.locationAddress
      }).select().single();
      if (orderError) {
        this.toast.error(orderError.message);
        return false;
      }
      const orderItems = items.map((i) => __spreadProps(__spreadValues({}, i), {
        order_id: order.id
      }));
      const { error: itemsError } = yield this.sb.from("order_items").insert(orderItems);
      if (itemsError) {
        this.toast.error(itemsError.message);
        return false;
      }
      this.clearCart();
      this.toast.success("Order placed successfully");
      return true;
    });
  }
  getMyOrders(wholesalerId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("orders").select("*, items:order_items(*, product:products(*)), vendor:vendor_profiles(*)").eq("wholesaler_id", wholesalerId).order("created_at", { ascending: false });
      return data || [];
    });
  }
  cancelOrder(orderId) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.from("orders").update({ status: "cancelled", updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", orderId);
      if (error)
        this.toast.error(error.message);
      return !error;
    });
  }
  // ── Reviews ──
  getWholesalerReviews(wholesalerId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("reviews").select("*").eq("target_id", wholesalerId).eq("target_role", "wholesaler").order("created_at", { ascending: false });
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
  static {
    this.\u0275fac = function WholesalerService_Factory(t) {
      return new (t || _WholesalerService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WholesalerService, factory: _WholesalerService.\u0275fac, providedIn: "root" });
  }
};

export {
  WholesalerService
};
//# sourceMappingURL=chunk-GSZGG7DB.js.map
