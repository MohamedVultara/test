import { Component, inject, signal } from '@angular/core'
import { Router } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { DecimalPipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { CreateOrderDto } from '../../../shared/models'
import { ToastService } from '../../../core/services/toast.service'

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, TranslateModule, DecimalPipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'wholesaler.cart' | translate }}</h2>

      @if (wholesalerService.cart().length > 0) {
        <!-- Cart Items -->
        @for (item of wholesalerService.cart(); track item.productId) {
          <div class="ws-card p-4">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h3 class="font-semibold text-sm">{{ item.productName }}</h3>
                <p class="text-xs text-[var(--ws-text-3)]">{{ item.vendorName }}</p>
                <p class="text-sm font-bold text-blue-600 mt-1">
                  {{ item.price | number: '1.0-0' }} {{ 'common.currency' | translate }}
                </p>
              </div>
              <button
                class="p-1 rounded-lg hover:bg-red-50"
                (click)="wholesalerService.removeFromCart(item.productId)"
              >
                <span class="material-icons text-red-500 text-base">close</span>
              </button>
            </div>
            <div class="flex items-center gap-2 mt-2">
              <button
                class="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center"
                (click)="wholesalerService.updateCartQuantity(item.productId, item.quantity - 1)"
              >
                <span class="material-icons text-sm">remove</span>
              </button>
              <span class="text-sm font-medium w-8 text-center">{{ item.quantity }}</span>
              <button
                class="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center"
                (click)="wholesalerService.updateCartQuantity(item.productId, item.quantity + 1)"
              >
                <span class="material-icons text-sm">add</span>
              </button>
              <span class="text-sm font-medium ml-auto">
                {{ item.price * item.quantity | number: '1.0-0' }} {{ 'common.currency' | translate }}
              </span>
            </div>
          </div>
        }

        <!-- Total -->
        <div class="ws-card p-4">
          <div class="flex justify-between items-center">
            <span class="font-bold">{{ 'wholesaler.total' | translate }}</span>
            <span class="text-lg font-bold text-blue-600">
              {{ wholesalerService.cartTotal() | number: '1.0-0' }} {{ 'common.currency' | translate }}
            </span>
          </div>
        </div>

        <!-- Delivery Location -->
        <div class="ws-card p-4 space-y-3">
          <h3 class="font-semibold text-sm">{{ 'wholesaler.delivery_location' | translate }}</h3>
          <div>
            <label class="ws-label mb-1 block">{{ 'wholesaler.address' | translate }}</label>
            <input type="text" class="ws-input" [(ngModel)]="locationAddress" />
          </div>
          <button class="ws-btn ws-btn--subtle w-full text-sm" (click)="getMyLocation()">
            <span class="material-icons text-base mr-1">my_location</span>
            {{ 'wholesaler.use_my_location' | translate }}
          </button>
          @if (locationLat && locationLng) {
            <p class="text-xs text-green-600 flex items-center gap-1">
              <span class="material-icons text-sm">check_circle</span>
              {{ 'wholesaler.location_set' | translate }} ({{ locationLat.toFixed(4) }}, {{ locationLng.toFixed(4) }})
            </p>
          }
        </div>

        <!-- Notes -->
        <div class="ws-card p-4">
          <label class="ws-label mb-1 block">{{ 'wholesaler.order_notes' | translate }}</label>
          <textarea
            class="ws-input min-h-[60px]"
            [(ngModel)]="notes"
            [placeholder]="'wholesaler.notes_placeholder' | translate"
          ></textarea>
        </div>

        <!-- Place Order -->
        <button
          class="ws-btn ws-btn--primary w-full"
          (click)="placeOrder()"
          [disabled]="placing()"
        >
          @if (placing()) {
            <span class="material-icons animate-spin text-base mr-2">refresh</span>
          }
          {{ 'wholesaler.place_order' | translate }}
        </button>
      } @else {
        <div class="text-center py-16 text-[var(--ws-text-3)]">
          <span class="material-icons text-5xl mb-3">shopping_cart</span>
          <p class="text-sm">{{ 'wholesaler.cart_empty' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class CartComponent {
  private auth = inject(AuthService)
  private router = inject(Router)
  private toast = inject(ToastService)
  wholesalerService = inject(WholesalerService)

  locationLat: number | null = null
  locationLng: number | null = null
  locationAddress = ''
  notes = ''
  placing = signal(false)

  getMyLocation() {
    if (!navigator.geolocation) {
      this.toast.error('Geolocation not supported')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.locationLat = pos.coords.latitude
        this.locationLng = pos.coords.longitude
        this.toast.success('Location captured')
      },
      () => {
        this.toast.error('Could not get location')
      }
    )
  }

  async placeOrder() {
    const cart = this.wholesalerService.cart()
    if (cart.length === 0) return

    // Group cart items by vendor
    const vendorGroups = new Map<string, typeof cart>()
    for (const item of cart) {
      const existing = vendorGroups.get(item.vendorId) || []
      existing.push(item)
      vendorGroups.set(item.vendorId, existing)
    }

    this.placing.set(true)

    for (const [vendorId, items] of vendorGroups) {
      const dto: CreateOrderDto = {
        vendorId,
        notes: this.notes,
        locationLat: this.locationLat,
        locationLng: this.locationLng,
        locationAddress: this.locationAddress || null,
        items,
      }
      await this.wholesalerService.placeOrder(dto)
    }

    this.placing.set(false)
    this.router.navigate(['/wholesaler/orders'])
  }
}
