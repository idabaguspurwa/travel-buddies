import { Module } from '@nestjs/common';

import { ItineraryController } from './itinerary.controller';
import { ItineraryService } from './itinerary.service';
import { DatabaseModule } from '../../config/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [ItineraryController],
  providers: [ItineraryService],
  exports: [ItineraryService],
})
export class ItineraryModule {}