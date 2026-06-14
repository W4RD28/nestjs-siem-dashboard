import { Injectable } from '@nestjs/common';
import { AlertsRepository } from './alerts.repository';
import { AssetsRepository } from 'src/common/repositories/assets.repository';
import { OK } from 'src/common/responses/ok';
import { GetAlertsQuery, GetMonitoredAlertsQuery } from './alerts.types';
import { IpOfInterestRepository } from '../ip-of-interest/ip-of-interest.repository';

@Injectable()
export class AlertsService {
  constructor(
    private readonly alertsRepository: AlertsRepository,
    private readonly assetsRepository: AssetsRepository,
    private readonly ipOfInterestRepository: IpOfInterestRepository,
  ) { }

  async getMonitoredAlerts(query: GetMonitoredAlertsQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const ips = await this.ipOfInterestRepository.findActiveIps(query.sourceIp);

    if (!ips.length) {
      return OK(
        'Successfully retrieved monitored IP activity',
        [],
        {
          total_data: 0,
          page,
          limit,
        },
      );
    }

    const result = await this.alertsRepository.search({
      sourceIp: ips,
      targetIp: query.targetIp,

      severity: query.severity,
      alertName: query.alertName,

      from: query.from,
      to: query.to,

      sort: query.sort,
      order: query.order,

      page,
      limit,
    });

    return OK(
      'Successfully retrieved monitored IP activity',
      result.items,
      {
        total_data: result.total,
        page,
        limit,
      },
    );
  }

  async getTopTargets() {
    const topIps = await this.alertsRepository.getTopTargetIps();
    const ips = topIps.map((x) => x.ip);

    const assets = await this.assetsRepository.findByIps(ips);
    const assetMap = new Map(
      assets.map((a) => [a.hostIdentifierLocal, a]),
    );

    const data = topIps.map((item) => {
      const asset = assetMap.get(item.ip);

      return {
        target_ip: item.ip,
        total_attacks: item.total_attacks,
        asset_name: asset?.assetName ?? null,
        department: asset?.departmentOwner ?? null,
      };
    });

    return OK(
      'Successfully fetched top targeted assets',
      data,
      {
        total_data: data.length,
      },
    );
  }

  async getAlerts(query: GetAlertsQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const assetIps = await this.getTargetIps(query);

    const targetIps = query.targetIp
      ? [query.targetIp]
      : assetIps.length
        ? assetIps
        : undefined;

    const result = await this.alertsRepository.search({
      sourceIp: query.sourceIp,
      targetIp: targetIps,

      severity: query.severity,
      alertName: query.alertName,

      from: query.from,
      to: query.to,

      sort: query.sort,
      order: query.order,

      page,
      limit,
    });

    return OK(
      'Alerts fetched successfully',
      result.items,
      {
        total_data: result.total,
        page,
        limit,
      },
    );
  }

  private async getTargetIps(query: GetAlertsQuery) {
    // Only use PostgreSQL enrichment if needed
    if (!query.department && !query.risk) {
      return [];
    }

    const assets = await this.assetsRepository.findMany({
      department: query.department,
      risk: query.risk,
    });

    return assets.map((a) => a.hostIdentifierLocal);
  }
}
