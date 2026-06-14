import { Injectable } from '@nestjs/common';
import { DRIZZLE_DB } from 'src/infrastructure/database/database.token';
import { Inject } from '@nestjs/common';
import { eq, and, SQL, inArray } from 'drizzle-orm';
import { internalInfrastructureAssets } from 'src/infrastructure/database/schema/internal-infrastructure-assets';
import type { DrizzleDB } from 'src/infrastructure/database/database.types';

export type AssetFilters = {
  department?: string;
  risk?: string;
};

export type Asset = {
  id: number;
  assetName: string;
  hostIdentifierLocal: string;
  departmentOwner: string;
  riskLevel: string;
};

@Injectable()
export class AssetsRepository {
  constructor(
    @Inject(DRIZZLE_DB)
    private readonly db: DrizzleDB,
  ) { }

  async findOneByIP(ip: string): Promise<Asset> {
    const data = this.db
      .select()
      .from(internalInfrastructureAssets)
      .where(eq(internalInfrastructureAssets.hostIdentifierLocal, ip))
      .limit(1);

    return data[0];
  }

  async findMany(filters: AssetFilters = {}): Promise<Asset[]> {
    const conditions: SQL[] = [];

    if (filters.department) {
      conditions.push(
        eq(
          internalInfrastructureAssets.departmentOwner,
          filters.department,
        ),
      );
    }

    if (filters.risk) {
      conditions.push(
        eq(
          internalInfrastructureAssets.riskLevel,
          filters.risk,
        ),
      );
    }

    const rows = await this.db
      .select()
      .from(internalInfrastructureAssets)
      .where(conditions.length ? and(...conditions) : undefined);

    return rows;
  }

  async findByIps(ips: string[]): Promise<Asset[]> {
    return this.db
      .select()
      .from(internalInfrastructureAssets)
      .where(inArray(internalInfrastructureAssets.hostIdentifierLocal, ips));
  }
}
