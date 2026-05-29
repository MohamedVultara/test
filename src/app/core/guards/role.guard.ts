import { inject } from '@angular/core'
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router'
import { toObservable } from '@angular/core/rxjs-interop'
import { filter, switchMap, take } from 'rxjs'
import { AuthService } from '../services/auth.service'

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService)
  const router = inject(Router)
  const allowedRoles = route.data['allowedRoles'] as string[]

  return toObservable(auth.isLoading).pipe(
    filter((loading) => !loading),
    take(1),
    switchMap(async () => {
      const role = auth.role()
      if (role && allowedRoles.includes(role)) {
        if (role === 'vendor' || role === 'wholesaler') {
          const verified = await auth.isVerifiedUser()
          if (verified) {
            return true
          }
          router.navigate(['/auth/login'])
          return false
        }
        return true
      }
      router.navigate(['/auth/login'])
      return false
    })
  )
}
