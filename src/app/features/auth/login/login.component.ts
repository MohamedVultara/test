import { Component, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { WaslaLogoComponent } from '../../../shared/components/wasla-logo/wasla-logo.component'
import { LanguageSwitcherComponent } from '../../../shared/components/language-switcher/language-switcher.component'

@Component({
  selector: 'app-login',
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
        <div class="flex justify-center mb-8">
          <app-wasla-logo />
        </div>

        <div class="ws-card p-6">
          <h1 class="text-xl font-bold mb-1">{{ 'auth.login' | translate }}</h1>
          <p class="text-sm text-[var(--ws-text-3)] mb-6">
            {{ 'auth.login_subtitle' | translate }}
          </p>

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <div>
              <label class="ws-label mb-1 block">{{ 'auth.email' | translate }}</label>
              <input
                type="email"
                class="ws-input"
                [(ngModel)]="email"
                name="email"
                required
              />
            </div>

            <div>
              <label class="ws-label mb-1 block">{{ 'auth.password' | translate }}</label>
              <input
                type="password"
                class="ws-input"
                [(ngModel)]="password"
                name="password"
                required
              />
            </div>

            <button
              type="submit"
              class="ws-btn ws-btn--primary w-full mt-2"
              [disabled]="loading()"
            >
              @if (loading()) {
                <span class="material-icons animate-spin text-base mr-2">refresh</span>
              }
              {{ 'auth.login' | translate }}
            </button>
          </form>

          <p class="text-center text-sm mt-4 text-[var(--ws-text-3)]">
            {{ 'auth.no_account' | translate }}
            <a routerLink="/auth/register" class="text-blue-600 font-medium hover:underline">
              {{ 'auth.register' | translate }}
            </a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService)
  private router = inject(Router)

  email = ''
  password = ''
  loading = signal(false)

  async onSubmit() {
    if (!this.email || !this.password) return
    this.loading.set(true)
    await this.auth.login(this.email, this.password)
    this.loading.set(false)
  }
}
