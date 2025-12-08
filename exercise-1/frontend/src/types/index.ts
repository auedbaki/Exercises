export interface Booking {
  id: string;
  bookingNumber: string;
  locationCode: string;
  factoryName: string;
  productName: string;
  quantity: number;
  requestStartDate: string;
  requestEndDate: string;
}

export interface InspectionGroup {
  id: string;
  locationCode: string;
  locationName: string;
  scheduledDate: string | null;
  inspectorId: string | null;
  inspectorName: string | null;
  bookings: Booking[];
}

export interface PlanResponse {
  groups: InspectionGroup[];
}

