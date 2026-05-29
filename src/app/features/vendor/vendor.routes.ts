import { Routes } from '@angular/router'
import { VendorShellComponent } from './shell/vendor-shell.component'

export const VENDOR_ROUTES: Routes = [
  {
    path: '',
    component: VendorShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/vendor-dashboard.component').then(
            (m) => m.VendorDashboardComponent
          ),
      },
      {
        path: 'pages',
        loadComponent: () =>
          import('./pages/vendor-pages.component').then(
            (m) => m.VendorPagesComponent
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./products/product-list.component').then(
            (m) => m.ProductListComponent
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./orders/vendor-orders.component').then(
            (m) => m.VendorOrdersComponent
          ),
      },
      {
        path: 'reviews',
        loadComponent: () =>
          import('./reviews/vendor-reviews.component').then(
            (m) => m.VendorReviewsComponent
          ),
      },
    ],
  },
]
