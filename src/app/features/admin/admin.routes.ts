import { Routes } from '@angular/router'
import { AdminShellComponent } from './shell/admin-shell.component'

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
      {
        path: 'vendors',
        loadComponent: () =>
          import('./vendors/admin-vendors.component').then(
            (m) => m.AdminVendorsComponent
          ),
      },
      {
        path: 'wholesalers',
        loadComponent: () =>
          import('./wholesalers/admin-wholesalers.component').then(
            (m) => m.AdminWholesalersComponent
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./orders/admin-orders.component').then(
            (m) => m.AdminOrdersComponent
          ),
      },
      {
        path: 'create-user',
        loadComponent: () =>
          import('./create-user/admin-create-user.component').then(
            (m) => m.AdminCreateUserComponent
          ),
      },
    ],
  },
]
