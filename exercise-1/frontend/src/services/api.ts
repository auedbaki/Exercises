import type { Booking, PlanResponse, InspectionGroup } from '../types';

const API = 'http://localhost:3000';

export async function fetchBookings(): Promise<Booking[]> {
  const res = await fetch(`${API}/booking-requests`);
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
}

export async function generatePlan(bookingIds: string[]): Promise<PlanResponse> {
  const res = await fetch(`${API}/planner/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookingIds }),
  });
  if (!res.ok) throw new Error('Failed to generate plan');
  return res.json();
}

export async function confirmPlan(groups: InspectionGroup[]): Promise<void> {
  const res = await fetch(`${API}/planner/confirm`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ groups }),
  });
  if (!res.ok) throw new Error('Failed to confirm');
}

