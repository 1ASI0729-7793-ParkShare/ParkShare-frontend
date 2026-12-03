import { Component, inject } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { BookingStore } from '../../../application/booking.store';
import { RequestCard } from '../../components/request-card/request-card';

/** Owner view: reservations drivers made on the owner's spaces (notifications, nothing to approve). */
@Component({
  selector: 'app-owner-requests-view',
  imports: [RequestCard, MatProgressSpinner, TranslatePipe],
  templateUrl: './owner-requests-view.html',
  styleUrl: './owner-requests-view.css',
})
export class OwnerRequestsView {
  protected readonly store = inject(BookingStore);
}
