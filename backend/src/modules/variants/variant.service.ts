import { Injectable } from '@nestjs/common';
import { VariantsRepository } from './variant.repository';
import { Variant } from './entity/variant.entity';
import { CreateVariantDto } from './dtos/CreateVariant.dto';
import { UpdateVariantDto } from './dtos/UpdateVariant.dto';

@Injectable()
export class VariantsService {
  constructor(private readonly variantsRepository: VariantsRepository) {}

  async findAll(): Promise<Variant[]> {
    return this.variantsRepository.findAll();
  }

  async findByProduct(productId: string): Promise<Variant[]> {
    return this.variantsRepository.findByProduct(productId);
  }

  async findOne(id: string): Promise<Variant> {
    return this.variantsRepository.findOne(id);
  }

  async search(query: string): Promise<Variant[]> {
    return this.variantsRepository.search(query);
  }

  async filterByCreatedBy(createdBy: string): Promise<Variant[]> {
    return this.variantsRepository.filterByCreatedBy(createdBy);
  }

  async create(createVariantDto: CreateVariantDto): Promise<Variant> {
    return this.variantsRepository.create(createVariantDto);
  }

  async update(
    id: string,
    updateVariantDto: UpdateVariantDto,
  ): Promise<Variant> {
    return this.variantsRepository.update(id, updateVariantDto);
  }

  async remove(id: string): Promise<void> {
    return this.variantsRepository.delete(id);
  }
}
