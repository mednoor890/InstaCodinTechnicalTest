import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Variant } from './entity/variant.entity';
import { Product } from '../products/entity/product.entity';

@Injectable()
export class VariantsRepository {
  constructor(
    @InjectRepository(Variant)
    private readonly variantRepository: Repository<Variant>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<Variant[]> {
    return this.variantRepository.find({
      relations: ['product'],
      // order: { 'product.index': 'ASC', index: 'ASC' },
    });
  }

  async findByProduct(productId: string): Promise<Variant[]> {
    return this.variantRepository.find({
      where: { productId },
      relations: ['product'],
      order: { index: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Variant> {
    return this.variantRepository.findOne({
      where: { id },
      relations: ['product'],
    });
  }

  async search(query: string): Promise<Variant[]> {
    return this.variantRepository
      .createQueryBuilder('variant')
      .leftJoinAndSelect('variant.product', 'product')
      .where('variant.name ILIKE :query OR variant.skuCode ILIKE :query', {
        query: `%${query}%`,
      })
      .orderBy('product.index', 'ASC')
      .addOrderBy('variant.index', 'ASC')
      .getMany();
  }

  async filterByCreatedBy(createdBy: string): Promise<Variant[]> {
    return this.variantRepository.find({
      where: { createdBy },
      relations: ['product'],
      //order: { 'product: 'ASC', index: 'ASC' },
    });
  }

  async create(variantData: Partial<Variant>): Promise<Variant> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Get next index for this product
      const maxIndex = await queryRunner.manager
        .createQueryBuilder(Variant, 'variant')
        .select('MAX(variant.index)', 'maxIndex')
        .where('variant.productId = :productId', {
          productId: variantData.productId,
        })
        .getRawOne();

      const nextIndex = (maxIndex?.maxIndex || 0) + 1;

      // Get product index for SKU code
      const product = await queryRunner.manager.findOne(Product, {
        where: { id: variantData.productId },
      });

      const skuCode = `${product.index}_${nextIndex}`;

      const variant = queryRunner.manager.create(Variant, {
        ...variantData,
        index: nextIndex,
        skuCode,
      });

      const savedVariant = await queryRunner.manager.save(variant);
      await queryRunner.commitTransaction();

      return this.findOne(savedVariant.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(id: string, updateData: Partial<Variant>): Promise<Variant> {
    await this.variantRepository.update(id, updateData);
    return this.findOne(id);
  }

  async delete(id: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const variantToDelete = await queryRunner.manager.findOne(Variant, {
        where: { id },
        relations: ['product'],
      });

      if (!variantToDelete) return;

      const productId = variantToDelete.productId;
      const deletedIndex = variantToDelete.index;

      // Delete the variant
      await queryRunner.manager.delete(Variant, id);

      // Reindex remaining variants in this product
      await queryRunner.manager
        .createQueryBuilder()
        .update(Variant)
        .set({ index: () => 'index - 1' })
        .where('productId = :productId AND index > :deletedIndex', {
          productId,
          deletedIndex,
        })
        .execute();

      // Recompute SKU codes for this product's variants
      await this.recomputeSkuCodesForProduct(queryRunner, productId);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  private async recomputeSkuCodesForProduct(
    queryRunner: any,
    productId: string,
  ): Promise<void> {
    const product = await queryRunner.manager.findOne(Product, {
      where: { id: productId },
    });
    const variants = await queryRunner.manager.find(Variant, {
      where: { productId },
      order: { index: 'ASC' },
    });

    for (const variant of variants) {
      const newSkuCode = `${product.index}_${variant.index}`;
      await queryRunner.manager.update(Variant, variant.id, {
        skuCode: newSkuCode,
      });
    }
  }
}
