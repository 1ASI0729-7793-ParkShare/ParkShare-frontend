import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IamStore } from '../../../../iam/application/iam.store';

/** Shows the signed-in account: username, active role and initials. */
@Component({
  selector: 'app-user-chip',
  imports: [TranslatePipe],
  templateUrl: './user-chip.html',
  styleUrl: './user-chip.css',
})
export class UserChip {
  protected readonly iam = inject(IamStore);
  private readonly location = inject(Location);

  protected isOwner(): boolean {
    const roles = this.iam.currentRoles();
    const ownerOnly = roles.includes('ROLE_OWNER') && !roles.includes('ROLE_DRIVER');
    return ownerOnly || this.location.path().startsWith('/owner');
  }

  protected displayName(): string {
    return this.iam.currentUsername() ?? '';
  }

  protected initials(): string {
    const name = this.displayName();
    const parts = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const letters =
      parts.length > 1 ? parts[0].charAt(0) + parts[1].charAt(0) : (parts[0] ?? '').slice(0, 2);
    return letters.toUpperCase();
  }
}
