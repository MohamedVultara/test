import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import {
  SupabaseService
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-2Z6RCTZX.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-LJ4VCL4A.js";

// src/app/core/services/notification.service.ts
var NotificationService = class _NotificationService {
  constructor() {
    this.sb = inject(SupabaseService);
    this.auth = inject(AuthService);
    this.notifications = signal([]);
    this.unreadCount = signal(0);
    this.channel = null;
  }
  loadNotifications() {
    return __async(this, null, function* () {
      const user = this.auth.currentUser();
      if (!user)
        return;
      const { data } = yield this.sb.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50);
      const items = data || [];
      this.notifications.set(items);
      this.unreadCount.set(items.filter((n) => !n.is_read).length);
    });
  }
  subscribe() {
    const user = this.auth.currentUser();
    if (!user)
      return;
    this.channel = this.sb.channel(`notifications:${user.id}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "notifications",
      filter: `user_id=eq.${user.id}`
    }, (payload) => {
      const newNotif = payload.new;
      this.notifications.update((list) => [newNotif, ...list]);
      this.unreadCount.update((c) => c + 1);
    }).subscribe();
  }
  markAsRead(notificationId) {
    return __async(this, null, function* () {
      yield this.sb.from("notifications").update({ is_read: true }).eq("id", notificationId);
      this.notifications.update((list) => list.map((n) => n.id === notificationId ? __spreadProps(__spreadValues({}, n), { is_read: true }) : n));
      this.unreadCount.update((c) => Math.max(0, c - 1));
    });
  }
  markAllAsRead() {
    return __async(this, null, function* () {
      const user = this.auth.currentUser();
      if (!user)
        return;
      yield this.sb.from("notifications").update({ is_read: true }).eq("user_id", user.id).eq("is_read", false);
      this.notifications.update((list) => list.map((n) => __spreadProps(__spreadValues({}, n), { is_read: true })));
      this.unreadCount.set(0);
    });
  }
  ngOnDestroy() {
    if (this.channel) {
      this.sb.removeChannel(this.channel);
    }
  }
  static {
    this.\u0275fac = function NotificationService_Factory(t) {
      return new (t || _NotificationService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
  }
};

export {
  NotificationService
};
//# sourceMappingURL=chunk-GAGCJGND.js.map
