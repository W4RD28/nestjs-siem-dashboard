import { Injectable, Inject } from "@nestjs/common";
import { DRIZZLE_DB } from "src/infrastructure/database/database.token";
import type { DrizzleDB } from "src/infrastructure/database/database.types";
import { CreateIpOfInterestDto, UpdateIpOfInterestDto } from "./ip-of-interest.dto";
import { ipOfInterest } from "src/infrastructure/database/schema/ip-of-interest";
import { and, asc, desc, eq, ilike, isNull, or, SQL, sql } from "drizzle-orm";
import validator from "validator";

type FindAllIpOfInterestQuery = {
  page?: number;
  limit?: number;

  severity?: string;
  source?: string;
  isActive?: boolean;

  search?: string;

  sort?: 'createdAt' | 'severity' | 'ipAddress';
  order?: 'asc' | 'desc';
};

@Injectable()
export class IpOfInterestRepository {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDB) { }

  async create(data: CreateIpOfInterestDto) {
    return await this.db.transaction(async (tx) => {
      const result = await tx
        .insert(ipOfInterest)
        .values({
          ...data,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      return result[0];
    });
  }

  async findAll(query: FindAllIpOfInterestQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const offset = (page - 1) * limit;

    const sortOrder = query.order ?? 'desc';

    const conditions: any[] = [
      isNull(ipOfInterest.deletedAt),
    ];

    if (query.severity) {
      conditions.push(eq(ipOfInterest.severity, query.severity));
    }

    if (query.source) {
      conditions.push(eq(ipOfInterest.source, query.source));
    }

    if (typeof query.isActive === 'boolean') {
      conditions.push(eq(ipOfInterest.isActive, query.isActive));
    }

    const search = query.search?.trim();
    if (search) {
      const isIp = validator.isIP(search);

      if (isIp) {
        conditions.push(eq(ipOfInterest.ipAddress, search));
      } else {
        conditions.push(ilike(ipOfInterest.reason, `%${search}%`));
      }
    }

    const whereClause = and(...conditions);

    // Custom override, could use enum in the database instead
    const severityOrder = sql<number>`
      CASE ${ipOfInterest.severity}
        WHEN 'Low' THEN 1
        WHEN 'Medium' THEN 2
        WHEN 'High' THEN 3
        ELSE 0
      END
    `;

    const sortMap = {
      createdAt: ipOfInterest.createdAt,
      severity: severityOrder,
      ipAddress: ipOfInterest.ipAddress,
    };

    const sortField = query.sort ?? 'createdAt';

    const orderBy =
      sortOrder === 'asc'
        ? asc(sortMap[sortField])
        : desc(sortMap[sortField]);

    // data query
    const items = await this.db
      .select()
      .from(ipOfInterest)
      .where(whereClause)
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset);

    // count query
    const totalResult = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(ipOfInterest)
      .where(whereClause);

    return {
      items,
      total: Number(totalResult[0].count),
      page,
      limit,
    };
  }

  async findByIp(ip: string) {
    const result = await this.db
      .select()
      .from(ipOfInterest)
      .where(
        and(
          eq(ipOfInterest.ipAddress, ip),
          eq(ipOfInterest.isActive, true)
        )
      )

    return result[0];
  }

  async update(id: number, data: UpdateIpOfInterestDto) {
    return await this.db.transaction(async (tx) => {
      const result = await tx
        .update(ipOfInterest)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(ipOfInterest.id, id),
            eq(ipOfInterest.isActive, true)
          )
        )
        .returning();

      return result[0];
    });
  }

  async softDelete(id: number) {
    return await this.db.transaction(async (tx) => {
      const result = await tx
        .update(ipOfInterest)
        .set({
          deletedAt: new Date(),
          isActive: false,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(ipOfInterest.id, id),
            eq(ipOfInterest.isActive, true)
          )
        )
        .returning();

      return result[0];
    });
  }

  async findActiveIps(sourceIp: string | undefined): Promise<string[]> {
    const conditions: SQL[] = [
      eq(ipOfInterest.isActive, true),
      isNull(ipOfInterest.deletedAt),
    ]

    if (sourceIp !== undefined) {
      conditions.push(eq(ipOfInterest.ipAddress, sourceIp));
    }

    const rows = await this.db
      .select({
        ip: ipOfInterest.ipAddress,
      })
      .from(ipOfInterest)
      .where(
        and(
          ...conditions
        ),
      );

    return rows.map(r => r.ip);
  }
}
