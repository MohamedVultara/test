import { Routes } from '@angular/router'
import { WholesalerShellComponent } from './shell/wholesaler-shell.component'

export const WHOLESALER_ROUTES: Routes = [
  {
    path: '',
    component: WholesalerShellComponent,
    children: [
      { path: '', redirectTo: 'vendors', pathMatch: 'full' },
      {
        path: 'vendors',
        loadComponent: () =>
          import('./vendor-list/vendor-list.component').then(
            (m) => m.VendorListComponent
          ),
      },
      {
        path: 'vendors/:id',
        loadComponent: () =>
          import('./vendor-detail/vendor-detail.component').then(
            (m) => m.VendorDetailComponent
          ),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./cart/cart.component').then((m) => m.CartComponent),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./orders/wholesaler-orders.component').then(
            (m) => m.WholesalerOrdersComponent
          ),
      },
      {
        path: 'reviews',
        loadComponent: () =>
          import('./reviews/wholesaler-reviews.component').then(
            (m) => m.WholesalerReviewsComponent
          ),
      },
    ],
  },
]
