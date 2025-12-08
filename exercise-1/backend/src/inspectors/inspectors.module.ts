import { Module } from '@nestjs/common';
import { InspectorsService } from './inspectors.service';

@Module({
  providers: [InspectorsService],
  exports: [InspectorsService],
})
export class InspectorsModule {}

