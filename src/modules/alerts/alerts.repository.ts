import { Inject, Injectable } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';
import { ELASTICSEARCH_CLIENT } from 'src/infrastructure/elasticsearch/elasticsearch.token';

export type AlertFilters = {
  targetIp?: string | string[];
  sourceIp?: string | string[];

  severity?: number | number[];
  alertName?: string;

  from?: string;
  to?: string;

  page?: number;
  limit?: number;

  sort?: 'timestamp' | 'severity';
  order?: 'asc' | 'desc';
};

export type AlertHit = {
  timestamp: string;
  source_ip: string;
  target_ip: string;
  alert_name: string;
  severity: number;
};

@Injectable()
export class AlertsRepository {
  constructor(
    @Inject(ELASTICSEARCH_CLIENT) private readonly esClient: Client,
  ) { }

  async search(filters: AlertFilters): Promise<{
    items: AlertHit[];
    total: number;
  }> {
    try {
      const page = filters.page ?? 1;
      const limit = filters.limit ?? 20;
      const sortField = filters.sort ?? 'timestamp';
      const sortOrder = filters.order ?? 'desc';

      const from = (page - 1) * limit;

      const response = await this.esClient.search({
        index: 'security-alerts',
        from,
        size: limit,

        query: this.buildQuery(filters),

        sort: [
          {
            [sortField]: {
              order: sortOrder,
              unmapped_type: sortField === 'timestamp' ? 'date' : 'long',
              missing: '_last',
            },
          },
        ],
      });

      const hits = response?.hits?.hits ?? [];

      const items: AlertHit[] = hits.map((hit: any) => ({
        timestamp: hit._source.timestamp,
        source_ip: hit._source.src_ip,
        target_ip: hit._source.network_target_ip,
        alert_name: hit._source.signature_name,
        severity: hit._source.severity,
      }));

      const total =
        typeof response?.hits?.total === 'number'
          ? response.hits.total
          : response?.hits?.total?.value ?? 0;

      return {
        items,
        total,
      };

    } catch (err) {
      console.error('Error searching alerts', err);
      throw err
    }
  }

  private buildQuery(filters: AlertFilters) {
    const filter: any[] = [];
    const must: any[] = [];

    const sourceIps = filters.sourceIp
      ? Array.isArray(filters.sourceIp)
        ? filters.sourceIp
        : [filters.sourceIp]
      : [];

    const targetIps = filters.targetIp
      ? Array.isArray(filters.targetIp)
        ? filters.targetIp
        : [filters.targetIp]
      : [];

    if (sourceIps.length) {
      filter.push({
        terms: {
          src_ip: sourceIps,
        },
      });
    }

    if (targetIps.length) {
      filter.push({
        terms: {
          network_target_ip: targetIps,
        },
      });
    }

    if (filters.severity !== undefined) {
      filter.push({
        terms: {
          severity: Array.isArray(filters.severity)
            ? filters.severity
            : [filters.severity],
        },
      });
    }

    if (filters.from || filters.to) {
      filter.push({
        range: {
          timestamp: {
            gte: filters.from,
            lte: filters.to,
          },
        },
      });
    }

    if (filters.alertName) {
      must.push({
        match: {
          signature_name: {
            query: filters.alertName,
            operator: 'and',
          },
        },
      });
    }

    return {
      bool: {
        filter,
        must,
      },
    };
  }

  async countByIps(targetIps: string[]): Promise<number> {
    if (!targetIps.length) return 0;

    const res = await this.esClient.count({
      index: 'security-alerts',
      query: {
        terms: {
          network_target_ip: targetIps,
        },
      },
    });

    return res.count ?? 0;
  }

  async getTopTargetIps(): Promise<
    { ip: string; total_attacks: number }[]
  > {
    const response = await this.esClient.search({
      index: 'security-alerts',
      size: 0,
      aggs: {
        top_targets: {
          terms: {
            field: 'network_target_ip',
            size: 5,
            order: { _count: 'desc' },
          },
        },
      },
    });

    const buckets =
      (response.aggregations as any)?.top_targets?.buckets ?? [];

    return buckets.map((b: any) => ({
      ip: b.key,
      total_attacks: b.doc_count,
    }));
  }

  async searchBySourceIps(filters: {
    sourceIps: string[];
    page?: number;
    limit?: number;
  }) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const from = (page - 1) * limit;

    if (!filters.sourceIps.length) {
      return { items: [], total: 0 };
    }

    const response = await this.esClient.search({
      index: 'security-alerts',
      from,
      size: limit,
      query: {
        bool: {
          filter: [
            {
              terms: {
                src_ip: filters.sourceIps,
              },
            },
          ],
        },
      },
      sort: [
        {
          timestamp: {
            order: 'desc',
          },
        },
      ],
    });

    const hits = response?.hits?.hits ?? [];

    const items = hits.map((hit: any) => ({
      timestamp: hit._source.timestamp,
      source_ip: hit._source.src_ip,
      target_ip: hit._source.network_target_ip,
      alert_name: hit._source.signature_name,
      severity: hit._source.severity,
    }));

    const total =
      typeof response.hits.total === 'number'
        ? response.hits.total
        : response.hits.total?.value ?? 0;

    return { items, total };
  }
}
