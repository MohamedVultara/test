import { Component, inject, OnInit, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { DatePipe } from '@angular/common'
import { AuthService } from '../../../core/services/auth.service'
import { VendorService } from '../../../core/services/vendor.service'
import { Review } from '../../../shared/models'

@Component({
  selector: 'app-vendor-reviews',
  standalone: true,
  imports: [FormsModule, TranslateModule, DatePipe],
  template: `
    <div class="space-y-4">
      <h2 class="text-lg font-bold">{{ 'vendor.reviews' | translate }}</h2>

      <!-- Write Review (for wholesaler) -->
      @if (canReview()) {
        <div class="ws-card p-4 space-y-3">
          <h3 class="font-medium text-sm">{{ 'review.write' | translate }}</h3>
          <div class="flex gap-1">
            @for (star of [1, 2, 3, 4, 5]; track star) {
              <button (click)="newRating = star">
                <span
                  class="material-icons text-2xl"
                  [class]="star <= newRating ? 'text-yellow-400' : 'text-gray-300'"
                >
                  star
                </span>
              </button>
            }
          </div>
          <textarea
            class="ws-input min-h-[60px]"
            [(ngModel)]="newComment"
            [placeholder]="'review.comment_placeholder' | translate"
          ></textarea>
          <button class="ws-btn ws-btn--primary text-sm" (click)="submitReview()">
            {{ 'review.submit' | translate }}
          </button>
        </div>
      }

      <!-- Reviews List -->
      @for (review of reviews(); track review.id) {
        <div class="ws-card p-4">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                <span class="material-icons text-sm text-blue-400">person</span>
              </div>
              <span class="font-medium text-sm">{{ review.reviewer_name || 'User' }}</span>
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
export class VendorReviewsComponent implements OnInit {
  private auth = inject(AuthService)
  private vendorService = inject(VendorService)

  reviews = signal<Review[]>([])
  canReview = signal(false)
  newRating = 5
  newComment = ''
  private vendorId = ''

  async ngOnInit() {
    const profile = this.auth.profile()
    if (profile) {
      const vp = await this.vendorService.getVendorProfile(profile.id)
      if (vp) {
        this.vendorId = vp.id
        await this.loadReviews()
      }
    }
  }

  async loadReviews() {
    const data = await this.vendorService.getVendorReviews(this.vendorId)
    this.reviews.set(data)
  }

  async submitReview() {
    if (!this.newRating) return
    await this.vendorService.submitReview({
      reviewer_id: this.auth.currentUser()?.id,
      reviewer_role: this.auth.role()!,
      target_id: this.vendorId,
      target_role: 'vendor',
      rating: this.newRating,
      comment: this.newComment || null,
    })
    this.newRating = 5
    this.newComment = ''
    await this.loadReviews()
  }
}
