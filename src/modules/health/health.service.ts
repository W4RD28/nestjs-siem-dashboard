import { Inject, Injectable } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';
import { DRIZZLE_DB } from 'src/infrastructure/database/database.token';
import { ELASTICSEARCH_CLIENT } from 'src/infrastructure/elasticsearch/elasticsearch.token';
import type { DrizzleDB } from 'src/infrastructure/database/database.types';

@Injectable()
export class HealthService {
  constructor(
    @Inject(DRIZZLE_DB)
    private readonly db: DrizzleDB,

    @Inject(ELASTICSEARCH_CLIENT)
    private readonly elastic: Client,
  ) { }

  async check() {
    const services = {
      postgres: 'down',
      elasticsearch: 'down',
    };

    let status = 'healthy';

    try {
      await this.db.execute('SELECT 1');
      services.postgres = 'up';
    } catch {
      status = 'unhealthy';
    }

    try {
      await this.elastic.ping();
      services.elasticsearch = 'up';
    } catch {
      status = 'unhealthy';
    }

    return {
      status,
      services,
    };
  }
}
