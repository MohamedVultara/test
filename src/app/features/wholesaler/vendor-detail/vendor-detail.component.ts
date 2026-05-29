import { Component, inject, OnInit, signal } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { TranslateModule } from '@ngx-translate/core'
import { DecimalPipe } from '@angular/common'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { VendorProfile, Product, CartItem } from '../../../shared/models'

@Component({
  selector: 'app-vendor-detail',
  standalone: true,
  imports: [TranslateModule, DecimalPipe],
  template: `
    <div class="space-y-4">
      @if (vendor()) {
        <!-- Vendor Header -->
        <div class="ws-hero-card">
          <div class="ws-hero-card__glow"></div>
          <div class="relative z-10 flex gap-4 items-center">
            @if (vendor()!.logo_url) {
              <img [src]="vendor()!.logo_url" class="w-16 h-16 rounded-xl object-cover" alt="" />
            } @else {
              <div class="w-16 h-16 rounded-xl bg-white/60 flex items-center justify-center">
                <span class="material-icons text-blue-400 text-2xl">factory</span>
              </div>
            }
            <div>
              <h1 class="text-xl font-bold">{{ vendor()!.factory_name }}</h1>
              @if (vendor()!.city) {
                <p class="text-sm text-[var(--ws-text-2)] flex items-center gap-1 mt-0.5">
                  <span class="material-icons text-xs">location_on</span>
                  {{ vendor()!.city }}
                </p>
              }
              <div class="flex items-center gap-1 mt-1">
                <span class="material-icons text-yellow-400 text-sm">star</span>
                <span class="text-sm font-medium">{{ vendor()!.rating.toFixed(1) }}</span>
                <span class="text-xs text-[var(--ws-text-3)]">({{ vendor()!.total_reviews }})</span>
              </div>
            </div>
          </div>
          @if (vendor()!.description) {
            <p class="relative z-10 text-sm text-[var(--ws-text-2)] mt-3">{{ vendor()!.description }}</p>
          }
        </div>

        <!-- Products -->
        <h2 class="text-base font-bold">{{ 'wholesaler.available_products' | translate }}</h2>

        @for (product of products(); track product.id) {
          <div class="ws-card p-4">
            <div class="flex gap-3">
              @if (product.image_url) {
                <img [src]="product.image_url" class="w-20 h-20 rounded-lg object-cover flex-shrink-0" alt="" />
              } @else {
                <div class="w-20 h-20 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <span class="material-icons text-blue-300 text-2xl">image</span>
                </div>
              }
              <div class="flex-1 min-w-0">
                <h3 class="font-semibold text-sm">{{ product.name }}</h3>
                @if (product.description) {
                  <p class="text-xs text-[var(--ws-text-3)] mt-0.5 line-clamp-2">{{ product.description }}</p>
                }
                <p class="text-sm font-bold text-blue-600 mt-1">
                  {{ product.price | number: '1.0-0' }} {{ 'common.currency' | translate }}
                </p>
                <div class="flex items-center gap-3 mt-1 text-xs text-[var(--ws-text-3)]">
                  <span>{{ 'product.stock' | translate }}: {{ product.available_amount }}</span>
                  @if (product.min_order_amount) {
                    <span>{{ 'product.min' | translate }}: {{ product.min_order_amount }}</span>
                  }
                </div>
              </div>
            </div>

            <!-- Add to cart -->
            <div class="flex items-center gap-3 mt-3 pt-3 border-t border-black/5">
              <div class="flex items-center gap-2">
                <button
                  class="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center"
                  (click)="decreaseQty(product.id)"
                >
                  <span class="material-icons text-base">remove</span>
                </button>
                <span class="text-sm font-medium w-8 text-center">{{ getQty(product.id) }}</span>
                <button
                  class="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center"
                  (click)="increaseQty(product.id)"
                >
                  <span class="material-icons text-base">add</span>
                </button>
              </div>
              <button
                class="ws-btn ws-btn--primary flex-1 text-sm"
                (click)="addToCart(product)"
                [disabled]="getQty(product.id) === 0"
              >
                <span class="material-icons text-base mr-1">add_shopping_cart</span>
                {{ 'wholesaler.add_to_cart' | translate }}
              </button>
            </div>
          </div>
        } @empty {
          <div class="text-center py-12 text-[var(--ws-text-3)]">
            <span class="material-icons text-4xl mb-2">inventory_2</span>
            <p class="text-sm">{{ 'wholesaler.no_products' | translate }}</p>
          </div>
        }
      } @else {
        <!-- Loading skeleton -->
        <div class="ws-skeleton h-32 w-full"></div>
        <div class="ws-skeleton h-20 w-full"></div>
        <div class="ws-skeleton h-20 w-full"></div>
      }
    </div>
  `,
})
export class VendorDetailComponent implements OnInit {
  private route = inject(ActivatedRoute)
  private wholesalerService = inject(WholesalerService)

  vendor = signal<VendorProfile | null>(null)
  products = signal<Product[]>([])
  quantities: Record<string, number> = {}

  async ngOnInit() {
    const vendorId = this.route.snapshot.paramMap.get('id')!
    const [vendor, products] = await Promise.all([
      this.wholesalerService.getVendorDetail(vendorId),
      this.wholesalerService.getVendorProducts(vendorId),
    ])
    this.vendor.set(vendor)
    this.products.set(products)
    products.forEach((p) => {
      this.quantities[p.id] = p.min_order_amount || 1
    })
  }

  getQty(productId: string): number {
    return this.quantities[productId] || 0
  }

  increaseQty(productId: string) {
    const product = this.products().find((p) => p.id === productId)
    if (product && (this.quantities[productId] || 0) < product.available_amount) {
      this.quantities[productId] = (this.quantities[productId] || 0) + 1
    }
  }

  decreaseQty(productId: string) {
    if ((this.quantities[productId] || 0) > 0) {
      this.quantities[productId]--
    }
  }

  addToCart(product: Product) {
    const qty = this.quantities[product.id] || 0
    if (qty === 0) return
    const item: CartItem = {
      productId: product.id,
      productName: product.name,
      vendorId: this.vendor()!.id,
      vendorName: this.vendor()!.factory_name,
      price: product.price,
      quantity: qty,
      minOrderAmount: product.min_order_amount,
      availableAmount: product.available_amount,
    }
    this.wholesalerService.addToCart(item)
  }
}
