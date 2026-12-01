import { SignInCommand } from '../domain/model/sign-in.command';
import { SignInRequest } from './sign-in.request';
import { SignInResource, SignInResponse } from './sign-in-response';

/** Maps IAM sign-in commands and endpoint payloads. */
export class SignInAssembler {
  toRequestFromCommand = (command: SignInCommand): SignInRequest => ({
    username: command.username,
    password: command.password,
  });

  toResourceFromResponse = (response: SignInResponse): SignInResource => ({
    id: response.id,
    username: response.username,
    token: response.token,
    roles: response.roles ?? [],
    profileId: response.profileId ?? null,
  });
}
