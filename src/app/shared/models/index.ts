export type UserRole = 'admin' | 'vendor' | 'wholesaler'

export type VerificationStatus = 'pending' | 'approved' | 'rejected'

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'out_for_delivery'
  | 'delivered'
  | 'rejected'
  | 'cancelled'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  phone: string | null
  city: string | null
  created_at: string
}

export interface VendorProfile {
  id: string
  user_id: string
  factory_name: string
  city: string | null
  location_lat: number | null
  location_lng: number | null
  rating: number
  total_reviews: number
  is_verified: boolean
  is_active: boolean
  logo_url: string | null
  description: string | null
  verification_status: VerificationStatus
  papers_url: string | null
  created_at: string
}

export interface WholesalerProfile {
  id: string
  user_id: string
  business_name: string
  city: string | null
  phone: string | null
  location_lat: number | null
  location_lng: number | null
  rating: number
  total_reviews: number
  verification_status: VerificationStatus
  papers_url: string | null
  created_at: string
}

export interface VendorPage {
  id: string
  vendor_id: string
  title: string
  description: string | null
  is_active: boolean
  created_at: string
  products?: Product[]
}

export interface Product {
  id: string
  vendor_id: string
  page_id: string
  name: string
  description: string | null
  price: number
  available_amount: number
  min_order_amount: number | null
  image_url: string | null
  video_url: string | null
  is_active: boolean
  created_at: string
  vendor?: VendorProfile
}

export interface Order {
  id: string
  wholesaler_id: string
  vendor_id: string
  status: OrderStatus
  total_amount: number
  notes: string | null
  payment_method: string
  location_lat: number | null
  location_lng: number | null
  location_address: string | null
  min_total_order: number | null
  created_at: string
  updated_at: string
  items?: OrderItem[]
  wholesaler?: WholesalerProfile
  vendor?: VendorProfile
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  subtotal: number
  created_at: string
  product?: Product
}

export interface Review {
  id: string
  reviewer_id: string
  reviewer_role: UserRole
  target_id: string
  target_role: UserRole
  rating: number
  comment: string | null
  created_at: string
  reviewer_name?: string
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  message: string
  is_read: boolean
  metadata: Record<string, unknown> | null
  created_at: string
}

export interface CartItem {
  productId: string
  productName: string
  vendorId: string
  vendorName: string
  price: number
  quantity: number
  minOrderAmount: number | null
  availableAmount: number
}

export interface CreateOrderDto {
  vendorId: string
  notes: string
  locationLat: number | null
  locationLng: number | null
  locationAddress: string | null
  items: CartItem[]
}

export interface RegisterDto {
  email: string
  password: string
  role: UserRole
  full_name: string
  phone: string
  city: string
  factory_name?: string
  business_name?: string
}
