import {
  pgTable,
  serial,
  varchar,
} from 'drizzle-orm/pg-core';

export const internalInfrastructureAssets =
  pgTable(
    'internal_infrastructure_assets',
    {
      id: serial('id').primaryKey(),
      assetName: varchar('asset_name', {
        length: 255,
      }).notNull(),
      hostIdentifierLocal: varchar(
        'host_identifier_local',
        {
          length: 255,
        },
      ).notNull(),
      departmentOwner: varchar(
        'department_owner',
        {
          length: 255,
        },
      ).notNull(),
      riskLevel: varchar('risk_level', {
        length: 50,
      }).notNull(),
    },
  );
