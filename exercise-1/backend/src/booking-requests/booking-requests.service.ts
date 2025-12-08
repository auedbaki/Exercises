import { Injectable } from '@nestjs/common';

export interface Booking {
  id: string;
  bookingNumber: string;
  locationCode: string;
  factoryName: string;
  productName: string;
  quantity: number;
  status: string;
  requestStartDate: Date;
  requestEndDate: Date;
  assignedInspectorId: string | null;
}

@Injectable()
export class BookingRequestsService {
  private data: Booking[] = [
    // Shanghai - 2 bookings (same area, tight deadline)
    {
      id: '1', bookingNumber: 'BR-001', locationCode: 'SH-PD',
      factoryName: 'Shanghai Textiles', productName: 'Cotton T-Shirt', quantity: 500,
      status: 'Pending',
      requestStartDate: new Date('2024-01-22'),
      requestEndDate: new Date('2024-01-26'),
      assignedInspectorId: null,
    },
    {
      id: '2', bookingNumber: 'BR-002', locationCode: 'SH-PD',
      factoryName: 'Pudong Garments', productName: 'Denim Jeans', quantity: 300,
      status: 'Pending',
      requestStartDate: new Date('2024-01-22'),
      requestEndDate: new Date('2024-01-26'),
      assignedInspectorId: null,
    },
    // Guangzhou - 2 bookings
    {
      id: '3', bookingNumber: 'BR-003', locationCode: 'GZ-BY',
      factoryName: 'Guangzhou Fashion', productName: 'Silk Blouse', quantity: 400,
      status: 'Pending',
      requestStartDate: new Date('2024-01-22'),
      requestEndDate: new Date('2024-01-30'),
      assignedInspectorId: null,
    },
    {
      id: '4', bookingNumber: 'BR-004', locationCode: 'GZ-BY',
      factoryName: 'Pearl River Textiles', productName: 'Linen Pants', quantity: 250,
      status: 'Pending',
      requestStartDate: new Date('2024-01-22'),
      requestEndDate: new Date('2024-01-30'),
      assignedInspectorId: null,
    },
    // Shenzhen - 1 booking
    {
      id: '5', bookingNumber: 'BR-005', locationCode: 'SZ-NS',
      factoryName: 'Shenzhen Tech Wear', productName: 'Sports Jacket', quantity: 600,
      status: 'Pending',
      requestStartDate: new Date('2024-01-24'),
      requestEndDate: new Date('2024-01-31'),
      assignedInspectorId: null,
    },
  ];

  findAll(): Booking[] {
    return this.data;
  }

  findByIds(ids: string[]): Booking[] {
    return this.data.filter(b => ids.includes(b.id) && b.status === 'Pending');
  }

  assign(id: string, inspectorId: string, date: Date): void {
    const b = this.data.find(x => x.id === id);
    if (b) {
      b.assignedInspectorId = inspectorId;
      b.status = 'Approved';
    }
  }
}

