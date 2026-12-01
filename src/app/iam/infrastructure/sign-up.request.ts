/** Payload sent to POST /users. */
export interface SignUpRequest {
  username: string;
  password: string;
  role: 'DRIVER' | 'OWNER';
}
