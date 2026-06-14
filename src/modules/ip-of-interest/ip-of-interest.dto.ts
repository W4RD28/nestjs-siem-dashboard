import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsIP, IsNotEmpty, IsString, IsIn, IsOptional, IsEnum, IsBoolean, IsInt, Min } from "class-validator";
import { SeverityLevel } from "src/common/enums/enums";

export class CreateIpOfInterestDto {
  @ApiProperty({ example: '8.8.8.8' })
  @IsIP()
  @IsNotEmpty()
  ipAddress: string;

  @ApiProperty({ example: 'Known scanning source' })
  @IsString()
  reason: string;

  @ApiProperty({ enum: SeverityLevel, example: SeverityLevel.HIGH })
  @IsEnum(SeverityLevel)
  severity: SeverityLevel;

  @ApiProperty({ example: 'manual', required: false })
  @IsOptional()
  @IsString()
  source?: string;
}

export class UpdateIpOfInterestDto extends PartialType(CreateIpOfInterestDto) {
  @ApiPropertyOptional({ example: 'Updated reason' })
  @IsOptional()
  @IsString()
  reason?: string;

  @ApiPropertyOptional({ enum: SeverityLevel, example: SeverityLevel.HIGH })
  @IsOptional()
  @IsEnum(SeverityLevel)
  severity?: SeverityLevel;

  @ApiPropertyOptional({ example: 'threat-feed' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  isActive?: boolean;
}

export class QueryIpOfInterestDto {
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

  @ApiPropertyOptional({ enum: SeverityLevel, example: SeverityLevel.HIGH })
  @IsOptional()
  @IsEnum(SeverityLevel)
  severity?: SeverityLevel;

  @ApiPropertyOptional({ example: 'manual' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: '192.168.1.1 OR brute force attempt',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    enum: ['createdAt', 'severity', 'ipAddress'],
    example: 'createdAt',
  })
  @IsOptional()
  @IsIn(['createdAt', 'severity', 'ipAddress'])
  sort?: 'createdAt' | 'severity' | 'ipAddress';

  @ApiPropertyOptional({
    enum: ['asc', 'desc'],
    example: 'desc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';
}
