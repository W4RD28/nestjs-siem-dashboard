import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { ElasticsearchModule } from 'src/infrastructure/elasticsearch/elasticsearch.module';

@Module({
  imports: [
    DatabaseModule,
    ElasticsearchModule,
  ],
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule { }
