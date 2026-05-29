import { Injectable, inject, signal, computed } from '@angular/core'
import { SupabaseService } from './supabase.service'
import { ToastService } from './toast.service'
import {
  VendorProfile,
  Product,
  Order,
  CartItem,
  CreateOrderDto,
  Review,
  WholesalerProfile,
} from '../../shared/models'

@Injectable({ providedIn: 'root' })
export class WholesalerService {
  private sb = inject(SupabaseService)
  private toast = inject(ToastService)

  cart = signal<CartItem[]>([])
  cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  )
  cartTotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  // ── Wholesaler Profile ──
  async getWholesalerProfile(
    userId: string
  ): Promise<WholesalerProfile | null> {
    const { data, error } = await this.sb
      .from('wholesaler_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) return null
    return data as WholesalerProfile
  }

  async updateWholesalerProfile(
    wholesalerId: string,
    updates: Partial<WholesalerProfile>
  ) {
    const { error } = await this.sb
      .from('wholesaler_profiles')
      .update(updates)
      .eq('id', wholesalerId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Browse Vendors ──
  async getVerifiedVendors(): Promise<VendorProfile[]> {
    const { data } = await this.sb
      .from('vendor_profiles')
      .select('*')
      .eq('is_verified', true)
      .eq('is_active', true)
      .order('rating', { ascending: false })
    return (data as VendorProfile[]) || []
  }

  async getVendorDetail(vendorId: string): Promise<VendorProfile | null> {
    const { data } = await this.sb
      .from('vendor_profiles')
      .select('*')
      .eq('id', vendorId)
      .single()
    return data as VendorProfile | null
  }

  async getVendorProducts(vendorId: string): Promise<Product[]> {
    const { data } = await this.sb
      .from('products')
      .select('*')
      .eq('vendor_id', vendorId)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    return (data as Product[]) || []
  }

  // ── Cart ──
  addToCart(item: CartItem) {
    const current = this.cart()
    const existing = current.find((c) => c.productId === item.productId)
    if (existing) {
      this.cart.set(
        current.map((c) =>
          c.productId === item.productId
            ? { ...c, quantity: c.quantity + item.quantity }
            : c
        )
      )
    } else {
      this.cart.set([...current, item])
    }
    this.toast.success('Added to cart')
  }

  updateCartQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId)
      return
    }
    this.cart.set(
      this.cart().map((c) =>
        c.productId === productId ? { ...c, quantity } : c
      )
    )
  }

  removeFromCart(productId: string) {
    this.cart.set(this.cart().filter((c) => c.productId !== productId))
  }

  clearCart() {
    this.cart.set([])
  }

  // ── Orders ──
  async placeOrder(dto: CreateOrderDto): Promise<boolean> {
    const items = dto.items.map((item) => ({
      product_id: item.productId,
      quantity: item.quantity,
      price: item.price,
      subtotal: item.price * item.quantity,
    }))
    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0)

    const { data: order, error: orderError } = await this.sb
      .from('orders')
      .insert({
        wholesaler_id: null, // will be set by trigger/RLS
        vendor_id: dto.vendorId,
        status: 'pending',
        total_amount: totalAmount,
        notes: dto.notes || null,
        payment_method: 'cash',
        location_lat: dto.locationLat,
        location_lng: dto.locationLng,
        location_address: dto.locationAddress,
      })
      .select()
      .single()

    if (orderError) {
      this.toast.error(orderError.message)
      return false
    }

    const orderItems = items.map((i) => ({
      ...i,
      order_id: (order as any).id,
    }))

    const { error: itemsError } = await this.sb
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      this.toast.error(itemsError.message)
      return false
    }

    this.clearCart()
    this.toast.success('Order placed successfully')
    return true
  }

  async getMyOrders(wholesalerId: string): Promise<Order[]> {
    const { data } = await this.sb
      .from('orders')
      .select(
        '*, items:order_items(*, product:products(*)), vendor:vendor_profiles(*)'
      )
      .eq('wholesaler_id', wholesalerId)
      .order('created_at', { ascending: false })
    return (data as Order[]) || []
  }

  async cancelOrder(orderId: string) {
    const { error } = await this.sb
      .from('orders')
      .update({ status: 'cancelled', updated_at: new Date().toISOString() })
      .eq('id', orderId)
    if (error) this.toast.error(error.message)
    return !error
  }

  // ── Reviews ──
  async getWholesalerReviews(wholesalerId: string): Promise<Review[]> {
    const { data } = await this.sb
      .from('reviews')
      .select('*')
      .eq('target_id', wholesalerId)
      .eq('target_role', 'wholesaler')
      .order('created_at', { ascending: false })
    return (data as Review[]) || []
  }

  async submitReview(review: Partial<Review>) {
    const { error } = await this.sb.from('reviews').insert(review)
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
}
