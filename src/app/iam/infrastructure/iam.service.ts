import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { SignInCommand } from '../domain/model/sign-in.command';
import { SignUpCommand } from '../domain/model/sign-up.command';
import { SignInApiEndpoint } from './sign-in-api-endpoint';
import { SignInAssembler } from './sign-in-assembler';
import { SignInResource } from './sign-in-response';
import { SignUpApiEndpoint } from './sign-up-api-endpoint';
import { SignUpAssembler } from './sign-up-assembler';
import { SignUpResource } from './sign-up-response';

/** Infrastructure facade that exposes IAM endpoint operations. */
@Service()
export class IamService {
  private readonly http = inject(HttpClient);
  private readonly signUpEndpoint = new SignUpApiEndpoint(this.http, new SignUpAssembler());
  private readonly signInEndpoint = new SignInApiEndpoint(this.http, new SignInAssembler());

  signUp = (command: SignUpCommand): Observable<SignUpResource> =>
    this.signUpEndpoint.signUp(command);

  signIn = (command: SignInCommand): Observable<SignInResource> =>
    this.signInEndpoint.signIn(command);
}
