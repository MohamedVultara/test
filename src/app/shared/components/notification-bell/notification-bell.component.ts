import { Component, inject, signal } from '@angular/core'
import { NotificationService } from '../../../core/services/notification.service'
import { DatePipe } from '@angular/common'

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="relative">
      <button
        class="relative p-2 rounded-full hover:bg-black/5 transition"
        (click)="togglePanel()"
      >
        <span class="material-icons text-[1.4rem]">notifications</span>
        @if (notifService.unreadCount() > 0) {
          <span
            class="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[0.6rem] font-bold rounded-full flex items-center justify-center"
          >
            {{ notifService.unreadCount() }}
          </span>
        }
      </button>

      @if (showPanel()) {
        <div
          class="absolute top-full right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white border border-black/10 rounded-xl shadow-lg z-50"
        >
          <div class="flex items-center justify-between px-4 py-3 border-b border-black/5">
            <span class="font-semibold text-sm">Notifications</span>
            <button
              class="text-xs text-blue-600 hover:underline"
              (click)="notifService.markAllAsRead()"
            >
              Mark all read
            </button>
          </div>
          @for (n of notifService.notifications(); track n.id) {
            <div
              class="px-4 py-3 border-b border-black/5 cursor-pointer hover:bg-black/[0.02]"
              [class.bg-blue-50]="!n.is_read"
              (click)="notifService.markAsRead(n.id)"
            >
              <p class="text-sm font-medium">{{ n.title }}</p>
              <p class="text-xs text-black/50 mt-0.5">{{ n.message }}</p>
              <p class="text-[0.65rem] text-black/30 mt-1">
                {{ n.created_at | date : 'short' }}
              </p>
            </div>
          } @empty {
            <div class="px-4 py-8 text-center text-sm text-black/40">
              No notifications
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class NotificationBellComponent {
  notifService = inject(NotificationService)
  showPanel = signal(false)

  togglePanel() {
    this.showPanel.update((v) => !v)
    if (this.showPanel()) {
      this.notifService.loadNotifications()
    }
  }
}
