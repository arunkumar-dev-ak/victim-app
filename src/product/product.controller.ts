import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiBody, ApiParam, ApiTags } from '@nestjs/swagger';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { GetProductQueryDto } from './dto/get-product.dto';

@ApiTags('Product')
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @ApiOperation({ summary: 'Get all products' })
  @Get()
  async getProducts(@Query() query: GetProductQueryDto) {
    const offsetNum = Number(query.offset) || 0;
    const limitNum = Number(query.limit) || 10;

    return await this.productService.getProducts({
      query,
      offset: offsetNum,
      limit: limitNum,
    });
  }

  @ApiOperation({ summary: 'Create a product' })
  @ApiBody({ type: CreateProductDto })
  @Post('/create')
  async createProduct(@Body() body: CreateProductDto) {
    return await this.productService.createProduct({ body });
  }

  @ApiOperation({ summary: 'Delete a product' })
  @ApiParam({ name: 'id', type: Number })
  @Delete('/delete/:id')
  async deleteProduct(@Param('id') id: string) {
    return await this.productService.deleteProduct({ id: Number(id) });
  }
}
