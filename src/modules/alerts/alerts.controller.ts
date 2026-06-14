import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { AlertsService } from './alerts.service';
import { GetAlertsQueryDto, GetMonitoredAlertsQueryDto } from './alerts.dto';

@ApiTags('Alerts')
@Controller('alerts')
export class AlertsController {
  constructor(
    private readonly alertsService: AlertsService,
  ) { }

  @Get()
  @ApiOperation({
    summary: 'Get filtered security alert logs',
  })
  @ApiOkResponse({
    description: 'Successfully fetched alert logs',
    schema: {
      example: {
        success: true,
        message: 'Successfully fetched alert logs',
        meta: {
          total_data: 12,
          page: 1,
          limit: 20,
        },
        data: [
          {
            timestamp: '2026-06-01T10:01:00Z',
            source_ip: '185.220.101.5',
            target_ip: '192.168.20.50',
            alert_name:
              'BROWSER-CHROME CVE-2023-3079 Exploit Attempt',
            severity: 1,
          },
        ],
      },
    },
  })
  async getAlerts(@Query() query: GetAlertsQueryDto) {
    return this.alertsService.getAlerts(query);
  }

  @Get('top-targets')
  @ApiOperation({
    summary: 'Get top targeted assets',
  })
  @ApiOkResponse({
    description: 'Successfully fetched top targeted assets',
    schema: {
      example: {
        success: true,
        message: "Successfully fetched top targeted assets",
        meta: {
          total_data: 1
        },
        data: [
          {
            target_ip: "192.168.10.25",
            total_attacks: 6,
            asset_name: "Server Core Finance",
            department: "Finance"
          }
        ]
      }
    }
  })
  async getTopTargets() {
    return this.alertsService.getTopTargets();
  }

  @Get('monitoring')
  @ApiOperation({ summary: 'Get alerts from monitored IPs' })
  async getMonitored(@Query() query: GetMonitoredAlertsQueryDto) {
    return this.alertsService.getMonitoredAlerts(query);
  }
}
