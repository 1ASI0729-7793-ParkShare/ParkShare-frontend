import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SignInCommand } from '../domain/model/sign-in.command';
import { SignInAssembler } from './sign-in-assembler';
import { SignInResource, SignInResponse } from './sign-in-response';

export const SIGN_IN_URL = `${environment.platformProviderApiBaseUrl}${environment.platformProviderSignInEndpointPath}`;

/** Encapsulates IAM sign-in HTTP operations. */
export class SignInApiEndpoint {
  constructor(
    private readonly http: HttpClient,
    private readonly assembler: SignInAssembler,
  ) {}

  signIn = (command: SignInCommand): Observable<SignInResource> =>
    this.http
      .post<SignInResponse>(SIGN_IN_URL, this.assembler.toRequestFromCommand(command))
      .pipe(map((response) => this.assembler.toResourceFromResponse(response)));
}
