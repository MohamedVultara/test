import { Component, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { ToastService } from '../../../core/services/toast.service'
import { WaslaLogoComponent } from '../../../shared/components/wasla-logo/wasla-logo.component'
import { LanguageSwitcherComponent } from '../../../shared/components/language-switcher/language-switcher.component'
import { RegisterDto, UserRole } from '../../../shared/models'

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    TranslateModule,
    WaslaLogoComponent,
    LanguageSwitcherComponent,
  ],
  template: `
    <div class="min-h-[100dvh] flex flex-col items-center justify-center p-6 bg-[var(--ws-bg)]">
      <div class="absolute top-4 right-4">
        <app-language-switcher />
      </div>

      <div class="w-full max-w-sm">
        <div class="flex justify-center mb-6">
          <app-wasla-logo />
        </div>

        <div class="ws-card p-6">
          <h1 class="text-xl font-bold mb-1">{{ 'auth.register' | translate }}</h1>
          <p class="text-sm text-[var(--ws-text-3)] mb-5">
            {{ 'auth.register_subtitle' | translate }}
          </p>

          <!-- Step indicator -->
          <div class="flex gap-1 mb-5">
            @for (s of [1, 2]; track s) {
              <div
                class="h-1 flex-1 rounded-full transition-colors"
                [class]="step() >= s ? 'bg-blue-600' : 'bg-black/10'"
              ></div>
            }
          </div>

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <!-- Step 1: Role & Credentials -->
            @if (step() === 1) {
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.role' | translate }}</label>
                <select class="ws-input" [(ngModel)]="form.role" name="role">
                  <option value="vendor">{{ 'roles.vendor' | translate }}</option>
                  <option value="wholesaler">{{ 'roles.wholesaler' | translate }}</option>
                </select>
              </div>
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.email' | translate }}</label>
                <input type="email" class="ws-input" [(ngModel)]="form.email" name="email" required />
              </div>
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.password' | translate }}</label>
                <input type="password" class="ws-input" [(ngModel)]="form.password" name="password" required />
              </div>
              <button type="button" class="ws-btn ws-btn--primary w-full" (click)="nextStep()">
                {{ 'common.next' | translate }}
              </button>
            }

            <!-- Step 2: Personal Info -->
            @if (step() === 2) {
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.full_name' | translate }}</label>
                <input type="text" class="ws-input" [(ngModel)]="form.full_name" name="full_name" required />
              </div>
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.phone' | translate }}</label>
                <input type="tel" class="ws-input" [(ngModel)]="form.phone" name="phone" required />
              </div>
              <div>
                <label class="ws-label mb-1 block">{{ 'auth.city' | translate }}</label>
                <input type="text" class="ws-input" [(ngModel)]="form.city" name="city" required />
              </div>
              @if (form.role === 'vendor') {
                <div>
                  <label class="ws-label mb-1 block">{{ 'auth.factory_name' | translate }}</label>
                  <input type="text" class="ws-input" [(ngModel)]="form.factory_name" name="factory_name" required />
                </div>
              }
              @if (form.role === 'wholesaler') {
                <div>
                  <label class="ws-label mb-1 block">{{ 'auth.business_name' | translate }}</label>
                  <input type="text" class="ws-input" [(ngModel)]="form.business_name" name="business_name" required />
                </div>
              }
              <p class="text-xs text-[var(--ws-text-3)] mb-3">
                {{ 'auth.admin_review' | translate }}
              </p>
              <div class="flex gap-2">
                <button type="button" class="ws-btn ws-btn--subtle flex-1" (click)="prevStep()">
                  {{ 'common.back' | translate }}
                </button>
                <button type="submit" class="ws-btn ws-btn--primary flex-1" [disabled]="loading()">
                  @if (loading()) {
                    <span class="material-icons animate-spin text-base mr-2">refresh</span>
                  }
                  {{ 'auth.register' | translate }}
                </button>
              </div>
            }
          </form>

          <p class="text-center text-sm mt-4 text-[var(--ws-text-3)]">
            {{ 'auth.have_account' | translate }}
            <a routerLink="/auth/login" class="text-blue-600 font-medium hover:underline">
              {{ 'auth.login' | translate }}
            </a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  private auth = inject(AuthService)
  private toast = inject(ToastService)
  private router = inject(Router)

  step = signal(1)
  loading = signal(false)

  form: RegisterDto = {
    email: '',
    password: '',
    role: 'wholesaler' as UserRole,
    full_name: '',
    phone: '',
    city: '',
    factory_name: '',
    business_name: '',
  }

  nextStep() {
    if (this.step() < 2) this.step.update((s) => s + 1)
  }

  prevStep() {
    if (this.step() > 1) this.step.update((s) => s - 1)
  }

  async onSubmit() {
    if (this.step() < 2) {
      this.nextStep()
      return
    }

    this.loading.set(true)
    const data = await this.auth.register(this.form)
    if (data) {
      this.toast.success('Registration successful! Your account will be reviewed by admin.')
      this.router.navigate(['/auth/login'])
    }
    this.loading.set(false)
  }
}
