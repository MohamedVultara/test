import { Injectable, inject } from '@angular/core'
import { SupabaseService } from './supabase.service'
import { ToastService } from './toast.service'
import {
  VendorProfile,
  Product,
  VendorPage,
  Order,
  Review,
} from '../../shared/models'

@Injectable({ providedIn: 'root' })
export class VendorService {
  private sb = inject(SupabaseService)
  private toast = inject(ToastService)

  // ── Vendor Profile ──
  async getVendorProfile(userId: string): Promise<VendorProfile | null> {
    const { data, error } = await this.sb
      .from('vendor_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) return null
    return data as VendorProfile
  }

  async updateVendorProfile(
    vendorId: string,
    updates: Partial<VendorProfile>
  ) {
    const { error } = await this.sb
      .from('vendor_profiles')
      .update(updates)
      .eq('id', vendorId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Pages ──
  async getPages(vendorId: string): Promise<VendorPage[]> {
    const { data } = await this.sb
      .from('vendor_pages')
      .select('*, products(*)')
      .eq('vendor_id', vendorId)
      .order('created_at', { ascending: false })
    return (data as VendorPage[]) || []
  }

  async createPage(vendorId: string, title: string, description?: string) {
    const { data, error } = await this.sb
      .from('vendor_pages')
      .insert({ vendor_id: vendorId, title, description })
      .select()
      .single()
    if (error) this.toast.error(error.message)
    return data as VendorPage | null
  }

  async updatePage(
    pageId: string,
    updates: { title?: string; description?: string; is_active?: boolean }
  ) {
    const { error } = await this.sb
      .from('vendor_pages')
      .update(updates)
      .eq('id', pageId)
    if (error) this.toast.error(error.message)
    return !error
  }

  async deletePage(pageId: string) {
    const { error } = await this.sb
      .from('vendor_pages')
      .delete()
      .eq('id', pageId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Products ──
  async getProducts(vendorId: string): Promise<Product[]> {
    const { data } = await this.sb
      .from('products')
      .select('*')
      .eq('vendor_id', vendorId)
      .order('created_at', { ascending: false })
    return (data as Product[]) || []
  }

  async getPageProducts(pageId: string): Promise<Product[]> {
    const { data } = await this.sb
      .from('products')
      .select('*')
      .eq('page_id', pageId)
      .order('created_at', { ascending: false })
    return (data as Product[]) || []
  }

  async createProduct(product: Partial<Product>) {
    const { data, error } = await this.sb
      .from('products')
      .insert(product)
      .select()
      .single()
    if (error) this.toast.error(error.message)
    return data as Product | null
  }

  async updateProduct(productId: string, updates: Partial<Product>) {
    const { error } = await this.sb
      .from('products')
      .update(updates)
      .eq('id', productId)
    if (error) this.toast.error(error.message)
    return !error
  }

  async deleteProduct(productId: string) {
    const { error } = await this.sb
      .from('products')
      .delete()
      .eq('id', productId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── File Upload ──
  async uploadFile(
    bucket: string,
    path: string,
    file: File
  ): Promise<string | null> {
    const { error } = await this.sb.storage.from(bucket).upload(path, file, {
      upsert: true,
    })
    if (error) {
      this.toast.error(error.message)
      return null
    }
    const {
      data: { publicUrl },
    } = this.sb.storage.from(bucket).getPublicUrl(path)
    return publicUrl
  }

  // ── Orders ──
  async getVendorOrders(vendorId: string): Promise<Order[]> {
    const { data } = await this.sb
      .from('orders')
      .select('*, items:order_items(*, product:products(*)), wholesaler:wholesaler_profiles(*)')
      .eq('vendor_id', vendorId)
      .order('created_at', { ascending: false })
    return (data as Order[]) || []
  }

  async updateOrderStatus(orderId: string, status: string) {
    const { error } = await this.sb
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', orderId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Reviews ──
  async getVendorReviews(vendorId: string): Promise<Review[]> {
    const { data } = await this.sb
      .from('reviews')
      .select('*')
      .eq('target_id', vendorId)
      .eq('target_role', 'vendor')
      .order('created_at', { ascending: false })
    return (data as Review[]) || []
  }

  async submitReview(review: Partial<Review>) {
    const { error } = await this.sb.from('reviews').insert(review)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Dashboard Stats ──
  async getDashboardStats(vendorId: string) {
    const [products, orders, reviews] = await Promise.all([
      this.sb
        .from('products')
        .select('id', { count: 'exact' })
        .eq('vendor_id', vendorId),
      this.sb
        .from('orders')
        .select('id, status, total_amount')
        .eq('vendor_id', vendorId),
      this.sb
        .from('reviews')
        .select('rating')
        .eq('target_id', vendorId)
        .eq('target_role', 'vendor'),
    ])

    const orderData = (orders.data || []) as any[]
    const reviewData = (reviews.data || []) as any[]

    return {
      totalProducts: products.count || 0,
      totalOrders: orderData.length,
      pendingOrders: orderData.filter((o) => o.status === 'pending').length,
      totalRevenue: orderData
        .filter((o) => o.status === 'delivered')
        .reduce((sum: number, o: any) => sum + o.total_amount, 0),
      avgRating:
        reviewData.length > 0
          ? reviewData.reduce((sum: number, r: any) => sum + r.rating, 0) /
            reviewData.length
          : 0,
      totalReviews: reviewData.length,
    }
  }
}
