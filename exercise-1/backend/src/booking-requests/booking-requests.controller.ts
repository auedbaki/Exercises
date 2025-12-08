import { Controller, Get } from '@nestjs/common';
import { BookingRequestsService } from './booking-requests.service';

@Controller('booking-requests')
export class BookingRequestsController {
  constructor(private readonly service: BookingRequestsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}

