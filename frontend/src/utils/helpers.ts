import { VehicleStatus, DriverStatus, TripStatus } from '@/types';

export const vehicleStatusConfig: Record<VehicleStatus, { label: string; className: string }> = {
  AVAILABLE: { label: 'Available', className: 'bg-[hsl(var(--status-available-bg))] text-[hsl(var(--status-available))]' },
  ON_TRIP: { label: 'On Trip', className: 'bg-[hsl(var(--status-on-trip-bg))] text-[hsl(var(--status-on-trip))]' },
  IN_SHOP: { label: 'In Shop', className: 'bg-[hsl(var(--status-in-shop-bg))] text-[hsl(var(--status-in-shop))]' },
  RETIRED: { label: 'Retired', className: 'bg-[hsl(var(--status-retired-bg))] text-[hsl(var(--status-retired))]' },
};

export const driverStatusConfig: Record<DriverStatus, { label: string; className: string }> = {
  ON_DUTY: { label: 'On Duty', className: 'bg-[hsl(var(--status-on-duty-bg))] text-[hsl(var(--status-on-duty))]' },
  ON_TRIP: { label: 'On Trip', className: 'bg-[hsl(var(--status-on-trip-bg))] text-[hsl(var(--status-on-trip))]' },
  SUSPENDED: { label: 'Suspended', className: 'bg-[hsl(var(--status-suspended-bg))] text-[hsl(var(--status-suspended))]' },
};

export const tripStatusConfig: Record<TripStatus, { label: string; className: string }> = {
  DRAFT: { label: 'Draft', className: 'bg-[hsl(var(--status-draft-bg))] text-[hsl(var(--status-draft))]' },
  DISPATCHED: { label: 'Dispatched', className: 'bg-[hsl(var(--status-dispatched-bg))] text-[hsl(var(--status-dispatched))]' },
  COMPLETED: { label: 'Completed', className: 'bg-[hsl(var(--status-completed-bg))] text-[hsl(var(--status-completed))]' },
  CANCELLED: { label: 'Cancelled', className: 'bg-[hsl(var(--status-cancelled-bg))] text-[hsl(var(--status-cancelled))]' },
};

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
