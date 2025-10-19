import { Module } from '@nestjs/common';

import { IdeasController } from './ideas.controller';
import { IdeasService } from './ideas.service';
import { DatabaseModule } from '../../config/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [IdeasController],
  providers: [IdeasService],
  exports: [IdeasService],
})
export class IdeasModule {}