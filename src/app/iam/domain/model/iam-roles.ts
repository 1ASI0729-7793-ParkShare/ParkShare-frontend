/** Roles returned by the backend IAM context. */
export type IamRole = 'ROLE_DRIVER' | 'ROLE_OWNER' | 'ROLE_ADMIN';

/** Account types a person can pick at sign-up (ADMIN cannot be requested). */
export type SignUpRole = 'DRIVER' | 'OWNER';

export const SIGN_UP_ROLES: SignUpRole[] = ['DRIVER', 'OWNER'];
