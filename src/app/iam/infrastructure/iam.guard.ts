import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { IamStore } from '../application/iam.store';
import { IamRole } from '../domain/model/iam-roles';

/** Blocks protected routes when no authenticated IAM session exists. */
export const iamGuard: CanActivateFn = (_route, state) => {
  const store = inject(IamStore);
  const router = inject(Router);
  if (store.isSignedIn()) return true;
  return router.createUrlTree(['/iam/sign-in'], { queryParams: { returnUrl: state.url } });
};

/** Allows a route only to accounts with the given role (ADMIN always passes). */
export const roleGuard =
  (role: IamRole): CanActivateFn =>
  () => {
    const store = inject(IamStore);
    const router = inject(Router);
    if (!store.isSignedIn()) return router.createUrlTree(['/iam/sign-in']);
    if (store.hasRole(role)) return true;
    return router.createUrlTree([store.homeUrl()]);
  };
