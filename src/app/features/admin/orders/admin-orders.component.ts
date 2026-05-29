import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe, DecimalPipe } from '@angular/common'
import { AdminService } from '../../../core/services/admin.service'
import { Order } from '../../../shared/models'

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [TranslateModule, DatePipe, DecimalPipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'admin.all_orders' | translate }}</h2>

      @for (order of orders(); track order.id) {
        <div class="ws-card p-4 space-y-2">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs text-[var(--ws-text-3)]">#{{ order.id.slice(0, 8) }}</p>
              <p class="text-sm font-medium mt-0.5">
                {{ order.vendor?.factory_name || 'Vendor' }} → {{ order.wholesaler?.business_name || 'Wholesaler' }}
              </p>
            </div>
            <span class="ws-badge" [class]="getStatusBadge(order.status)">
              {{ 'status.' + order.status | translate }}
            </span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="font-bold">{{ order.total_amount | number: '1.0-0' }} {{ 'common.currency' | translate }}</span>
            <span class="text-xs text-[var(--ws-text-3)]">{{ order.created_at | date: 'short' }}</span>
          </div>
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">receipt_long</span>
          <p class="text-sm">{{ 'admin.no_orders' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class AdminOrdersComponent implements OnInit {
  private adminService = inject(AdminService)
  orders = signal<Order[]>([])

  async ngOnInit() {
    const data = await this.adminService.getAllOrders()
    this.orders.set(data)
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'pending': return 'ws-badge--amber'
      case 'confirmed': return 'ws-badge--blue'
      case 'out_for_delivery': return 'ws-badge--blue'
      case 'delivered': return 'ws-badge--green'
      case 'rejected': return 'ws-badge--red'
      case 'cancelled': return 'ws-badge--red'
      default: return ''
    }
  }
}
