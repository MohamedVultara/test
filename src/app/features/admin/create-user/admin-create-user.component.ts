import { Component, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { AdminService } from '../../../core/services/admin.service'
import { ToastService } from '../../../core/services/toast.service'

@Component({
  selector: 'app-admin-create-user',
  standalone: true,
  imports: [FormsModule, TranslateModule],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'admin.create_user' | translate }}</h2>
      <p class="text-sm text-[var(--ws-text-2)]">{{ 'admin.create_user_hint' | translate }}</p>

      <div class="ws-card p-5 space-y-4">
        <div>
          <label class="ws-label mb-1 block">{{ 'auth.role' | translate }}</label>
          <select class="ws-input" [(ngModel)]="form.role" name="role">
            <option value="vendor">{{ 'roles.vendor' | translate }}</option>
            <option value="wholesaler">{{ 'roles.wholesaler' | translate }}</option>
          </select>
        </div>

        <div>
          <label class="ws-label mb-1 block">{{ 'auth.email' | translate }}</label>
          <input type="email" class="ws-input" [(ngModel)]="form.email" name="email" />
        </div>

        <div>
          <label class="ws-label mb-1 block">{{ 'auth.password' | translate }}</label>
          <input type="password" class="ws-input" [(ngModel)]="form.password" name="password" />
        </div>

        <div>
          <label class="ws-label mb-1 block">{{ 'auth.full_name' | translate }}</label>
          <input type="text" class="ws-input" [(ngModel)]="form.full_name" name="full_name" />
        </div>

        <div>
          <label class="ws-label mb-1 block">{{ 'auth.phone' | translate }}</label>
          <input type="tel" class="ws-input" [(ngModel)]="form.phone" name="phone" />
        </div>

        <div>
          <label class="ws-label mb-1 block">{{ 'auth.city' | translate }}</label>
          <input type="text" class="ws-input" [(ngModel)]="form.city" name="city" />
        </div>

        @if (form.role === 'vendor') {
          <div>
            <label class="ws-label mb-1 block">{{ 'auth.factory_name' | translate }}</label>
            <input type="text" class="ws-input" [(ngModel)]="form.factory_name" name="factory_name" />
          </div>
        }

        @if (form.role === 'wholesaler') {
          <div>
            <label class="ws-label mb-1 block">{{ 'auth.business_name' | translate }}</label>
            <input type="text" class="ws-input" [(ngModel)]="form.business_name" name="business_name" />
          </div>
        }

        <button
          class="ws-btn ws-btn--primary w-full"
          (click)="createUser()"
          [disabled]="loading()"
        >
          @if (loading()) {
            <span class="material-icons animate-spin text-base mr-2">refresh</span>
          }
          {{ 'admin.create' | translate }}
        </button>
      </div>
    </div>
  `,
})
export class AdminCreateUserComponent {
  private adminService = inject(AdminService)
  private toast = inject(ToastService)

  loading = signal(false)

  form = {
    role: 'vendor' as 'vendor' | 'wholesaler',
    email: '',
    password: '',
    full_name: '',
    phone: '',
    city: '',
    factory_name: '',
    business_name: '',
  }

  async createUser() {
    if (!this.form.email || !this.form.password || !this.form.full_name) {
      this.toast.error('Please fill all required fields')
      return
    }

    this.loading.set(true)
    const meta: Record<string, any> = {
      full_name: this.form.full_name,
      phone: this.form.phone,
      city: this.form.city,
    }
    if (this.form.role === 'vendor') {
      meta['factory_name'] = this.form.factory_name
    } else {
      meta['business_name'] = this.form.business_name
    }

    const result = await this.adminService.createUserAsAdmin(
      this.form.email,
      this.form.password,
      this.form.role,
      meta
    )

    if (result) {
      this.toast.success('User created successfully (no papers required)')
      this.resetForm()
    }
    this.loading.set(false)
  }

  resetForm() {
    this.form = {
      role: 'vendor',
      email: '',
      password: '',
      full_name: '',
      phone: '',
      city: '',
      factory_name: '',
      business_name: '',
    }
  }
}
