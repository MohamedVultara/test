import { Component, inject, OnInit } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { ToastComponent } from './shared/components/toast/toast.component'
import { LanguageService } from './core/services/language.service'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent],
  template: `
    <router-outlet />
    <app-toast />
  `,
})
export class AppComponent implements OnInit {
  private lang = inject(LanguageService)

  ngOnInit() {
    this.lang.init()
  }
}
