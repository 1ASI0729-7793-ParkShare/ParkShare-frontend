/** Response of POST /users. */
export interface SignUpResponse {
  id: number;
  username: string;
  roles?: string[];
  profileId?: number | null;
}

/** Application-level sign-up resource. */
export interface SignUpResource {
  id: number;
  username: string;
  roles: string[];
  profileId: number | null;
}
