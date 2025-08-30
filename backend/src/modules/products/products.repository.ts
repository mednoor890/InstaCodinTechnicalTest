import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Product } from './entity/product.entity';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productRepository.find({
      order: { index: 'ASC' },
      relations: ['variants'],
    });
  }

  async findOne(id: string): Promise<Product> {
    return this.productRepository.findOne({
      where: { id },
      relations: ['variants'],
    });
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Get next index
      const maxIndex = await queryRunner.manager
        .createQueryBuilder(Product, 'product')
        .select('MAX(product.index)', 'maxIndex')
        .getRawOne();

      const nextIndex = (maxIndex?.maxIndex || 0) + 1;

      const product = queryRunner.manager.create(Product, {
        ...productData,
        index: nextIndex,
      });

      const savedProduct = await queryRunner.manager.save(product);
      await queryRunner.commitTransaction();

      return savedProduct;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(id: string, updateData: Partial<Product>): Promise<Product> {
    await this.productRepository.update(id, updateData);
    return this.findOne(id);
  }

  async delete(id: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Get the product to delete
      const productToDelete = await queryRunner.manager.findOne(Product, {
        where: { id },
      });
      if (!productToDelete) return;

      const deletedIndex = productToDelete.index;

      // Delete the product (variants cascade automatically)
      await queryRunner.manager.delete(Product, id);

      // Reindex remaining products
      await queryRunner.manager
        .createQueryBuilder()
        .update(Product)
        .set({ index: () => 'index - 1' })
        .where('index > :deletedIndex', { deletedIndex })
        .execute();

      // Recompute SKU codes for all variants
      await this.recomputeAllSkuCodes(queryRunner);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  private async recomputeAllSkuCodes(queryRunner: any): Promise<void> {
    const variants = await queryRunner.manager
      .createQueryBuilder('variants', 'variant')
      .leftJoinAndSelect('variant.product', 'product')
      .getMany();

    for (const variant of variants) {
      const newSkuCode = `${variant.product.index}_${variant.index}`;
      await queryRunner.manager.update('variants', variant.id, {
        skuCode: newSkuCode,
      });
    }
  }
}
