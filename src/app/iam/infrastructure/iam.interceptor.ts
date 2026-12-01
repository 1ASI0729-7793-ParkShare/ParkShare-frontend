import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IamStore } from '../application/iam.store';
import { SIGN_IN_URL } from './sign-in-api-endpoint';

/**
 * Adds the bearer token to requests sent to the ParkShare API only, and closes the
 * session when the backend answers 401 (expired or invalid token).
 */
export const iamInterceptor: HttpInterceptorFn = (request, next) => {
  const store = inject(IamStore);
  const token = store.currentToken();
  const isApiRequest = request.url.startsWith(environment.platformProviderApiBaseUrl);

  const handled =
    token && isApiRequest
      ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : request;

  return next(handled).pipe(
    catchError((error: unknown) => {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        isApiRequest &&
        token &&
        request.url !== SIGN_IN_URL
      ) {
        store.signOut();
      }
      return throwError(() => error);
    }),
  );
};
