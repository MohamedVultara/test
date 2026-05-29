import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DecimalPipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { VendorService } from '../../../core/services/vendor.service'
import { NotificationService } from '../../../core/services/notification.service'

@Component({
  selector: 'app-vendor-dashboard',
  standalone: true,
  imports: [TranslateModule, DecimalPipe],
  template: `
    <div class="space-y-6">
      <!-- Welcome -->
      <div class="ws-hero-card">
        <div class="ws-hero-card__glow"></div>
        <div class="relative z-10">
          <h1 class="text-xl font-bold">
            {{ 'vendor.welcome' | translate }},
            {{ auth.profile()?.full_name }}
          </h1>
          <p class="text-sm text-[var(--ws-text-2)] mt-1">
            {{ 'vendor.dashboard_subtitle' | translate }}
          </p>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 gap-3">
        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-blue-500 text-lg">inventory_2</span>
            <span class="ws-label">{{ 'vendor.products' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalProducts }}</p>
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-green-500 text-lg">receipt_long</span>
            <span class="ws-label">{{ 'vendor.orders' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalOrders }}</p>
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-amber-500 text-lg">pending</span>
            <span class="ws-label">{{ 'vendor.pending' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().pendingOrders }}</p>
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-yellow-500 text-lg">star</span>
            <span class="ws-label">{{ 'vendor.rating' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().avgRating | number: '1.1-1' }}</p>
          <p class="text-xs text-[var(--ws-text-3)]">{{ stats().totalReviews }} {{ 'vendor.reviews' | translate }}</p>
        </div>
      </div>

      <!-- Revenue -->
      <div class="ws-card p-4">
        <div class="flex items-center gap-2 mb-2">
          <span class="material-icons text-emerald-500 text-lg">payments</span>
          <span class="ws-label">{{ 'vendor.revenue' | translate }}</span>
        </div>
        <p class="text-2xl font-bold">{{ stats().totalRevenue | number: '1.0-0' }} {{ 'common.currency' | translate }}</p>
      </div>
    </div>
  `,
})
export class VendorDashboardComponent implements OnInit {
  auth = inject(AuthService)
  private vendorService = inject(VendorService)
  private notifService = inject(NotificationService)

  stats = signal({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
    avgRating: 0,
    totalReviews: 0,
  })

  async ngOnInit() {
    this.notifService.subscribe()
    const profile = this.auth.profile()
    if (profile) {
      const vendorProfile = await this.vendorService.getVendorProfile(
        profile.id
      )
      if (vendorProfile) {
        const data = await this.vendorService.getDashboardStats(vendorProfile.id)
        this.stats.set(data)
      }
    }
  }
}
