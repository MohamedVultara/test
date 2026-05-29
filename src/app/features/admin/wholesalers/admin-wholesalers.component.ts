import { Component, inject, OnInit, signal } from '@angular/core'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe } from '@angular/common'
import { AdminService } from '../../../core/services/admin.service'
import { WholesalerProfile } from '../../../shared/models'
import { ToastService } from '../../../core/services/toast.service'

@Component({
  selector: 'app-admin-wholesalers',
  standalone: true,
  imports: [TranslateModule, DatePipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'admin.manage_wholesalers' | translate }}</h2>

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

      @for (ws of filteredWholesalers(); track ws.id) {
        <div class="ws-card p-4 space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-semibold text-sm">{{ ws.business_name }}</h3>
              <p class="text-xs text-[var(--ws-text-3)]">{{ ws.city }} · {{ ws.phone }}</p>
              <p class="text-xs text-[var(--ws-text-3)] mt-0.5">
                {{ ws.created_at | date: 'mediumDate' }}
              </p>
            </div>
            <span
              class="ws-badge"
              [class]="getVerificationBadge(ws.verification_status)"
            >
              {{ 'verification.' + ws.verification_status | translate }}
            </span>
          </div>

          @if (ws.papers_url) {
            <a
              [href]="ws.papers_url"
              target="_blank"
              class="text-xs text-blue-600 flex items-center gap-1 hover:underline"
            >
              <span class="material-icons text-sm">description</span>
              {{ 'admin.view_papers' | translate }}
            </a>
          }

          @if (ws.verification_status === 'pending') {
            <div class="flex gap-2">
              <button
                class="ws-btn ws-btn--primary flex-1 text-sm"
                (click)="approve(ws.id)"
              >
                {{ 'admin.approve' | translate }}
              </button>
              <button
                class="ws-btn ws-btn--danger flex-1 text-sm"
                (click)="reject(ws.id)"
              >
                {{ 'admin.reject' | translate }}
              </button>
            </div>
          }
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">groups</span>
          <p class="text-sm">{{ 'admin.no_wholesalers' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class AdminWholesalersComponent implements OnInit {
  private adminService = inject(AdminService)
  private toast = inject(ToastService)

  wholesalers = signal<WholesalerProfile[]>([])
  filteredWholesalers = signal<WholesalerProfile[]>([])
  activeTab = signal('all')
  tabs = ['all', 'pending', 'approved', 'rejected']

  async ngOnInit() {
    await this.load()
  }

  async load() {
    const data = await this.adminService.getAllWholesalers()
    this.wholesalers.set(data)
    this.applyFilter()
  }

  filterBy(tab: string) {
    this.activeTab.set(tab)
    this.applyFilter()
  }

  applyFilter() {
    const tab = this.activeTab()
    this.filteredWholesalers.set(
      tab === 'all'
        ? this.wholesalers()
        : this.wholesalers().filter((w) => w.verification_status === tab)
    )
  }

  async approve(id: string) {
    const ok = await this.adminService.updateWholesalerVerification(id, 'approved')
    if (ok) {
      this.toast.success('Wholesaler approved')
      await this.load()
    }
  }

  async reject(id: string) {
    const ok = await this.adminService.updateWholesalerVerification(id, 'rejected')
    if (ok) {
      this.toast.success('Wholesaler rejected')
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
