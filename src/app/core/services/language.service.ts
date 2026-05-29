import { Injectable, inject, signal } from '@angular/core'
import { DOCUMENT } from '@angular/common'
import { TranslateService } from '@ngx-translate/core'

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService)
  private doc = inject(DOCUMENT)

  currentLang = signal<'en' | 'ar'>('ar')

  init() {
    const saved = localStorage.getItem('ws-lang') as 'en' | 'ar'
    const lang = saved || 'ar'
    this.setLanguage(lang)
  }

  setLanguage(lang: 'en' | 'ar') {
    this.currentLang.set(lang)
    this.translate.use(lang)
    localStorage.setItem('ws-lang', lang)

    const html = this.doc.documentElement
    html.setAttribute('lang', lang)
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
  }

  toggle() {
    const next = this.currentLang() === 'ar' ? 'en' : 'ar'
    this.setLanguage(next)
  }
}
