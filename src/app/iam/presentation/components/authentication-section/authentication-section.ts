import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { IamStore } from '../../../application/iam.store';

/** Shows the signed-in account and the sign-out action in the top bar. */
@Component({
  selector: 'app-authentication-section',
  imports: [MatButton, MatIcon, TranslatePipe],
  templateUrl: './authentication-section.html',
  styleUrl: './authentication-section.css',
})
export class AuthenticationSection {
  protected readonly store = inject(IamStore);

  protected signOut(): void {
    this.store.signOut();
  }
}
