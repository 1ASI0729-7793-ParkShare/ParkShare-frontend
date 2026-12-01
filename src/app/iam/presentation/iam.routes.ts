import { Routes } from '@angular/router';

const signInForm = () =>
  import('./views/sign-in-form/sign-in-form').then((m) => m.SignInForm);
const signUpForm = () =>
  import('./views/sign-up-form/sign-up-form').then((m) => m.SignUpForm);

/** Route tree for the IAM presentation views (mounted under /iam). */
export const iamRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sign-in' },
  { path: 'sign-in', loadComponent: signInForm },
  { path: 'sign-up', loadComponent: signUpForm },
];
