import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe } from '@angular/common'
import { AdminService } from '../../../core/services/admin.service'
import { VendorProfile } from '../../../shared/models'
import { ToastService } from '../../../core/services/toast.service'

@Component({
  selector: 'app-admin-vendors',
  standalone: true,
  imports: [TranslateModule, DatePipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'admin.manage_vendors' | translate }}</h2>

      <!-- Filter tabs -->
      <div class="flex gap-2 overflow-x-auto pb-1">
        @for (tab of tabs; track tab) {
          <button
            class="ws-badge whitespace-nowrap cursor-pointer"
            [class]="activeTab() === tab ? 'ws-badge--blue' : 'bg-black/5 text-[var(--ws-text-2)]'"
            (click)="filterBy(tab)"
          >
            {{ 'admin.' + tab | translate }}
          </button>
        }
      </div>

      @for (vendor of filteredVendors(); track vendor.id) {
        <div class="ws-card p-4 space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-semibold text-sm">{{ vendor.factory_name }}</h3>
              <p class="text-xs text-[var(--ws-text-3)]">{{ vendor.city }}</p>
              <p class="text-xs text-[var(--ws-text-3)] mt-0.5">
                {{ vendor.created_at | date: 'mediumDate' }}
              </p>
            </div>
            <span
              class="ws-badge"
              [class]="getVerificationBadge(vendor.verification_status)"
            >
              {{ 'verification.' + vendor.verification_status | translate }}
            </span>
          </div>

          @if (vendor.papers_url) {
            <a
              [href]="vendor.papers_url"
              target="_blank"
              class="text-xs text-blue-600 flex items-center gap-1 hover:underline"
            >
              <span class="material-icons text-sm">description</span>
              {{ 'admin.view_papers' | translate }}
            </a>
          }

          <div class="flex gap-2">
            @if (vendor.verification_status === 'pending') {
              <button
                class="ws-btn ws-btn--primary flex-1 text-sm"
                (click)="approve(vendor.id)"
              >
                {{ 'admin.approve' | translate }}
              </button>
              <button
                class="ws-btn ws-btn--danger flex-1 text-sm"
                (click)="reject(vendor.id)"
              >
                {{ 'admin.reject' | translate }}
              </button>
            }
            <button
              class="ws-btn ws-btn--subtle text-sm"
              (click)="toggleActive(vendor)"
            >
              {{ (vendor.is_active ? 'admin.deactivate' : 'admin.activate') | translate }}
            </button>
          </div>
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">factory</span>
          <p class="text-sm">{{ 'admin.no_vendors' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class AdminVendorsComponent implements OnInit {
  private adminService = inject(AdminService)
  private toast = inject(ToastService)

  vendors = signal<VendorProfile[]>([])
  filteredVendors = signal<VendorProfile[]>([])
  activeTab = signal('all')
  tabs = ['all', 'pending', 'approved', 'rejected']

  async ngOnInit() {
    await this.load()
  }

  async load() {
    const data = await this.adminService.getAllVendors()
    this.vendors.set(data)
    this.applyFilter()
  }

  filterBy(tab: string) {
    this.activeTab.set(tab)
    this.applyFilter()
  }

  applyFilter() {
    const tab = this.activeTab()
    this.filteredVendors.set(
      tab === 'all'
        ? this.vendors()
        : this.vendors().filter((v) => v.verification_status === tab)
    )
  }

  async approve(vendorId: string) {
    const ok = await this.adminService.updateVendorVerification(vendorId, 'approved', true)
    if (ok) {
      this.toast.success('Vendor approved')
      await this.load()
    }
  }

  async reject(vendorId: string) {
    const ok = await this.adminService.updateVendorVerification(vendorId, 'rejected', false)
    if (ok) {
      this.toast.success('Vendor rejected')
      await this.load()
    }
  }

  async toggleActive(vendor: VendorProfile) {
    const ok = await this.adminService.toggleVendorActive(vendor.id, !vendor.is_active)
    if (ok) {
      this.toast.success(vendor.is_active ? 'Vendor deactivated' : 'Vendor activated')
      await this.load()
    }
  }

  getVerificationBadge(status: string): string {
    switch (status) {
      case 'pending': return 'ws-badge--amber'
      case 'approved': return 'ws-badge--green'
      case 'rejected': return 'ws-badge--red'
      default: return ''
    }
  }
}
