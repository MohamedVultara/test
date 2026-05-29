import { Component, inject } from '@angular/core'
import { LanguageService } from '../../../core/services/language.service'

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  template: `
    <button
      class="ws-btn ws-btn--subtle text-xs gap-1"
      (click)="langService.toggle()"
    >
      <span class="material-icons text-base">translate</span>
      {{ langService.currentLang() === 'ar' ? 'EN' : 'عربي' }}
    </button>
  `,
})
export class LanguageSwitcherComponent {
  langService = inject(LanguageService)
}
