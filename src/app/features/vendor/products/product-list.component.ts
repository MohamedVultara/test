import { Component, inject, OnInit, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { AuthService } from '../../../core/services/auth.service'
import { VendorService } from '../../../core/services/vendor.service'
import { Product, VendorPage } from '../../../shared/models'
import { DecimalPipe } from '@angular/common'

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule, TranslateModule, DecimalPipe],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">{{ 'vendor.products' | translate }}</h2>
        <button class="ws-btn ws-btn--primary text-sm" (click)="showForm.set(!showForm())">
          <span class="material-icons text-base mr-1">{{ showForm() ? 'close' : 'add' }}</span>
          {{ (showForm() ? 'common.cancel' : 'vendor.add_product') | translate }}
        </button>
      </div>

      <!-- Add/Edit Form -->
      @if (showForm()) {
        <div class="ws-card p-4 space-y-3">
          <div>
            <label class="ws-label mb-1 block">{{ 'vendor.page' | translate }}</label>
            <select class="ws-input" [(ngModel)]="formData.page_id" name="page_id">
              @for (page of pages(); track page.id) {
                <option [value]="page.id">{{ page.title }}</option>
              }
            </select>
          </div>
          <div>
            <label class="ws-label mb-1 block">{{ 'product.name' | translate }}</label>
            <input type="text" class="ws-input" [(ngModel)]="formData.name" name="name" />
          </div>
          <div>
            <label class="ws-label mb-1 block">{{ 'product.description' | translate }}</label>
            <textarea class="ws-input min-h-[60px]" [(ngModel)]="formData.description" name="desc"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="ws-label mb-1 block">{{ 'product.price' | translate }}</label>
              <input type="number" class="ws-input" [(ngModel)]="formData.price" name="price" />
            </div>
            <div>
              <label class="ws-label mb-1 block">{{ 'product.available' | translate }}</label>
              <input type="number" class="ws-input" [(ngModel)]="formData.available_amount" name="available" />
            </div>
          </div>
          <div>
            <label class="ws-label mb-1 block">{{ 'product.min_order' | translate }}</label>
            <input type="number" class="ws-input" [(ngModel)]="formData.min_order_amount" name="min_order" />
            <p class="text-xs text-[var(--ws-text-3)] mt-1">{{ 'product.min_order_hint' | translate }}</p>
          </div>
          <div>
            <label class="ws-label mb-1 block">{{ 'product.image' | translate }}</label>
            <input type="file" accept="image/*" class="ws-input text-sm" (change)="onImageSelected($event)" />
          </div>
          <div>
            <label class="ws-label mb-1 block">{{ 'product.video' | translate }}</label>
            <input type="file" accept="video/*" class="ws-input text-sm" (change)="onVideoSelected($event)" />
          </div>
          <button
            class="ws-btn ws-btn--primary w-full"
            (click)="saveProduct()"
            [disabled]="saving()"
          >
            @if (saving()) {
              <span class="material-icons animate-spin text-base mr-2">refresh</span>
            }
            {{ (editingId ? 'common.update' : 'common.save') | translate }}
          </button>
        </div>
      }

      <!-- Products List -->
      @for (product of products(); track product.id) {
        <div class="ws-card p-4">
          <div class="flex gap-3">
            @if (product.image_url) {
              <img
                [src]="product.image_url"
                class="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                alt=""
              />
            } @else {
              <div class="w-16 h-16 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                <span class="material-icons text-blue-300">image</span>
              </div>
            }
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-sm truncate">{{ product.name }}</h3>
              <p class="text-sm font-bold text-blue-600 mt-0.5">
                {{ product.price | number: '1.0-0' }} {{ 'common.currency' | translate }}
              </p>
              <div class="flex items-center gap-2 mt-1 text-xs text-[var(--ws-text-3)]">
                <span>{{ 'product.stock' | translate }}: {{ product.available_amount }}</span>
                @if (product.min_order_amount) {
                  <span>· {{ 'product.min' | translate }}: {{ product.min_order_amount }}</span>
                }
              </div>
            </div>
            <div class="flex flex-col gap-1">
              <button class="p-1.5 rounded-lg hover:bg-black/5" (click)="editProduct(product)">
                <span class="material-icons text-base">edit</span>
              </button>
              <button class="p-1.5 rounded-lg hover:bg-red-50" (click)="deleteProduct(product.id)">
                <span class="material-icons text-base text-red-500">delete</span>
              </button>
            </div>
          </div>
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">inventory_2</span>
          <p class="text-sm">{{ 'vendor.no_products' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class ProductListComponent implements OnInit {
  private auth = inject(AuthService)
  private vendorService = inject(VendorService)

  products = signal<Product[]>([])
  pages = signal<VendorPage[]>([])
  showForm = signal(false)
  saving = signal(false)
  editingId = ''
  imageFile: File | null = null
  videoFile: File | null = null
  private vendorId = ''

  formData = {
    page_id: '',
    name: '',
    description: '',
    price: 0,
    available_amount: 0,
    min_order_amount: null as number | null,
  }

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const vp = await this.vendorService.getVendorProfile(profile.id)
      if (vp) {
        this.vendorId = vp.id
        await this.load()
      }
    }
  }

  async load() {
    const [products, pages] = await Promise.all([
      this.vendorService.getProducts(this.vendorId),
      this.vendorService.getPages(this.vendorId),
    ])
    this.products.set(products)
    this.pages.set(pages)
    if (pages.length > 0 && !this.formData.page_id) {
      this.formData.page_id = pages[0].id
    }
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement
    if (input.files?.length) this.imageFile = input.files[0]
  }

  onVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement
    if (input.files?.length) this.videoFile = input.files[0]
  }

  editProduct(product: Product) {
    this.editingId = product.id
    this.formData = {
      page_id: product.page_id,
      name: product.name,
      description: product.description || '',
      price: product.price,
      available_amount: product.available_amount,
      min_order_amount: product.min_order_amount,
    }
    this.showForm.set(true)
  }

  async saveProduct() {
    if (!this.formData.name || !this.formData.page_id) return
    this.saving.set(true)

    let imageUrl: string | null = null
    let videoUrl: string | null = null

    if (this.imageFile) {
      const path = `products/${this.vendorId}/${Date.now()}_${this.imageFile.name}`
      imageUrl = await this.vendorService.uploadFile('product-media', path, this.imageFile)
    }

    if (this.videoFile) {
      const path = `products/${this.vendorId}/${Date.now()}_${this.videoFile.name}`
      videoUrl = await this.vendorService.uploadFile('product-media', path, this.videoFile)
    }

    const payload: any = {
      vendor_id: this.vendorId,
      page_id: this.formData.page_id,
      name: this.formData.name,
      description: this.formData.description || null,
      price: this.formData.price,
      available_amount: this.formData.available_amount,
      min_order_amount: this.formData.min_order_amount || null,
    }
    if (imageUrl) payload.image_url = imageUrl
    if (videoUrl) payload.video_url = videoUrl

    if (this.editingId) {
      await this.vendorService.updateProduct(this.editingId, payload)
    } else {
      await this.vendorService.createProduct(payload)
    }

    this.resetForm()
    this.saving.set(false)
    await this.load()
  }

  async deleteProduct(id: string) {
    await this.vendorService.deleteProduct(id)
    await this.load()
  }

  resetForm() {
    this.editingId = ''
    this.imageFile = null
    this.videoFile = null
    this.formData = {
      page_id: this.pages().length > 0 ? this.pages()[0].id : '',
      name: '',
      description: '',
      price: 0,
      available_amount: 0,
      min_order_amount: null,
    }
    this.showForm.set(false)
  }
}
