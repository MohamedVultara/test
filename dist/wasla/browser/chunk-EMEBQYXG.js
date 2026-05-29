import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-7PG2M7Q7.js";
import {
  VendorService
} from "./chunk-ZTXHIS4X.js";
import {
  AuthService
} from "./chunk-SNM5WVSX.js";
import "./chunk-JGCNTYD6.js";
import {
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

// src/app/features/vendor/reviews/vendor-reviews.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = () => [1, 2, 3, 4, 5];
function VendorReviewsComponent_Conditional_4_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function VendorReviewsComponent_Conditional_4_For_6_Template_button_click_0_listener() {
      const star_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.newRating = star_r3);
    });
    \u0275\u0275elementStart(1, "span", 10);
    \u0275\u0275text(2, " star ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const star_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(star_r3 <= ctx_r3.newRating ? "text-yellow-400" : "text-gray-300");
  }
}
function VendorReviewsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 6);
    \u0275\u0275repeaterCreate(5, VendorReviewsComponent_Conditional_4_For_6_Template, 3, 2, "button", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "textarea", 7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function VendorReviewsComponent_Conditional_4_Template_textarea_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.newComment, $event) || (ctx_r3.newComment = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 8);
    \u0275\u0275listener("click", function VendorReviewsComponent_Conditional_4_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.submitReview());
    });
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "review.write"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(10, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.newComment);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 6, "review.comment_placeholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "review.submit"), " ");
  }
}
function VendorReviewsComponent_For_6_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1, " star ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const star_r5 = ctx.$implicit;
    const review_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(star_r5 <= review_r6.rating ? "text-yellow-400" : "text-gray-300");
  }
}
function VendorReviewsComponent_For_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r6.comment);
  }
}
function VendorReviewsComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 11)(2, "div", 12)(3, "div", 13)(4, "span", 14);
    \u0275\u0275text(5, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 15);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 16);
    \u0275\u0275repeaterCreate(12, VendorReviewsComponent_For_6_For_13_Template, 2, 2, "span", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, VendorReviewsComponent_For_6_Conditional_14_Template, 2, 1, "p", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r6 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(review_r6.reviewer_name || "User");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 3, review_r6.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(14, review_r6.comment ? 14 : -1);
  }
}
function VendorReviewsComponent_ForEmpty_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "span", 20);
    \u0275\u0275text(2, "star_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "review.no_reviews"));
  }
}
var VendorReviewsComponent = class _VendorReviewsComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.vendorService = inject(VendorService);
    this.reviews = signal([]);
    this.canReview = signal(false);
    this.newRating = 5;
    this.newComment = "";
    this.vendorId = "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const vp = yield this.vendorService.getVendorProfile(profile.id);
        if (vp) {
          this.vendorId = vp.id;
          yield this.loadReviews();
        }
      }
    });
  }
  loadReviews() {
    return __async(this, null, function* () {
      const data = yield this.vendorService.getVendorReviews(this.vendorId);
      this.reviews.set(data);
    });
  }
  submitReview() {
    return __async(this, null, function* () {
      if (!this.newRating)
        return;
      yield this.vendorService.submitReview({
        reviewer_id: this.auth.currentUser()?.id,
        reviewer_role: this.auth.role(),
        target_id: this.vendorId,
        target_role: "vendor",
        rating: this.newRating,
        comment: this.newComment || null
      });
      this.newRating = 5;
      this.newComment = "";
      yield this.loadReviews();
    });
  }
  static {
    this.\u0275fac = function VendorReviewsComponent_Factory(t) {
      return new (t || _VendorReviewsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VendorReviewsComponent, selectors: [["app-vendor-reviews"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 5, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "ws-card", "p-4", "space-y-3"], [1, "ws-card", "p-4"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "font-medium", "text-sm"], [1, "flex", "gap-1"], [1, "ws-input", "min-h-[60px]", 3, "ngModelChange", "ngModel", "placeholder"], [1, "ws-btn", "ws-btn--primary", "text-sm", 3, "click"], [3, "click"], [1, "material-icons", "text-2xl"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "flex", "items-center", "gap-2"], [1, "w-8", "h-8", "rounded-full", "bg-blue-50", "flex", "items-center", "justify-center"], [1, "material-icons", "text-sm", "text-blue-400"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "flex", "gap-0.5", "mb-2"], [1, "material-icons", "text-sm", 3, "class"], [1, "text-sm", "text-[var(--ws-text-2)]"], [1, "material-icons", "text-sm"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function VendorReviewsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, VendorReviewsComponent_Conditional_4_Template, 12, 11, "div", 2);
        \u0275\u0275repeaterCreate(5, VendorReviewsComponent_For_6_Template, 15, 7, "div", 3, _forTrack0, false, VendorReviewsComponent_ForEmpty_7_Template, 6, 3, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "vendor.reviews"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(4, ctx.canReview() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.reviews());
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslateModule, TranslatePipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VendorReviewsComponent, { className: "VendorReviewsComponent", filePath: "src/app/features/vendor/reviews/vendor-reviews.component.ts", lineNumber: 79 });
})();
export {
  VendorReviewsComponent
};
//# sourceMappingURL=chunk-EMEBQYXG.js.map
