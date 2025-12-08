import { Module } from '@nestjs/common';
import { PlannerModule } from './planner/planner.module';
import { BookingRequestsModule } from './booking-requests/booking-requests.module';
import { InspectorsModule } from './inspectors/inspectors.module';

@Module({
  imports: [PlannerModule, BookingRequestsModule, InspectorsModule],
})
export class AppModule {}

