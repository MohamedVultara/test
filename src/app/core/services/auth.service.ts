import { Injectable, inject, signal, computed } from '@angular/core'
import { Router } from '@angular/router'
import { SupabaseService } from './supabase.service'
import { ToastService } from './toast.service'
import { Profile, UserRole, RegisterDto } from '../../shared/models'

@Injectable({ providedIn: 'root' })
export class AuthService {
  private sb = inject(SupabaseService)
  private router = inject(Router)
  private toast = inject(ToastService)

  currentUser = signal<any>(null)
  profile = signal<Profile | null>(null)
  isLoading = signal(true)

  role = computed<UserRole | null>(() => this.profile()?.role ?? null)
  isAuthenticated = computed(() => !!this.currentUser())

  constructor() {
    this.sb.auth.onAuthStateChange(async (event, session) => {
      this.currentUser.set(session?.user ?? null)
      if (session?.user) {
        await this.loadProfile(session.user.id)
        await this.navigateByRole()
      } else {
        this.profile.set(null)
      }
      this.isLoading.set(false)
    })
  }

  async loadProfile(userId: string) {
    const { data } = await this.sb
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    this.profile.set(data as Profile)
  }

  async login(email: string, password: string) {
    const { error } = await this.sb.auth.signInWithPassword({
      email,
      password,
    })
    if (error) {
      this.toast.error(error.message)
      return false
    }
    return true
  }

  async isVerifiedUser() {
    const role = this.role()
    const userId = this.currentUser()?.id
    if (!role || !userId) {
      return false
    }

    if (role === 'vendor') {
      const { data } = await this.sb
        .from('vendor_profiles')
        .select('verification_status, is_verified')
        .eq('user_id', userId)
        .single()
      return !!data && data.verification_status === 'approved' && data.is_verified === true
    }

    if (role === 'wholesaler') {
      const { data } = await this.sb
        .from('wholesaler_profiles')
        .select('verification_status')
        .eq('user_id', userId)
        .single()
      return !!data && data.verification_status === 'approved'
    }

    return true
  }

  async register(dto: RegisterDto) {
    const { data, error } = await this.sb.auth.signUp({
      email: dto.email,
      password: dto.password,
      options: {
        data: {
          role: dto.role,
          full_name: dto.full_name,
          phone: dto.phone,
          city: dto.city,
          factory_name: dto.factory_name,
          business_name: dto.business_name,
        },
      },
    })
    if (error) {
      this.toast.error(error.message)
      return null
    }
    return data
  }

  async logout() {
    await this.sb.auth.signOut()
    this.currentUser.set(null)
    this.profile.set(null)
    this.router.navigate(['/auth/login'])
  }

  async navigateByRole() {
    const role = this.role()
    if (role === 'vendor') {
      const verified = await this.isVerifiedUser()
      if (!verified) {
        this.toast.error('Your vendor account is not approved yet.')
        this.router.navigate(['/auth/login'])
        return
      }
      this.router.navigate(['/vendor'])
    } else if (role === 'wholesaler') {
      const verified = await this.isVerifiedUser()
      if (!verified) {
        this.toast.error('Your wholesaler account is not approved yet.')
        this.router.navigate(['/auth/login'])
        return
      }
      this.router.navigate(['/wholesaler'])
    } else if (role === 'admin') {
      this.router.navigate(['/admin'])
    }
  }
}
