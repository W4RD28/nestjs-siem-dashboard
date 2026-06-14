import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { IpOfInterestRepository } from './ip-of-interest.repository';
import { CreateIpOfInterestDto, QueryIpOfInterestDto, UpdateIpOfInterestDto } from './ip-of-interest.dto';
import { OK } from 'src/common/responses/ok';

@Injectable()
export class IpOfInterestService {
  constructor(
    private readonly ipOfInterestRepository: IpOfInterestRepository,
  ) { }

  async create(dto: CreateIpOfInterestDto) {
    const existing = await this.ipOfInterestRepository.findByIp(dto.ipAddress);

    if (existing) {
      throw new ConflictException('IP already exists in active records');
    }

    const result = await this.ipOfInterestRepository.create(dto)
    return OK(
      'IP entry created successfully',
      result
    );
  }

  async findAll(query: QueryIpOfInterestDto) {
    const result = await this.ipOfInterestRepository.findAll(query);
    return OK(
      'IP entries fetched successfully',
      result.items,
      {
        total_data: result.total,
        page: result.page,
        limit: result.limit
      }
    )
  }

  async findOne(ip: string) {
    const record = await this.ipOfInterestRepository.findByIp(ip);

    if (!record) {
      throw new NotFoundException('IP not found');
    }

    return OK(
      'IP entry fetched successfully',
      record
    );
  }

  async update(id: number, dto: UpdateIpOfInterestDto) {
    const updated = await this.ipOfInterestRepository.update(id, dto);

    if (!updated || updated === null) {
      throw new NotFoundException('IP record not found');
    }

    return OK(
      'IP entry updated successfully',
      updated
    );
  }

  async remove(id: number) {
    const deleted = await this.ipOfInterestRepository.softDelete(id);

    if (!deleted || deleted === null) {
      throw new NotFoundException('IP record not found');
    }

    return OK(
      'IP entry deleted successfully',
      deleted
    );
  }
}
