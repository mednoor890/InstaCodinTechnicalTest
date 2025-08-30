import { Variant } from 'src/modules/variants/entity/variant.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  index: number;

  @Column({ default: 'test' })
  createdBy: string; //  here if we add a logic to know which user have created the product

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Variant, (variant) => variant.product, {
    cascade: true, // this line sets up cascading with the line below it
    onDelete: 'CASCADE',
  })
  variants: Variant[];
}
