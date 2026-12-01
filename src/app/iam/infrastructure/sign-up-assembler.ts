import { SignUpCommand } from '../domain/model/sign-up.command';
import { SignUpRequest } from './sign-up.request';
import { SignUpResource, SignUpResponse } from './sign-up-response';

/** Maps IAM sign-up commands and endpoint payloads. */
export class SignUpAssembler {
  toRequestFromCommand = (command: SignUpCommand): SignUpRequest => ({
    username: command.username,
    password: command.password,
    role: command.role,
  });

  toResourceFromResponse = (response: SignUpResponse): SignUpResource => ({
    id: response.id,
    username: response.username,
    roles: response.roles ?? [],
    profileId: response.profileId ?? null,
  });
}
