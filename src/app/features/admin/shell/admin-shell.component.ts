import { Component, inject } from '@angular/core'
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { LanguageSwitcherComponent } from '../../../shared/components/language-switcher/language-switcher.component'
import { WaslaLogoComponent } from '../../../shared/components/wasla-logo/wasla-logo.component'

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    LanguageSwitcherComponent,
    WaslaLogoComponent,
  ],
  template: `
    <div class="min-h-[100dvh] flex flex-col bg-[var(--ws-bg)]">
      <!-- Top Bar -->
      <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-black/5 px-4 py-3">
        <div class="flex items-center justify-between max-w-5xl mx-auto">
          <app-wasla-logo />
          <div class="flex items-center gap-2">
            <app-language-switcher />
            <button class="p-2 rounded-full hover:bg-black/5" (click)="auth.logout()">
              <span class="material-icons text-[1.3rem] text-red-500">logout</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 pb-20 max-w-5xl mx-auto w-full px-4 py-4">
        <router-outlet />
      </main>

      <!-- Bottom Nav -->
      <nav class="fixed bottom-0 inset-x-0 bg-white border-t border-black/5 z-40 safe-bottom">
        <div class="flex justify-around items-center h-16 max-w-5xl mx-auto">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-blue-600"
              class="flex flex-col items-center gap-0.5 text-[var(--ws-text-3)] transition-colors"
            >
              <span class="material-icons text-[1.4rem]">{{ item.icon }}</span>
              <span class="text-[0.625rem] font-medium">{{ item.label | translate }}</span>
            </a>
          }
        </div>
      </nav>
    </div>
  `,
  styles: [`.safe-bottom { padding-bottom: env(safe-area-inset-bottom); }`],
})
export class AdminShellComponent {
  auth = inject(AuthService)

  navItems = [
    { path: '/admin/dashboard', icon: 'dashboard', label: 'nav.dashboard' },
    { path: '/admin/vendors', icon: 'factory', label: 'nav.vendors' },
    { path: '/admin/wholesalers', icon: 'groups', label: 'nav.wholesalers' },
    { path: '/admin/orders', icon: 'receipt_long', label: 'nav.orders' },
    { path: '/admin/create-user', icon: 'person_add', label: 'nav.create_user' },
  ]
}
