import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { IpOfInterestService } from './ip-of-interest.service';
import { CreateIpOfInterestDto, QueryIpOfInterestDto, UpdateIpOfInterestDto } from './ip-of-interest.dto';

@ApiTags('IP of Interest')
@Controller('ip-of-interest')
export class IpOfInterestController {
  constructor(
    private readonly ipOfInterestService: IpOfInterestService,
  ) { }

  @Post()
  @ApiOperation({ summary: 'Create IP of interest' })
  @ApiCreatedResponse({
    description: 'IP successfully created',
  })
  async create(@Body() dto: CreateIpOfInterestDto) {
    return this.ipOfInterestService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all IPs of interest (with filtering)' })
  @ApiOkResponse({
    description: 'List of IPs',
  })
  async findAll(@Query() query: QueryIpOfInterestDto) {
    return this.ipOfInterestService.findAll(query);
  }

  @Get(':ip')
  @ApiOperation({ summary: 'Get IP of interest by IP address' })
  @ApiParam({
    name: 'ip',
    example: '192.168.1.1',
  })
  async findOne(@Param('ip') ip: string) {
    return this.ipOfInterestService.findOne(ip);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update IP of interest' })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateIpOfInterestDto,
  ) {
    return this.ipOfInterestService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete IP of interest (soft delete)' })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.ipOfInterestService.remove(id);
  }
}
