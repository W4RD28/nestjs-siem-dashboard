import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsInt, Min, IsEnum } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { RiskLevel, AlertSortField, SortOrder } from 'src/common/enums/enums';

export class GetAlertsQueryDto {
  @ApiPropertyOptional({ example: 'Finance' })
  @IsOptional()
  @IsString()
  department?: string;

  @ApiPropertyOptional({ enum: RiskLevel })
  @IsOptional()
  @IsEnum(RiskLevel)
  risk?: RiskLevel;

  @ApiPropertyOptional({ example: '89.207.132.170' })
  @IsOptional()
  @IsString()
  sourceIp?: string;

  @ApiPropertyOptional({ example: '192.168.10.25' })
  @IsOptional()
  @IsString()
  targetIp?: string;

  @ApiPropertyOptional({
    type: Number,
    isArray: true,
    example: [1, 2],
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value == null) {
      return undefined;
    }

    const values = Array.isArray(value)
      ? value
      : [value];

    return values.map(Number);
  })
  @IsInt({ each: true })
  severity?: number[];

  @ApiPropertyOptional({ example: 'CVE-2023' })
  @IsOptional()
  @IsString()
  alertName?: string;

  @ApiPropertyOptional({ example: '2026-06-01T00:00:00Z' })
  @IsOptional()
  from?: string;

  @ApiPropertyOptional({ example: '2026-06-01T23:59:59Z' })
  @IsOptional()
  to?: string;

  @ApiPropertyOptional({ enum: AlertSortField, default: AlertSortField.TIMESTAMP })
  @IsOptional()
  @IsEnum(AlertSortField)
  sort?: AlertSortField = AlertSortField.TIMESTAMP;

  @ApiPropertyOptional({ enum: SortOrder, default: SortOrder.DESC })
  @IsOptional()
  @IsEnum(SortOrder)
  order?: SortOrder = SortOrder.DESC;

  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({ example: 20, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 20;
}

export class GetMonitoredAlertsQueryDto {
  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({ example: 20, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 20;

  @ApiPropertyOptional({
    description: 'Filter monitored IPs only',
    example: '185.220.101.5',
  })
  @IsOptional()
  @IsString()
  sourceIp?: string;

  @ApiPropertyOptional({
    description: 'Filter attacked internal target',
    example: '192.168.10.25',
  })
  @IsOptional()
  @IsString()
  targetIp?: string;

  @ApiPropertyOptional({
    type: Number,
    isArray: true,
    example: [1, 2],
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value == null) {
      return undefined;
    }

    const values = Array.isArray(value)
      ? value
      : [value];

    return values.map(Number);
  })
  @IsInt({ each: true })
  severity?: number[];

  @ApiPropertyOptional({
    example: 'CVE-2023',
  })
  @IsOptional()
  @IsString()
  alertName?: string;

  @ApiPropertyOptional({
    example: '2026-06-01T00:00:00Z',
  })
  @IsOptional()
  from?: string;

  @ApiPropertyOptional({
    example: '2026-06-01T23:59:59Z',
  })
  @IsOptional()
  to?: string;

  @ApiPropertyOptional({
    enum: AlertSortField,
    default: AlertSortField.TIMESTAMP,
  })
  @IsOptional()
  @IsEnum(AlertSortField)
  sort?: AlertSortField = AlertSortField.TIMESTAMP;

  @ApiPropertyOptional({
    enum: SortOrder,
    default: SortOrder.DESC,
  })
  @IsOptional()
  @IsEnum(SortOrder)
  order?: SortOrder = SortOrder.DESC;
}
