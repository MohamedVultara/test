import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  DecimalPipe,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-2Z6RCTZX.js";
import {
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/features/vendor/products/product-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ProductListComponent_Conditional_10_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r3 = ctx.$implicit;
    \u0275\u0275property("value", page_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r3.title);
  }
}
function ProductListComponent_Conditional_10_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
  }
}
function ProductListComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div")(2, "label", 8);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 9);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.page_id, $event) || (ctx_r1.formData.page_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(6, ProductListComponent_Conditional_10_For_7_Template, 2, 2, "option", 10, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div")(9, "label", 8);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.name, $event) || (ctx_r1.formData.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "label", 8);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "textarea", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_textarea_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.description, $event) || (ctx_r1.formData.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div")(20, "label", 8);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.price, $event) || (ctx_r1.formData.price = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div")(25, "label", 8);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.available_amount, $event) || (ctx_r1.formData.available_amount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div")(30, "label", 8);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Conditional_10_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formData.min_order_amount, $event) || (ctx_r1.formData.min_order_amount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 17);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div")(38, "label", 8);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 18);
    \u0275\u0275listener("change", function ProductListComponent_Conditional_10_Template_input_change_41_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "label", 8);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "input", 19);
    \u0275\u0275listener("change", function ProductListComponent_Conditional_10_Template_input_change_46_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onVideoSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 20);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_10_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProduct());
    });
    \u0275\u0275template(48, ProductListComponent_Conditional_10_Conditional_48_Template, 2, 0, "span", 21);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 18, "vendor.page"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.page_id);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pages());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 20, "product.name"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 22, "product.description"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 24, "product.price"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.price);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 26, "product.available"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.available_amount);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 28, "product.min_order"));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formData.min_order_amount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 30, "product.min_order_hint"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 32, "product.image"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 34, "product.video"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(48, ctx_r1.saving() ? 48 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(50, 36, ctx_r1.editingId ? "common.update" : "common.save"), " ");
  }
}
function ProductListComponent_For_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 23);
  }
  if (rf & 2) {
    const product_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", product_r5.image_url, \u0275\u0275sanitizeUrl);
  }
}
function ProductListComponent_For_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span", 34);
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd()();
  }
}
function ProductListComponent_For_12_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("\xB7 ", \u0275\u0275pipeBind1(2, 2, "product.min"), ": ", product_r5.min_order_amount, "");
  }
}
function ProductListComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 22);
    \u0275\u0275template(2, ProductListComponent_For_12_Conditional_2_Template, 1, 1, "img", 23)(3, ProductListComponent_For_12_Conditional_3_Template, 3, 0);
    \u0275\u0275elementStart(4, "div", 24)(5, "h3", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 26);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 27)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ProductListComponent_For_12_Conditional_15_Template, 3, 4, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 28)(17, "button", 29);
    \u0275\u0275listener("click", function ProductListComponent_For_12_Template_button_click_17_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editProduct(product_r5));
    });
    \u0275\u0275elementStart(18, "span", 30);
    \u0275\u0275text(19, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 31);
    \u0275\u0275listener("click", function ProductListComponent_For_12_Template_button_click_20_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteProduct(product_r5.id));
    });
    \u0275\u0275elementStart(21, "span", 32);
    \u0275\u0275text(22, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const product_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, product_r5.image_url ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(product_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(9, 7, product_r5.price, "1.0-0"), " ", \u0275\u0275pipeBind1(10, 10, "common.currency"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(14, 12, "product.stock"), ": ", product_r5.available_amount, "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(15, product_r5.min_order_amount ? 15 : -1);
  }
}
function ProductListComponent_ForEmpty_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 35);
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 36);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "vendor.no_products"));
  }
}
var ProductListComponent = class _ProductListComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.vendorService = inject(VendorService);
    this.products = signal([]);
    this.pages = signal([]);
    this.showForm = signal(false);
    this.saving = signal(false);
    this.editingId = "";
    this.imageFile = null;
    this.videoFile = null;
    this.vendorId = "";
    this.formData = {
      page_id: "",
      name: "",
      description: "",
      price: 0,
      available_amount: 0,
      min_order_amount: null
    };
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const profile = this.auth.profile();
      if (profile) {
        const vp = yield this.vendorService.getVendorProfile(profile.id);
        if (vp) {
          this.vendorId = vp.id;
          yield this.load();
        }
      }
    });
  }
  load() {
    return __async(this, null, function* () {
      const [products, pages] = yield Promise.all([
        this.vendorService.getProducts(this.vendorId),
        this.vendorService.getPages(this.vendorId)
      ]);
      this.products.set(products);
      this.pages.set(pages);
      if (pages.length > 0 && !this.formData.page_id) {
        this.formData.page_id = pages[0].id;
      }
    });
  }
  onImageSelected(event) {
    const input = event.target;
    if (input.files?.length)
      this.imageFile = input.files[0];
  }
  onVideoSelected(event) {
    const input = event.target;
    if (input.files?.length)
      this.videoFile = input.files[0];
  }
  editProduct(product) {
    this.editingId = product.id;
    this.formData = {
      page_id: product.page_id,
      name: product.name,
      description: product.description || "",
      price: product.price,
      available_amount: product.available_amount,
      min_order_amount: product.min_order_amount
    };
    this.showForm.set(true);
  }
  saveProduct() {
    return __async(this, null, function* () {
      if (!this.formData.name || !this.formData.page_id)
        return;
      this.saving.set(true);
      let imageUrl = null;
      let videoUrl = null;
      if (this.imageFile) {
        const path = `products/${this.vendorId}/${Date.now()}_${this.imageFile.name}`;
        imageUrl = yield this.vendorService.uploadFile("product-media", path, this.imageFile);
      }
      if (this.videoFile) {
        const path = `products/${this.vendorId}/${Date.now()}_${this.videoFile.name}`;
        videoUrl = yield this.vendorService.uploadFile("product-media", path, this.videoFile);
      }
      const payload = {
        vendor_id: this.vendorId,
        page_id: this.formData.page_id,
        name: this.formData.name,
        description: this.formData.description || null,
        price: this.formData.price,
        available_amount: this.formData.available_amount,
        min_order_amount: this.formData.min_order_amount || null
      };
      if (imageUrl)
        payload.image_url = imageUrl;
      if (videoUrl)
        payload.video_url = videoUrl;
      if (this.editingId) {
        yield this.vendorService.updateProduct(this.editingId, payload);
      } else {
        yield this.vendorService.createProduct(payload);
      }
      this.resetForm();
      this.saving.set(false);
      yield this.load();
    });
  }
  deleteProduct(id) {
    return __async(this, null, function* () {
      yield this.vendorService.deleteProduct(id);
      yield this.load();
    });
  }
  resetForm() {
    this.editingId = "";
    this.imageFile = null;
    this.videoFile = null;
    this.formData = {
      page_id: this.pages().length > 0 ? this.pages()[0].id : "",
      name: "",
      description: "",
      price: 0,
      available_amount: 0,
      min_order_amount: null
    };
    this.showForm.set(false);
  }
  static {
    this.\u0275fac = function ProductListComponent_Factory(t) {
      return new (t || _ProductListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductListComponent, selectors: [["app-product-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 9, consts: [[1, "space-y-4"], [1, "flex", "items-center", "justify-between"], [1, "text-lg", "font-bold"], [1, "ws-btn", "ws-btn--primary", "text-sm", 3, "click"], [1, "material-icons", "text-base", "mr-1"], [1, "ws-card", "p-4", "space-y-3"], [1, "ws-card", "p-4"], [1, "text-center", "py-12", "text-[var(--ws-text-3)]"], [1, "ws-label", "mb-1", "block"], ["name", "page_id", 1, "ws-input", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "text", "name", "name", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["name", "desc", 1, "ws-input", "min-h-[60px]", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-3"], ["type", "number", "name", "price", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "available", 1, "ws-input", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "min_order", 1, "ws-input", 3, "ngModelChange", "ngModel"], [1, "text-xs", "text-[var(--ws-text-3)]", "mt-1"], ["type", "file", "accept", "image/*", 1, "ws-input", "text-sm", 3, "change"], ["type", "file", "accept", "video/*", 1, "ws-input", "text-sm", 3, "change"], [1, "ws-btn", "ws-btn--primary", "w-full", 3, "click", "disabled"], [1, "material-icons", "animate-spin", "text-base", "mr-2"], [1, "flex", "gap-3"], ["alt", "", 1, "w-16", "h-16", "rounded-lg", "object-cover", "flex-shrink-0", 3, "src"], [1, "flex-1", "min-w-0"], [1, "font-semibold", "text-sm", "truncate"], [1, "text-sm", "font-bold", "text-blue-600", "mt-0.5"], [1, "flex", "items-center", "gap-2", "mt-1", "text-xs", "text-[var(--ws-text-3)]"], [1, "flex", "flex-col", "gap-1"], [1, "p-1.5", "rounded-lg", "hover:bg-black/5", 3, "click"], [1, "material-icons", "text-base"], [1, "p-1.5", "rounded-lg", "hover:bg-red-50", 3, "click"], [1, "material-icons", "text-base", "text-red-500"], [1, "w-16", "h-16", "rounded-lg", "bg-blue-50", "flex", "items-center", "justify-center", "flex-shrink-0"], [1, "material-icons", "text-blue-300"], [1, "material-icons", "text-4xl", "mb-2"], [1, "text-sm"]], template: function ProductListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 3);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_5_listener() {
          return ctx.showForm.set(!ctx.showForm());
        });
        \u0275\u0275elementStart(6, "span", 4);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, ProductListComponent_Conditional_10_Template, 51, 38, "div", 5);
        \u0275\u0275repeaterCreate(11, ProductListComponent_For_12_Template, 23, 14, "div", 6, _forTrack0, false, ProductListComponent_ForEmpty_13_Template, 6, 3, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, "vendor.products"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.showForm() ? "close" : "add");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 7, ctx.showForm() ? "common.cancel" : "vendor.add_product"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(10, ctx.showForm() ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.products());
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, TranslateModule, TranslatePipe, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductListComponent, { className: "ProductListComponent", filePath: "src/app/features/vendor/products/product-list.component.ts", lineNumber: 124 });
})();
export {
  ProductListComponent
};
//# sourceMappingURL=chunk-J3TSZFCJ.js.map
