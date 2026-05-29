import {
  AdminService
} from "./chunk-AUSSVIED.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-7PG2M7Q7.js";
import {
  ToastService,
  TranslateModule,
  TranslatePipe
} from "./chunk-2Z64JD4T.js";
import {
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/admin/create-user/admin-create-user.component.ts
function AdminCreateUserComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Conditional_44_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.factory_name, $event) || (ctx_r1.form.factory_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "auth.factory_name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.factory_name);
  }
}
function AdminCreateUserComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Conditional_45_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.business_name, $event) || (ctx_r1.form.business_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "auth.business_name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.business_name);
  }
}
function AdminCreateUserComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
  }
}
var AdminCreateUserComponent = class _AdminCreateUserComponent {
  constructor() {
    this.adminService = inject(AdminService);
    this.toast = inject(ToastService);
    this.loading = signal(false);
    this.form = {
      role: "vendor",
      email: "",
      password: "",
      full_name: "",
      phone: "",
      city: "",
      factory_name: "",
      business_name: ""
    };
  }
  createUser() {
    return __async(this, null, function* () {
      if (!this.form.email || !this.form.password || !this.form.full_name) {
        this.toast.error("Please fill all required fields");
        return;
      }
      this.loading.set(true);
      const meta = {
        full_name: this.form.full_name,
        phone: this.form.phone,
        city: this.form.city
      };
      if (this.form.role === "vendor") {
        meta["factory_name"] = this.form.factory_name;
      } else {
        meta["business_name"] = this.form.business_name;
      }
      const result = yield this.adminService.createUserAsAdmin(this.form.email, this.form.password, this.form.role, meta);
      if (result) {
        this.toast.success("User created successfully (no papers required)");
        this.resetForm();
      }
      this.loading.set(false);
    });
  }
  resetForm() {
    this.form = {
      role: "vendor",
      email: "",
      password: "",
      full_name: "",
      phone: "",
      city: "",
      factory_name: "",
      business_name: ""
    };
  }
  static {
    this.\u0275fac = function AdminCreateUserComponent_Factory(t) {
      return new (t || _AdminCreateUserComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCreateUserComponent, selectors: [["app-admin-create-user"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 50, vars: 43, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "text-sm", "text-[var(--ws-text-2)]"], [1, "ws-card", "p-5", "space-y-4"], [1, "ws-label", "mb-1", "block"], ["name", "role", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["value", "vendor"], ["value", "wholesaler"], ["type", "email", "name", "email", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "full_name", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "city", 1, "ws-input", 3, "ngModelChange", "ngModel"], [1, "ws-btn", "ws-btn--primary", "w-full", 3, "click", "disabled"], [1, "material-icons", "animate-spin", "text-base", "mr-2"], ["type", "text", "name", "factory_name", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "business_name", 1, "ws-input", 3, "ngModelChange", "ngModel"]], template: function AdminCreateUserComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 2);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 3)(8, "div")(9, "label", 4);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "select", 5);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_select_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.role, $event) || (ctx.form.role = $event);
          return $event;
        });
        \u0275\u0275elementStart(13, "option", 6);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "option", 7);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "div")(20, "label", 4);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_input_ngModelChange_23_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.email, $event) || (ctx.form.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div")(25, "label", 4);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "input", 9);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_input_ngModelChange_28_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.password, $event) || (ctx.form.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div")(30, "label", 4);
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_input_ngModelChange_33_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.full_name, $event) || (ctx.form.full_name = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(34, "div")(35, "label", 4);
        \u0275\u0275text(36);
        \u0275\u0275pipe(37, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_input_ngModelChange_38_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.phone, $event) || (ctx.form.phone = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "div")(40, "label", 4);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "input", 12);
        \u0275\u0275twoWayListener("ngModelChange", function AdminCreateUserComponent_Template_input_ngModelChange_43_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.city, $event) || (ctx.form.city = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(44, AdminCreateUserComponent_Conditional_44_Template, 5, 4, "div")(45, AdminCreateUserComponent_Conditional_45_Template, 5, 4, "div");
        \u0275\u0275elementStart(46, "button", 13);
        \u0275\u0275listener("click", function AdminCreateUserComponent_Template_button_click_46_listener() {
          return ctx.createUser();
        });
        \u0275\u0275template(47, AdminCreateUserComponent_Conditional_47_Template, 2, 0, "span", 14);
        \u0275\u0275text(48);
        \u0275\u0275pipe(49, "translate");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 21, "admin.create_user"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 23, "admin.create_user_hint"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 25, "auth.role"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.role);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 27, "roles.vendor"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 29, "roles.wholesaler"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 31, "auth.email"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.email);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 33, "auth.password"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.password);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 35, "auth.full_name"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.full_name);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 37, "auth.phone"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.phone);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 39, "auth.city"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.city);
        \u0275\u0275advance();
        \u0275\u0275conditional(44, ctx.form.role === "vendor" ? 44 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(45, ctx.form.role === "wholesaler" ? 45 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275conditional(47, ctx.loading() ? 47 : -1);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 41, "admin.create"), " ");
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, TranslateModule, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCreateUserComponent, { className: "AdminCreateUserComponent", filePath: "src/app/features/admin/create-user/admin-create-user.component.ts", lineNumber: 78 });
})();
export {
  AdminCreateUserComponent
};
//# sourceMappingURL=chunk-56TEQSEO.js.map
