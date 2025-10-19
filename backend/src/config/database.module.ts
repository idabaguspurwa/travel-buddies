import { Module, Global } from '@nestjs/common';
import { SupabaseConfig } from './supabase.config';
import { DatabaseService } from './database.service';

@Global()
@Module({
  providers: [SupabaseConfig, DatabaseService],
  exports: [SupabaseConfig, DatabaseService],
})
export class DatabaseModule {}