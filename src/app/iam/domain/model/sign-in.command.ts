/** Captures the credentials required to authenticate in the IAM context. */
export class SignInCommand {
  readonly username: string;
  readonly password: string;

  constructor(props: { username: string; password: string }) {
    this.username = props.username;
    this.password = props.password;
  }
}
