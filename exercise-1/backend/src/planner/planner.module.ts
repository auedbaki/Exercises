import { Module } from '@nestjs/common';
import { PlannerController } from './planner.controller';
import { SchedulerService } from './scheduler.service';
import { BookingRequestsModule } from '../booking-requests/booking-requests.module';
import { InspectorsModule } from '../inspectors/inspectors.module';

@Module({
  imports: [BookingRequestsModule, InspectorsModule],
  controllers: [PlannerController],
  providers: [SchedulerService],
})
export class PlannerModule {}

