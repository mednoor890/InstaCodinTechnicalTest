import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { VariantsService } from './variant.service';
import { CreateVariantDto } from './dtos/CreateVariant.dto';
import { UpdateVariantDto } from './dtos/UpdateVariant.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
@UseGuards(JwtAuthGuard)
@Controller('variants')
export class VariantsController {
  constructor(private readonly variantsService: VariantsService) {}

  @Post()
  create(@Body() createVariantDto: CreateVariantDto) {
    return this.variantsService.create(createVariantDto);
  }

  @Get()
  findAll(
    @Query('productId') productId?: string,
    @Query('search') search?: string,
    @Query('createdBy') createdBy?: string,
  ) {
    if (search) {
      return this.variantsService.search(search);
    }
    if (createdBy) {
      return this.variantsService.filterByCreatedBy(createdBy);
    }
    if (productId) {
      return this.variantsService.findByProduct(productId);
    }
    return this.variantsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.variantsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVariantDto: UpdateVariantDto) {
    return this.variantsService.update(id, updateVariantDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.variantsService.remove(id);
  }
}
