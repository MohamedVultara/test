import {
  WholesalerService
} from "./chunk-GSZGG7DB.js";
import {
  FormsModule
} from "./chunk-7PG2M7Q7.js";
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/wholesaler/reviews/wholesaler-reviews.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = () => [1, 2, 3, 4, 5];
function WholesalerReviewsComponent_For_5_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1, " star ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const star_r1 = ctx.$implicit;
    const review_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(star_r1 <= review_r2.rating ? "text-yellow-400" : "text-gray-300");
  }
}
function WholesalerReviewsComponent_For_5_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r2.comment);
  }
}
function WholesalerReviewsComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4)(2, "div", 5)(3, "div", 6)(4, "span", 7);
    \u0275\u0275text(5, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 8);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 9);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 10);
    \u0275\u0275repeaterCreate(12, WholesalerReviewsComponent_For_5_For_13_Template, 2, 2, "span", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, WholesalerReviewsComponent_For_5_Conditional_14_Template, 2, 1, "p", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r2 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(review_r2.reviewer_name || "Vendor");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 3, review_r2.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(14, review_r2.comment ? 14 : -1);
  }
}
function WholesalerReviewsComponent_ForEmpty_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 14);
    \u0275\u0275text(2, "star_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 15);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "review.no_reviews"));
  }
}
var WholesalerReviewsComponent = class _WholesalerReviewsComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.wholesalerService = inject(WholesalerService);
    this.reviews = signal([]);
    this.wholesalerId = "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const wp = yield this.wholesalerService.getWholesalerProfile(profile.id);
        if (wp) {
          this.wholesalerId = wp.id;
          yield this.loadReviews();
        }
      }
    });
  }
  loadReviews() {
    return __async(this, null, function* () {
      const data = yield this.wholesalerService.getWholesalerReviews(this.wholesalerId);
      this.reviews.set(data);
    });
  }
  static {
    this.\u0275fac = function WholesalerReviewsComponent_Factory(t) {
      return new (t || _WholesalerReviewsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WholesalerReviewsComponent, selectors: [["app-wholesaler-reviews"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 4, consts: [[1, "space-y-4"], [1, "text-lg", "font-bold"], [1, "ws-card", "p-4"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "flex", "items-center", "gap-2"], [1, "w-8", "h-8", "rounded-full", "bg-blue-50", "flex", "items-center", "justify-center"], [1, "material-icons", "text-sm", "text-blue-400"], [1, "font-medium", "text-sm"], [1, "text-xs", "text-[var(--ws-text-3)]"], [1, "flex", "gap-0.5", "mb-2"], [1, "material-icons", "text-sm", 3, "class"], [1, "text-sm", "text-[var(--ws-text-2)]"], [1, "material-icons", "text-sm"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function WholesalerReviewsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(4, WholesalerReviewsComponent_For_5_Template, 15, 7, "div", 2, _forTrack0, false, WholesalerReviewsComponent_ForEmpty_6_Template, 6, 3, "div", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "wholesaler.my_reviews"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.reviews());
      }
    }, dependencies: [FormsModule, TranslateModule, TranslatePipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WholesalerReviewsComponent, { className: "WholesalerReviewsComponent", filePath: "src/app/features/wholesaler/reviews/wholesaler-reviews.component.ts", lineNumber: 52 });
})();
export {
  WholesalerReviewsComponent
};
//# sourceMappingURL=chunk-TPSDV2YV.js.map
