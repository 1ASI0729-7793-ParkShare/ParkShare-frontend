/** Response of POST /tokens. `roles` is optional so older backends still work. */
export interface SignInResponse {
  id: number;
  username: string;
  token: string;
  roles?: string[];
  profileId?: number | null;
}

/** Application-level sign-in resource. */
export interface SignInResource {
  id: number;
  username: string;
  token: string;
  roles: string[];
  profileId: number | null;
}
