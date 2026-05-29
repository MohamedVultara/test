import { Component, inject, OnInit, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { WholesalerService } from '../../../core/services/wholesaler.service'
import { Review } from '../../../shared/models'

@Component({
  selector: 'app-wholesaler-reviews',
  standalone: true,
  imports: [FormsModule, TranslateModule, DatePipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'wholesaler.my_reviews' | translate }}</h2>

      <!-- Reviews received -->
      @for (review of reviews(); track review.id) {
        <div class="ws-card p-4">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                <span class="material-icons text-sm text-blue-400">person</span>
              </div>
              <span class="font-medium text-sm">{{ review.reviewer_name || 'Vendor' }}</span>
            </div>
            <span class="text-xs text-[var(--ws-text-3)]">{{ review.created_at | date: 'mediumDate' }}</span>
          </div>
          <div class="flex gap-0.5 mb-2">
            @for (star of [1, 2, 3, 4, 5]; track star) {
              <span
                class="material-icons text-sm"
                [class]="star <= review.rating ? 'text-yellow-400' : 'text-gray-300'"
              >
                star
              </span>
            }
          </div>
          @if (review.comment) {
            <p class="text-sm text-[var(--ws-text-2)]">{{ review.comment }}</p>
          }
        </div>
      } @empty {
        <div class="text-center py-12 text-[var(--ws-text-3)]">
          <span class="material-icons text-4xl mb-2">star_outline</span>
          <p class="text-sm">{{ 'review.no_reviews' | translate }}</p>
        </div>
      }
    </div>
  `,
})
export class WholesalerReviewsComponent implements OnInit {
  private auth = inject(AuthService)
  private wholesalerService = inject(WholesalerService)

  reviews = signal<Review[]>([])
  private wholesalerId = ''

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const wp = await this.wholesalerService.getWholesalerProfile(profile.id)
      if (wp) {
        this.wholesalerId = wp.id
        await this.loadReviews()
      }
    }
  }

  async loadReviews() {
    const data = await this.wholesalerService.getWholesalerReviews(this.wholesalerId)
    this.reviews.set(data)
  }
}
