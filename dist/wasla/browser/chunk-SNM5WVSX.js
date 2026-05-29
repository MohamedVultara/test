import {
  Router
} from "./chunk-JGCNTYD6.js";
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
  __async
} from "./chunk-LJ4VCL4A.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  constructor() {
    this.sb = inject(SupabaseService);
    this.router = inject(Router);
    this.toast = inject(ToastService);
    this.currentUser = signal(null);
    this.profile = signal(null);
    this.isLoading = signal(true);
    this.role = computed(() => this.profile()?.role ?? null);
    this.isAuthenticated = computed(() => !!this.currentUser());
    this.sb.auth.onAuthStateChange((event, session) => __async(this, null, function* () {
      this.currentUser.set(session?.user ?? null);
      if (session?.user) {
        yield this.loadProfile(session.user.id);
      } else {
        this.profile.set(null);
      }
      this.isLoading.set(false);
    }));
  }
  loadProfile(userId) {
    return __async(this, null, function* () {
      const { data } = yield this.sb.from("profiles").select("*").eq("id", userId).single();
      this.profile.set(data);
    });
  }
  login(email, password) {
    return __async(this, null, function* () {
      const { error } = yield this.sb.auth.signInWithPassword({
        email,
        password
      });
      if (error) {
        this.toast.error(error.message);
        return false;
      }
      yield this.navigateByRole();
      return true;
    });
  }
  register(dto) {
    return __async(this, null, function* () {
      const { data, error } = yield this.sb.auth.signUp({
        email: dto.email,
        password: dto.password,
        options: {
          data: {
            role: dto.role,
            full_name: dto.full_name,
            phone: dto.phone,
            city: dto.city,
            factory_name: dto.factory_name,
            business_name: dto.business_name
          }
        }
      });
      if (error) {
        this.toast.error(error.message);
        return null;
      }
      return data;
    });
  }
  logout() {
    return __async(this, null, function* () {
      yield this.sb.auth.signOut();
      this.currentUser.set(null);
      this.profile.set(null);
      this.router.navigate(["/auth/login"]);
    });
  }
  navigateByRole() {
    return __async(this, null, function* () {
      const role = this.role();
      if (role === "vendor") {
        this.router.navigate(["/vendor"]);
      } else if (role === "wholesaler") {
        this.router.navigate(["/wholesaler"]);
      } else if (role === "admin") {
        this.router.navigate(["/admin"]);
      }
    });
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-SNM5WVSX.js.map
