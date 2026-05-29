import {
  NotificationService
} from "./chunk-GAGCJGND.js";
import {
  DatePipe,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-2Z6RCTZX.js";

// src/app/shared/components/notification-bell/notification-bell.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function NotificationBellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.notifService.unreadCount(), " ");
  }
}
function NotificationBellComponent_Conditional_5_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_5_For_7_Template_div_click_0_listener() {
      const n_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.notifService.markAsRead(n_r4.id));
    });
    \u0275\u0275elementStart(1, "p", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    \u0275\u0275classProp("bg-blue-50", !n_r4.is_read);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.message);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 5, n_r4.created_at, "short"), " ");
  }
}
function NotificationBellComponent_Conditional_5_ForEmpty_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, " No notifications ");
    \u0275\u0275elementEnd();
  }
}
function NotificationBellComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "span", 6);
    \u0275\u0275text(3, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifService.markAllAsRead());
    });
    \u0275\u0275text(5, " Mark all read ");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(6, NotificationBellComponent_Conditional_5_For_7_Template, 8, 8, "div", 8, _forTrack0, false, NotificationBellComponent_Conditional_5_ForEmpty_8_Template, 2, 0, "div", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r0.notifService.notifications());
  }
}
var NotificationBellComponent = class _NotificationBellComponent {
  constructor() {
    this.notifService = inject(NotificationService);
    this.showPanel = signal(false);
  }
  togglePanel() {
    this.showPanel.update((v) => !v);
    if (this.showPanel()) {
      this.notifService.loadNotifications();
    }
  }
  static {
    this.\u0275fac = function NotificationBellComponent_Factory(t) {
      return new (t || _NotificationBellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationBellComponent, selectors: [["app-notification-bell"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 2, consts: [[1, "relative"], [1, "relative", "p-2", "rounded-full", "hover:bg-black/5", "transition", 3, "click"], [1, "material-icons", "text-[1.4rem]"], [1, "absolute", "top-1", "right-1", "w-4", "h-4", "bg-red-500", "text-white", "text-[0.6rem]", "font-bold", "rounded-full", "flex", "items-center", "justify-center"], [1, "absolute", "top-full", "right-0", "mt-2", "w-80", "max-h-96", "overflow-y-auto", "bg-white", "border", "border-black/10", "rounded-xl", "shadow-lg", "z-50"], [1, "flex", "items-center", "justify-between", "px-4", "py-3", "border-b", "border-black/5"], [1, "font-semibold", "text-sm"], [1, "text-xs", "text-blue-600", "hover:underline", 3, "click"], [1, "px-4", "py-3", "border-b", "border-black/5", "cursor-pointer", "hover:bg-black/[0.02]", 3, "bg-blue-50"], [1, "px-4", "py-8", "text-center", "text-sm", "text-black/40"], [1, "px-4", "py-3", "border-b", "border-black/5", "cursor-pointer", "hover:bg-black/[0.02]", 3, "click"], [1, "text-sm", "font-medium"], [1, "text-xs", "text-black/50", "mt-0.5"], [1, "text-[0.65rem]", "text-black/30", "mt-1"]], template: function NotificationBellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function NotificationBellComponent_Template_button_click_1_listener() {
          return ctx.togglePanel();
        });
        \u0275\u0275elementStart(2, "span", 2);
        \u0275\u0275text(3, "notifications");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, NotificationBellComponent_Conditional_4_Template, 2, 1, "span", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, NotificationBellComponent_Conditional_5_Template, 9, 1, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(4, ctx.notifService.unreadCount() > 0 ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(5, ctx.showPanel() ? 5 : -1);
      }
    }, dependencies: [DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationBellComponent, { className: "NotificationBellComponent", filePath: "src/app/shared/components/notification-bell/notification-bell.component.ts", lineNumber: 60 });
})();

export {
  NotificationBellComponent
};
//# sourceMappingURL=chunk-7IUKRJCH.js.map
