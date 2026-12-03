import { Reservation } from './reservation.entity';

const confirmed = () =>
  new Reservation({
    id: 2039, parkingListingId: 1, ownerId: 1, driverId: 1, driverName: 'Daniela Ríos',
    vehiclePlate: 'BXQ-418', vehicleModel: 'Toyota Yaris', spaceName: 'Larco', spaceAddress: 'Av. Larco 841',
    hourlyRate: 6, plannedEntry: '2026-10-08T14:30:00.000Z', plannedHours: 3, status: 'confirmed',
    startedAt: null, endedAt: null, totalCost: null,
  });

describe('Reservation', () => {
  it('should estimate what the owner receives', () => {
    expect(confirmed().estimatedAmount).toBe(18);
    expect(confirmed().code).toBe('R-2039');
  });

  it('should follow confirmed → in-use → completed', () => {
    const start = new Date('2026-10-08T15:00:00.000Z');
    const end = new Date('2026-10-08T16:30:00.000Z');
    const done = confirmed().start(start).finish(end);
    expect(done.status).toBe('completed');
    expect(done.totalCost).toBe(12);
    expect(done.costAt(new Date('2026-10-09T00:00:00.000Z'))).toBe(12);
  });

  it('should charge per hour or fraction while in use', () => {
    const started = new Date('2026-10-08T15:00:00.000Z');
    const inUse = confirmed().start(started);
    const at = (minutes: number) => inUse.costAt(new Date(started.getTime() + minutes * 60 * 1000));
    expect(at(0)).toBe(6);
    expect(at(1)).toBe(6);
    expect(at(60)).toBe(6);
    expect(at(61)).toBe(12);
    expect(at(74)).toBe(12);
    expect(at(121)).toBe(18);
  });

  it('should let the driver cancel only before the stay starts', () => {
    expect(confirmed().canCancel).toBe(true);
    const cancelled = confirmed().cancel();
    expect(cancelled.status).toBe('cancelled');
    expect(cancelled.isActive).toBe(false);
    expect(() => cancelled.start(new Date())).toThrow();
    expect(() => confirmed().start(new Date()).cancel()).toThrow();
  });

  it('should reject invalid transitions', () => {
    expect(() => confirmed().finish(new Date())).toThrow();
    expect(() => confirmed().cancel().cancel()).toThrow();
  });

  it('should not mutate the original reservation', () => {
    const original = confirmed();
    original.cancel();
    expect(original.status).toBe('confirmed');
  });
});
