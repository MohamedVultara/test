import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe, DecimalPipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { VendorService } from '../../../core/services/vendor.service'
import { Order, OrderStatus } from '../../../shared/models'

@Component({
  selector: 'app-vendor-orders',
  standalone: true,
  imports: [TranslateModule, DatePipe, DecimalPipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'vendor.orders' | translate }}</h2>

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

      <!-- Orders List -->
      @for (order of filteredOrders(); track order.id) {
        <div class="ws-card p-4 space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs text-[var(--ws-text-3)]">#{{ order.id.slice(0, 8) }}</p>
              <p class="font-semibold text-sm mt-0.5">
                {{ order.wholesaler?.business_name || 'Wholesaler' }}
              </p>
            </div>
            <span class="ws-badge" [class]="getStatusBadge(order.status)">
              {{ 'status.' + order.status | translate }}
            </span>
          </div>

          <!-- Items -->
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

          @if (order.notes) {
            <p class="text-xs text-[var(--ws-text-2)] bg-black/[0.02] rounded-lg px-3 py-2">
              {{ order.notes }}
            </p>
          }

          <!-- Actions -->
          @if (order.status === 'pending') {
            <div class="flex gap-2">
              <button
                class="ws-btn ws-btn--primary flex-1 text-sm"
                (click)="updateStatus(order.id, 'confirmed')"
              >
                {{ 'vendor.confirm' | translate }}
              </button>
              <button
                class="ws-btn ws-btn--danger flex-1 text-sm"
                (click)="updateStatus(order.id, 'rejected')"
              >
                {{ 'vendor.reject' | translate }}
              </button>
            </div>
          }
          @if (order.status === 'confirmed') {
            <button
              class="ws-btn ws-btn--primary w-full text-sm"
              (click)="updateStatus(order.id, 'out_for_delivery')"
            >
              {{ 'vendor.ship' | translate }}
            </button>
          }
          @if (order.status === 'out_for_delivery') {
            <button
              class="ws-btn ws-btn--primary w-full text-sm"
              (click)="updateStatus(order.id, 'delivered')"
            >
              {{ 'vendor.mark_delivered' | translate }}
            </button>
          }
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">receipt_long</span>
          <p class="text-sm">{{ 'vendor.no_orders' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class VendorOrdersComponent implements OnInit {
  private auth = inject(AuthService)
  private vendorService = inject(VendorService)

  orders = signal<Order[]>([])
  filteredOrders = signal<Order[]>([])
  activeStatus = signal<string>('all')

  statuses = ['all', 'pending', 'confirmed', 'out_for_delivery', 'delivered', 'rejected', 'cancelled']
  private vendorId = ''

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const vp = await this.vendorService.getVendorProfile(profile.id)
      if (vp) {
        this.vendorId = vp.id
        await this.loadOrders()
      }
    }
  }

  async loadOrders() {
    const data = await this.vendorService.getVendorOrders(this.vendorId)
    this.orders.set(data)
    this.applyFilter()
  }

  filterByStatus(status: string) {
    this.activeStatus.set(status)
    this.applyFilter()
  }

  applyFilter() {
    const status = this.activeStatus()
    if (status === 'all') {
      this.filteredOrders.set(this.orders())
    } else {
      this.filteredOrders.set(
        this.orders().filter((o) => o.status === status)
      )
    }
  }

  async updateStatus(orderId: string, status: string) {
    await this.vendorService.updateOrderStatus(orderId, status)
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
