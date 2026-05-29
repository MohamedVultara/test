import { Component, inject } from '@angular/core'
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { NotificationBellComponent } from '../../../shared/components/notification-bell/notification-bell.component'
import { LanguageSwitcherComponent } from '../../../shared/components/language-switcher/language-switcher.component'
import { WaslaLogoComponent } from '../../../shared/components/wasla-logo/wasla-logo.component'

@Component({
  selector: 'app-wholesaler-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    NotificationBellComponent,
    LanguageSwitcherComponent,
    WaslaLogoComponent,
  ],
  template: `
    <div class="min-h-[100dvh] flex flex-col bg-[var(--ws-bg)]">
      <!-- Top Bar -->
      <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-black/5 px-4 py-3">
        <div class="flex items-center justify-between max-w-4xl mx-auto">
          <app-wasla-logo />
          <div class="flex items-center gap-2">
            <app-notification-bell />
            <app-language-switcher />
            <button class="p-2 rounded-full hover:bg-black/5" (click)="auth.logout()">
              <span class="material-icons text-[1.3rem] text-red-500">logout</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 pb-20 max-w-4xl mx-auto w-full px-4 py-4">
        <router-outlet />
      </main>

      <!-- Bottom Nav -->
      <nav class="fixed bottom-0 inset-x-0 bg-white border-t border-black/5 z-40 safe-bottom">
        <div class="flex justify-around items-center h-16 max-w-4xl mx-auto">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-blue-600"
              class="flex flex-col items-center gap-0.5 text-[var(--ws-text-3)] transition-colors relative"
            >
              <span class="material-icons text-[1.4rem]">{{ item.icon }}</span>
              @if (item.path === '/wholesaler/cart' && wholesalerService.cartCount() > 0) {
                <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[0.55rem] font-bold rounded-full flex items-center justify-center">
                  {{ wholesalerService.cartCount() }}
                </span>
              }
              <span class="text-[0.625rem] font-medium">{{ item.label | translate }}</span>
            </a>
          }
        </div>
      </nav>
    </div>
  `,
  styles: [
    `
      .safe-bottom {
        padding-bottom: env(safe-area-inset-bottom);
      }
    `,
  ],
})
export class WholesalerShellComponent {
  auth = inject(AuthService)
  wholesalerService = inject(WholesalerService)

  navItems = [
    { path: '/wholesaler/vendors', icon: 'storefront', label: 'nav.vendors' },
    { path: '/wholesaler/cart', icon: 'shopping_cart', label: 'nav.cart' },
    { path: '/wholesaler/orders', icon: 'receipt_long', label: 'nav.orders' },
    { path: '/wholesaler/reviews', icon: 'star', label: 'nav.reviews' },
  ]
}
