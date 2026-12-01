import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SignUpCommand } from '../domain/model/sign-up.command';
import { SignUpAssembler } from './sign-up-assembler';
import { SignUpResource, SignUpResponse } from './sign-up-response';

export const SIGN_UP_URL = `${environment.platformProviderApiBaseUrl}${environment.platformProviderSignUpEndpointPath}`;

/** Encapsulates IAM sign-up HTTP operations. */
export class SignUpApiEndpoint {
  constructor(
    private readonly http: HttpClient,
    private readonly assembler: SignUpAssembler,
  ) {}

  signUp = (command: SignUpCommand): Observable<SignUpResource> =>
    this.http
      .post<SignUpResponse>(SIGN_UP_URL, this.assembler.toRequestFromCommand(command))
      .pipe(map((response) => this.assembler.toResourceFromResponse(response)));
}
