import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DecimalPipe } from '@angular/common'
import { AdminService } from '../../../core/services/admin.service'

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [TranslateModule, DecimalPipe],
  template: `
    <div class="space-y-6">
      <div class="ws-hero-card">
        <div class="ws-hero-card__glow"></div>
        <div class="relative z-10">
          <h1 class="text-xl font-bold">{{ 'admin.dashboard' | translate }}</h1>
          <p class="text-sm text-[var(--ws-text-2)] mt-1">{{ 'admin.dashboard_subtitle' | translate }}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-blue-500 text-lg">factory</span>
            <span class="ws-label">{{ 'admin.vendors' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalVendors }}</p>
          @if (stats().pendingVendors > 0) {
            <span class="ws-badge ws-badge--amber text-[0.6rem] mt-1">
              {{ stats().pendingVendors }} {{ 'admin.pending' | translate }}
            </span>
          }
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-indigo-500 text-lg">groups</span>
            <span class="ws-label">{{ 'admin.wholesalers' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalWholesalers }}</p>
          @if (stats().pendingWholesalers > 0) {
            <span class="ws-badge ws-badge--amber text-[0.6rem] mt-1">
              {{ stats().pendingWholesalers }} {{ 'admin.pending' | translate }}
            </span>
          }
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-green-500 text-lg">receipt_long</span>
            <span class="ws-label">{{ 'admin.orders' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalOrders }}</p>
        </div>

        <div class="ws-card p-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="material-icons text-emerald-500 text-lg">payments</span>
            <span class="ws-label">{{ 'admin.revenue' | translate }}</span>
          </div>
          <p class="text-2xl font-bold">{{ stats().totalRevenue | number: '1.0-0' }}</p>
        </div>
      </div>
    </div>
  `,
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService)

  stats = signal({
    totalVendors: 0,
    totalWholesalers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingVendors: 0,
    pendingWholesalers: 0,
  })

  async ngOnInit() {
    const data = await this.adminService.getDashboardStats()
    this.stats.set(data)
  }
}
