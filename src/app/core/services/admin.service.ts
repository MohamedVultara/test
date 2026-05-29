import { Injectable, inject } from '@angular/core'
import { SupabaseService } from './supabase.service'
import { ToastService } from './toast.service'
import {
  Profile,
  VendorProfile,
  WholesalerProfile,
  Order,
} from '../../shared/models'

@Injectable({ providedIn: 'root' })
export class AdminService {
  private sb = inject(SupabaseService)
  private toast = inject(ToastService)

  // ── Users ──
  async getAllProfiles(): Promise<Profile[]> {
    const { data } = await this.sb
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as Profile[]) || []
  }

  // ── Vendors ──
  async getAllVendors(): Promise<VendorProfile[]> {
    const { data } = await this.sb
      .from('vendor_profiles')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as VendorProfile[]) || []
  }

  async updateVendorVerification(
    vendorId: string,
    status: 'approved' | 'rejected',
    isVerified: boolean
  ) {
    const { error } = await this.sb
      .from('vendor_profiles')
      .update({ verification_status: status, is_verified: isVerified })
      .eq('id', vendorId)
    if (error) this.toast.error(error.message)
    return !error
  }

  async toggleVendorActive(vendorId: string, isActive: boolean) {
    const { error } = await this.sb
      .from('vendor_profiles')
      .update({ is_active: isActive })
      .eq('id', vendorId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Wholesalers ──
  async getAllWholesalers(): Promise<WholesalerProfile[]> {
    const { data } = await this.sb
      .from('wholesaler_profiles')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as WholesalerProfile[]) || []
  }

  async updateWholesalerVerification(
    wholesalerId: string,
    status: 'approved' | 'rejected'
  ) {
    const { error } = await this.sb
      .from('wholesaler_profiles')
      .update({ verification_status: status })
      .eq('id', wholesalerId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Orders ──
  async getAllOrders(): Promise<Order[]> {
    const { data } = await this.sb
      .from('orders')
      .select(
        '*, items:order_items(*, product:products(*)), vendor:vendor_profiles(*), wholesaler:wholesaler_profiles(*)'
      )
      .order('created_at', { ascending: false })
    return (data as Order[]) || []
  }

  // ── Admin Create User ──
  async createUserAsAdmin(
    email: string,
    password: string,
    role: 'vendor' | 'wholesaler',
    meta: Record<string, any>
  ) {
    const { data, error } = await this.sb.auth.signUp({
      email,
      password,
      options: {
        data: { role, ...meta },
      },
    })
    if (error) {
      this.toast.error(error.message)
      return null
    }
    return data
  }

  // ── Dashboard Stats ──
  async getDashboardStats() {
    const [vendors, wholesalers, orders, pendingVendors, pendingWholesalers] =
      await Promise.all([
        this.sb
          .from('vendor_profiles')
          .select('id', { count: 'exact' }),
        this.sb
          .from('wholesaler_profiles')
          .select('id', { count: 'exact' }),
        this.sb
          .from('orders')
          .select('id, status, total_amount'),
        this.sb
          .from('vendor_profiles')
          .select('id', { count: 'exact' })
          .eq('verification_status', 'pending'),
        this.sb
          .from('wholesaler_profiles')
          .select('id', { count: 'exact' })
          .eq('verification_status', 'pending'),
      ])

    const orderData = (orders.data || []) as any[]

    return {
      totalVendors: vendors.count || 0,
      totalWholesalers: wholesalers.count || 0,
      totalOrders: orderData.length,
      totalRevenue: orderData
        .filter((o) => o.status === 'delivered')
        .reduce((sum: number, o: any) => sum + o.total_amount, 0),
      pendingVendors: pendingVendors.count || 0,
      pendingWholesalers: pendingWholesalers.count || 0,
    }
  }
}
