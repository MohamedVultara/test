import { Injectable, inject, signal, OnDestroy } from '@angular/core'
import { SupabaseService } from './supabase.service'
import { AuthService } from './auth.service'
import { Notification } from '../../shared/models'

@Injectable({ providedIn: 'root' })
export class NotificationService implements OnDestroy {
  private sb = inject(SupabaseService)
  private auth = inject(AuthService)

  notifications = signal<Notification[]>([])
  unreadCount = signal(0)

  private channel: any = null

  async loadNotifications() {
    const user = this.auth.currentUser()
    if (!user) return

    const { data } = await this.sb
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)

    const items = (data as Notification[]) || []
    this.notifications.set(items)
    this.unreadCount.set(items.filter((n) => !n.is_read).length)
  }

  subscribe() {
    const user = this.auth.currentUser()
    if (!user) return

    this.channel = this.sb
      .channel(`notifications:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload: any) => {
          const newNotif = payload.new as Notification
          this.notifications.update((list) => [newNotif, ...list])
          this.unreadCount.update((c) => c + 1)
        }
      )
      .subscribe()
  }

  async markAsRead(notificationId: string) {
    await this.sb
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)

    this.notifications.update((list) =>
      list.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n))
    )
    this.unreadCount.update((c) => Math.max(0, c - 1))
  }

  async markAllAsRead() {
    const user = this.auth.currentUser()
    if (!user) return

    await this.sb
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', user.id)
      .eq('is_read', false)

    this.notifications.update((list) =>
      list.map((n) => ({ ...n, is_read: true }))
    )
    this.unreadCount.set(0)
  }

  ngOnDestroy() {
    if (this.channel) {
      this.sb.removeChannel(this.channel)
    }
  }
}
