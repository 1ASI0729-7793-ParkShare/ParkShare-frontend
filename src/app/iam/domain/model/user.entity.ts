import { BaseEntity } from '../../../shared/domain/model/base-entity';
import { IamRole } from './iam-roles';

/** Authenticated account in the IAM domain model. */
export class User implements BaseEntity {
  readonly id: number;
  readonly username: string;
  readonly roles: IamRole[];

  constructor(props: { id: number; username: string; roles: IamRole[] }) {
    this.id = props.id;
    this.username = props.username;
    this.roles = props.roles;
  }
}
