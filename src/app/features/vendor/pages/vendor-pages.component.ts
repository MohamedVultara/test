import { Component, inject, OnInit, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { VendorService } from '../../../core/services/vendor.service'
import { VendorPage } from '../../../shared/models'

@Component({
  selector: 'app-vendor-pages',
  standalone: true,
  imports: [FormsModule, TranslateModule],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">{{ 'vendor.my_pages' | translate }}</h2>
        <button class="ws-btn ws-btn--primary text-sm" (click)="showCreateForm.set(true)">
          <span class="material-icons text-base mr-1">add</span>
          {{ 'vendor.new_page' | translate }}
        </button>
      </div>

      <!-- Create Form -->
      @if (showCreateForm()) {
        <div class="ws-card p-4 space-y-3">
          <input
            type="text"
            class="ws-input"
            [(ngModel)]="newPageTitle"
            [placeholder]="'vendor.page_title' | translate"
          />
          <textarea
            class="ws-input min-h-[80px]"
            [(ngModel)]="newPageDesc"
            [placeholder]="'vendor.page_desc' | translate"
          ></textarea>
          <div class="flex gap-2">
            <button class="ws-btn ws-btn--primary flex-1" (click)="createPage()">
              {{ 'common.save' | translate }}
            </button>
            <button class="ws-btn ws-btn--subtle flex-1" (click)="showCreateForm.set(false)">
              {{ 'common.cancel' | translate }}
            </button>
          </div>
        </div>
      }

      <!-- Pages List -->
      @for (page of pages(); track page.id) {
        <div class="ws-card p-4">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-semibold">{{ page.title }}</h3>
              @if (page.description) {
                <p class="text-sm text-[var(--ws-text-2)] mt-1">{{ page.description }}</p>
              }
              <p class="text-xs text-[var(--ws-text-3)] mt-2">
                {{ page.products?.length || 0 }} {{ 'vendor.products' | translate }}
              </p>
            </div>
            <div class="flex gap-1">
              <button
                class="p-1.5 rounded-lg hover:bg-black/5"
                (click)="togglePageActive(page)"
              >
                <span class="material-icons text-base" [class.text-green-500]="page.is_active" [class.text-gray-400]="!page.is_active">
                  {{ page.is_active ? 'visibility' : 'visibility_off' }}
                </span>
              </button>
              <button class="p-1.5 rounded-lg hover:bg-red-50" (click)="deletePage(page.id)">
                <span class="material-icons text-base text-red-500">delete</span>
              </button>
            </div>
          </div>
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">auto_stories</span>
          <p class="text-sm">{{ 'vendor.no_pages' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class VendorPagesComponent implements OnInit {
  private auth = inject(AuthService)
  private vendorService = inject(VendorService)

  pages = signal<VendorPage[]>([])
  showCreateForm = signal(false)
  newPageTitle = ''
  newPageDesc = ''
  private vendorId = ''

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const vp = await this.vendorService.getVendorProfile(profile.id)
      if (vp) {
        this.vendorId = vp.id
        await this.loadPages()
      }
    }
  }

  async loadPages() {
    const data = await this.vendorService.getPages(this.vendorId)
    this.pages.set(data)
  }

  async createPage() {
    if (!this.newPageTitle.trim()) return
    await this.vendorService.createPage(
      this.vendorId,
      this.newPageTitle,
      this.newPageDesc || undefined
    )
    this.newPageTitle = ''
    this.newPageDesc = ''
    this.showCreateForm.set(false)
    await this.loadPages()
  }

  async togglePageActive(page: VendorPage) {
    await this.vendorService.updatePage(page.id, {
      is_active: !page.is_active,
    })
    await this.loadPages()
  }

  async deletePage(pageId: string) {
    await this.vendorService.deletePage(pageId)
    await this.loadPages()
  }
}
