import { SignUpRole } from './iam-roles';

/** Captures the data required to register a new IAM account. */
export class SignUpCommand {
  readonly username: string;
  readonly password: string;
  readonly role: SignUpRole;

  constructor(props: { username: string; password: string; role: SignUpRole }) {
    this.username = props.username;
    this.password = props.password;
    this.role = props.role;
  }
}
