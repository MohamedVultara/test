import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe, DecimalPipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { Order } from '../../../shared/models'

@Component({
  selector: 'app-wholesaler-orders',
  standalone: true,
  imports: [TranslateModule, DatePipe, DecimalPipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'wholesaler.my_orders' | translate }}</h2>

      <!-- Status Filter -->
      <div class="flex gap-2 overflow-x-auto pb-1">
        @for (status of statuses; track status) {
          <button
            class="ws-badge whitespace-nowrap cursor-pointer"
            [class]="activeStatus() === status ? 'ws-badge--blue' : 'bg-black/5 text-[var(--ws-text-2)]'"
            (click)="filterByStatus(status)"
          >
            {{ 'status.' + status | translate }}
          </button>
        }
      </div>

      @for (order of filteredOrders(); track order.id) {
        <div class="ws-card p-4 space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs text-[var(--ws-text-3)]">#{{ order.id.slice(0, 8) }}</p>
              <p class="font-semibold text-sm mt-0.5">
                {{ order.vendor?.factory_name || 'Vendor' }}
              </p>
            </div>
            <span class="ws-badge" [class]="getStatusBadge(order.status)">
              {{ 'status.' + order.status | translate }}
            </span>
          </div>

          @if (order.items?.length) {
            <div class="space-y-1">
              @for (item of order.items; track item.id) {
                <div class="flex justify-between text-sm">
                  <span>{{ item.product?.name }} × {{ item.quantity }}</span>
                  <span class="font-medium">{{ item.subtotal | number: '1.0-0' }}</span>
                </div>
              }
            </div>
          }

          <div class="flex items-center justify-between pt-2 border-t border-black/5">
            <span class="font-bold">{{ order.total_amount | number: '1.0-0' }} {{ 'common.currency' | translate }}</span>
            <span class="text-xs text-[var(--ws-text-3)]">{{ order.created_at | date: 'short' }}</span>
          </div>

          @if (order.location_address) {
            <p class="text-xs text-[var(--ws-text-2)] flex items-center gap-1">
              <span class="material-icons text-xs">location_on</span>
              {{ order.location_address }}
            </p>
          }

          @if (order.status === 'pending') {
            <button
              class="ws-btn ws-btn--danger w-full text-sm"
              (click)="cancelOrder(order.id)"
            >
              {{ 'wholesaler.cancel_order' | translate }}
            </button>
          }
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">receipt_long</span>
          <p class="text-sm">{{ 'wholesaler.no_orders' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class WholesalerOrdersComponent implements OnInit {
  private auth = inject(AuthService)
  private wholesalerService = inject(WholesalerService)

  orders = signal<Order[]>([])
  filteredOrders = signal<Order[]>([])
  activeStatus = signal<string>('all')
  statuses = ['all', 'pending', 'confirmed', 'out_for_delivery', 'delivered', 'rejected', 'cancelled']
  private wholesalerId = ''

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const wp = await this.wholesalerService.getWholesalerProfile(profile.id)
      if (wp) {
        this.wholesalerId = wp.id
        await this.loadOrders()
      }
    }
  }

  async loadOrders() {
    const data = await this.wholesalerService.getMyOrders(this.wholesalerId)
    this.orders.set(data)
    this.applyFilter()
  }

  filterByStatus(status: string) {
    this.activeStatus.set(status)
    this.applyFilter()
  }

  applyFilter() {
    const s = this.activeStatus()
    this.filteredOrders.set(
      s === 'all' ? this.orders() : this.orders().filter((o) => o.status === s)
    )
  }

  async cancelOrder(orderId: string) {
    await this.wholesalerService.cancelOrder(orderId)
    await this.loadOrders()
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
