import { Routes } from '@angular/router'
import { authGuard } from './core/guards/auth.guard'
import { roleGuard } from './core/guards/role.guard'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'vendor',
    canActivate: [authGuard, roleGuard],
    data: { allowedRoles: ['vendor'] },
    loadChildren: () =>
      import('./features/vendor/vendor.routes').then((m) => m.VENDOR_ROUTES),
  },
  {
    path: 'wholesaler',
    canActivate: [authGuard, roleGuard],
    data: { allowedRoles: ['wholesaler'] },
    loadChildren: () =>
      import('./features/wholesaler/wholesaler.routes').then(
        (m) => m.WHOLESALER_ROUTES
      ),
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { allowedRoles: ['admin'] },
    loadChildren: () =>
      import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: 'auth/login' },
]
