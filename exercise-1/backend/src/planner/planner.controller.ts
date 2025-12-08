import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { SchedulerService, InspectionGroup } from './scheduler.service';
import { BookingRequestsService } from '../booking-requests/booking-requests.service';
import { InspectorsService } from '../inspectors/inspectors.service';

@Controller('planner')
export class PlannerController {
  constructor(
    private readonly scheduler: SchedulerService,
    private readonly bookings: BookingRequestsService,
    private readonly inspectors: InspectorsService,
  ) {}

  @Post('generate')
  @HttpCode(HttpStatus.OK)
  generate(@Body() body: { bookingIds: string[] }) {
    const bookings = this.bookings.findByIds(body.bookingIds);
    const inspectors = this.inspectors.findAll();
    const groups = this.scheduler.createPlan(bookings, inspectors);
    return { groups };
  }

  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  confirm(@Body() body: { groups: InspectionGroup[] }) {
    let count = 0;
    for (const g of body.groups) {
      if (!g.inspectorId || !g.scheduledDate) continue;
      for (const b of g.bookings) {
        this.bookings.assign(b.id, g.inspectorId, new Date(g.scheduledDate));
        count++;
      }
    }
    return { message: 'Confirmed', updated: count };
  }
}

