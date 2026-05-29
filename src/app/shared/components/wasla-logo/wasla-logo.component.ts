import { Component } from '@angular/core'

@Component({
  selector: 'app-wasla-logo',
  standalone: true,
  template: `
    <div class="flex items-center gap-2">
      <div
        class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center"
      >
        <span class="text-white font-bold text-sm">W</span>
      </div>
      <span class="font-bold text-lg tracking-tight text-gray-900">Wasla</span>
    </div>
  `,
})
export class WaslaLogoComponent {}
