import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { DRIZZLE_DB } from './database.token';
import { DB_CONFIG } from '../config/env';

export const databaseProviders = [
  {
    provide: DRIZZLE_DB,

    useFactory: () => {
      if (!DB_CONFIG.url) {
        throw new Error('DATABASE_URL is required');
      }

      const pool = new Pool({
        connectionString: DB_CONFIG.url,

        // optional tuning
        max: 10,
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
      });

      return drizzle(pool);
    },
  },
];
