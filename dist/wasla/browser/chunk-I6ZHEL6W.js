import {
  LanguageSwitcherComponent,
  WaslaLogoComponent
} from "./chunk-URQP3FA2.js";
import "./chunk-BX7CPDT7.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-7PG2M7Q7.js";
import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import {
  Router,
  RouterLink
} from "./chunk-JGCNTYD6.js";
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
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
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

// src/app/features/auth/register/register.component.ts
var _c0 = () => [1, 2, 3];
function RegisterComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 12);
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.step() >= s_r1 ? "bg-blue-600" : "bg-black/10");
  }
}
function RegisterComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 14);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_17_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.role, $event) || (ctx_r1.form.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "option", 15);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "option", 16);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div")(12, "label", 13);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_17_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.email, $event) || (ctx_r1.form.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div")(17, "label", 13);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_17_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.password, $event) || (ctx_r1.form.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 19);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_17_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 9, "auth.role"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.role);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 11, "roles.vendor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 13, "roles.wholesaler"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 15, "auth.email"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 17, "auth.password"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.password);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 19, "common.next"), " ");
  }
}
function RegisterComponent_Conditional_18_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_18_Conditional_15_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.factory_name, $event) || (ctx_r1.form.factory_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "auth.factory_name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.factory_name);
  }
}
function RegisterComponent_Conditional_18_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_18_Conditional_16_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.business_name, $event) || (ctx_r1.form.business_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "auth.business_name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.business_name);
  }
}
function RegisterComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_18_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.full_name, $event) || (ctx_r1.form.full_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "label", 13);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_18_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.phone, $event) || (ctx_r1.form.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "label", 13);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Conditional_18_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.city, $event) || (ctx_r1.form.city = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, RegisterComponent_Conditional_18_Conditional_15_Template, 5, 4, "div")(16, RegisterComponent_Conditional_18_Conditional_16_Template, 5, 4, "div");
    \u0275\u0275elementStart(17, "div", 23)(18, "button", 24);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_18_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 25);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_18_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 10, "auth.full_name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.full_name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 12, "auth.phone"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.phone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "auth.city"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.city);
    \u0275\u0275advance();
    \u0275\u0275conditional(15, ctx_r1.form.role === "vendor" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(16, ctx_r1.form.role === "wholesaler" ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 16, "common.back"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 18, "common.next"), " ");
  }
}
function RegisterComponent_Conditional_19_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 28);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 29);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 30);
    \u0275\u0275listener("change", function RegisterComponent_Conditional_19_Template_input_change_7_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFileSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 23)(9, "button", 24);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_19_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 31);
    \u0275\u0275template(13, RegisterComponent_Conditional_19_Conditional_13_Template, 2, 0, "span", 32);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "auth.papers"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 8, "auth.papers_hint"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "common.back"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(13, ctx_r1.loading() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 12, "auth.register"), " ");
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.toast = inject(ToastService);
    this.router = inject(Router);
    this.step = signal(1);
    this.loading = signal(false);
    this.papersFile = null;
    this.form = {
      email: "",
      password: "",
      role: "wholesaler",
      full_name: "",
      phone: "",
      city: "",
      factory_name: "",
      business_name: ""
    };
  }
  nextStep() {
    if (this.step() < 3)
      this.step.update((s) => s + 1);
  }
  prevStep() {
    if (this.step() > 1)
      this.step.update((s) => s - 1);
  }
  onFileSelected(event) {
    const input = event.target;
    if (input.files?.length) {
      this.papersFile = input.files[0];
    }
  }
  onSubmit() {
    return __async(this, null, function* () {
      this.loading.set(true);
      const data = yield this.auth.register(this.form);
      if (data) {
        this.toast.success("Registration successful! Please verify your email.");
        this.router.navigate(["/auth/login"]);
      }
      this.loading.set(false);
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 26, vars: 16, consts: [[1, "min-h-[100dvh]", "flex", "flex-col", "items-center", "justify-center", "p-6", "bg-[var(--ws-bg)]"], [1, "absolute", "top-4", "right-4"], [1, "w-full", "max-w-sm"], [1, "flex", "justify-center", "mb-6"], [1, "ws-card", "p-6"], [1, "text-xl", "font-bold", "mb-1"], [1, "text-sm", "text-[var(--ws-text-3)]", "mb-5"], [1, "flex", "gap-1", "mb-5"], [1, "h-1", "flex-1", "rounded-full", "transition-colors", 3, "class"], [1, "flex", "flex-col", "gap-4", 3, "ngSubmit"], [1, "text-center", "text-sm", "mt-4", "text-[var(--ws-text-3)]"], ["routerLink", "/auth/login", 1, "text-blue-600", "font-medium", "hover:underline"], [1, "h-1", "flex-1", "rounded-full", "transition-colors"], [1, "ws-label", "mb-1", "block"], ["name", "role", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["value", "vendor"], ["value", "wholesaler"], ["type", "email", "name", "email", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "ws-btn", "ws-btn--primary", "w-full", 3, "click"], ["type", "text", "name", "full_name", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "city", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], [1, "flex", "gap-2"], ["type", "button", 1, "ws-btn", "ws-btn--subtle", "flex-1", 3, "click"], ["type", "button", 1, "ws-btn", "ws-btn--primary", "flex-1", 3, "click"], ["type", "text", "name", "factory_name", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "business_name", "required", "", 1, "ws-input", 3, "ngModelChange", "ngModel"], [1, "ws-label", "mb-2", "block"], [1, "text-xs", "text-[var(--ws-text-3)]", "mb-3"], ["type", "file", "accept", "image/*,.pdf", 1, "ws-input", "text-sm", 3, "change"], ["type", "submit", 1, "ws-btn", "ws-btn--primary", "flex-1", 3, "disabled"], [1, "material-icons", "animate-spin", "text-base", "mr-2"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "app-language-switcher");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "div", 3);
        \u0275\u0275element(5, "app-wasla-logo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 4)(7, "h1", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 6);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 7);
        \u0275\u0275repeaterCreate(14, RegisterComponent_For_15_Template, 1, 2, "div", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "form", 9);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_16_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275template(17, RegisterComponent_Conditional_17_Template, 24, 21)(18, RegisterComponent_Conditional_18_Template, 24, 20)(19, RegisterComponent_Conditional_19_Template, 16, 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "p", 10);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275elementStart(23, "a", 11);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, "auth.register"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, "auth.register_subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(\u0275\u0275pureFunction0(15, _c0));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(17, ctx.step() === 1 ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(18, ctx.step() === 2 ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(19, ctx.step() === 3 ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 11, "auth.have_account"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 13, "auth.login"), " ");
      }
    }, dependencies: [
      FormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      NgForm,
      RouterLink,
      TranslateModule,
      TranslatePipe,
      WaslaLogoComponent,
      LanguageSwitcherComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/features/auth/register/register.component.ts", lineNumber: 150 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-I6ZHEL6W.js.map
