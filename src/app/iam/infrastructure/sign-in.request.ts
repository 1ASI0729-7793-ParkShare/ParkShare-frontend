/** Payload sent to POST /tokens. */
export interface SignInRequest {
  username: string;
  password: string;
}
