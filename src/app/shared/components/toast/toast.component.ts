import { Component, inject } from '@angular/core'
import { ToastService } from '../../../core/services/toast.service'

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 w-[90vw] max-w-sm">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="ws-fade-enter rounded-xl px-4 py-3 shadow-lg text-sm font-medium"
          [class]="getClass(toast.type)"
          (click)="toastService.dismiss(toast.id)"
        >
          {{ toast.message }}
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  toastService = inject(ToastService)

  getClass(type: string): string {
    switch (type) {
      case 'success':
        return 'bg-emerald-50 text-emerald-800 border border-emerald-200'
      case 'error':
        return 'bg-red-50 text-red-800 border border-red-200'
      default:
        return 'bg-blue-50 text-blue-800 border border-blue-200'
    }
  }
}
