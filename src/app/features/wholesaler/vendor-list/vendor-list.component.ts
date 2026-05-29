import { Component, inject, OnInit, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { TranslateModule } from '@ngx-translate/core'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { VendorProfile } from '../../../shared/models'

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [RouterLink, TranslateModule],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'wholesaler.browse_vendors' | translate }}</h2>

      <!-- Search -->
      <div class="relative">
        <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ws-text-4)] text-lg">search</span>
        <input
          type="text"
          class="ws-input pl-10"
          [placeholder]="'wholesaler.search_vendors' | translate"
          (input)="onSearch($event)"
        />
      </div>

      <!-- Vendor Cards -->
      @for (vendor of filteredVendors(); track vendor.id) {
        <a
          [routerLink]="['/wholesaler/vendors', vendor.id]"
          class="ws-card p-4 flex gap-3 ws-tap block"
        >
          @if (vendor.logo_url) {
            <img
              [src]="vendor.logo_url"
              class="w-14 h-14 rounded-xl object-cover flex-shrink-0"
              alt=""
            />
          } @else {
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center flex-shrink-0">
              <span class="material-icons text-blue-400">factory</span>
            </div>
          }
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-sm truncate">{{ vendor.factory_name }}</h3>
            @if (vendor.city) {
              <p class="text-xs text-[var(--ws-text-3)] flex items-center gap-0.5 mt-0.5">
                <span class="material-icons text-[0.75rem]">location_on</span>
                {{ vendor.city }}
              </p>
            }
            <div class="flex items-center gap-1 mt-1">
              <span class="material-icons text-yellow-400 text-sm">star</span>
              <span class="text-xs font-medium">{{ vendor.rating.toFixed(1) }}</span>
              <span class="text-xs text-[var(--ws-text-3)]">({{ vendor.total_reviews }})</span>
            </div>
          </div>
          <span class="material-icons text-[var(--ws-text-4)]">chevron_right</span>
        </a>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">storefront</span>
          <p class="text-sm">{{ 'wholesaler.no_vendors' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class VendorListComponent implements OnInit {
  private wholesalerService = inject(WholesalerService)

  vendors = signal<VendorProfile[]>([])
  filteredVendors = signal<VendorProfile[]>([])

  async ngOnInit() {
    const data = await this.wholesalerService.getVerifiedVendors()
    this.vendors.set(data)
    this.filteredVendors.set(data)
  }

  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value.toLowerCase()
    if (!query) {
      this.filteredVendors.set(this.vendors())
    } else {
      this.filteredVendors.set(
        this.vendors().filter(
          (v) =>
            v.factory_name.toLowerCase().includes(query) ||
            (v.city?.toLowerCase().includes(query) ?? false)
        )
      )
    }
  }
}
