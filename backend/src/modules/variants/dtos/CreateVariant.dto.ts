import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateVariantDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  productId: string;

  @IsString()
  @IsNotEmpty()
  createdBy: string;
}
