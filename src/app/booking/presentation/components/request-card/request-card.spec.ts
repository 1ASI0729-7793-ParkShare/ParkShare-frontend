import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { Reservation } from '../../../domain/model/reservation.entity';
import { RequestCard } from './request-card';

const reservation = (status: Reservation['status']) =>
  new Reservation({
    id: 2039, parkingListingId: 1, ownerId: 1, driverId: 1, driverName: 'Daniela Ríos',
    vehiclePlate: 'BXQ-418', vehicleModel: 'Toyota Yaris', spaceName: 'Estacionamiento techado Larco',
    spaceAddress: 'Av. Larco 841, Miraflores', hourlyRate: 6, plannedEntry: new Date().toISOString(),
    plannedHours: 3, status, startedAt: null, endedAt: null, totalCost: null,
  });

describe('RequestCard', () => {
  let fixture: ComponentFixture<RequestCard>;

  const create = async (status: Reservation['status']) => {
    fixture = TestBed.createComponent(RequestCard);
    fixture.componentRef.setInput('reservation', reservation(status));
    fixture.detectChanges();
    await fixture.whenStable();
  };

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [RequestCard],
      providers: [provideTranslateService()],
    }).compileComponents(),
  );

  it('should show the amount the owner will receive', async () => {
    await create('confirmed');
    expect(fixture.nativeElement.textContent).toContain('S/ 18.00');
  });

  it('should only inform the owner: there is nothing to accept or reject', async () => {
    await create('confirmed');
    expect(fixture.nativeElement.querySelectorAll('button').length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain('booking.requests.notice.confirmed');
  });

  it('should tell the owner when the driver cancelled', async () => {
    await create('cancelled');
    expect(fixture.nativeElement.querySelectorAll('button').length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain('booking.requests.notice.cancelled');
  });
});
