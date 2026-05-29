import { Injectable } from '@angular/core'
import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { environment } from '../../../environments/environment'

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient

  constructor() {
    const url = environment.supabaseUrl.startsWith('http')
      ? environment.supabaseUrl
      : 'https://placeholder.supabase.co'
    this.supabase = createClient(url, environment.supabaseKey)
  }

  get client(): SupabaseClient {
    return this.supabase
  }

  get auth() {
    return this.supabase.auth
  }

  get storage() {
    return this.supabase.storage
  }

  from(table: string) {
    return this.supabase.from(table)
  }

  channel(name: string) {
    return this.supabase.channel(name)
  }

  removeChannel(channel: any) {
    return this.supabase.removeChannel(channel)
  }
}
