import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { GetProductQueryDto } from './dto/get-product.dto';

@Injectable()
export class ProductService {
  constructor(private readonly prismaService: PrismaService) {}

  async getProducts({
    query,
    offset,
    limit,
  }: {
    query: GetProductQueryDto;
    offset: number;
    limit: number;
  }) {
    const where = query.name
      ? { name: { contains: query.name, mode: 'insensitive' as const } }
      : {};

    const [products, totalCount] = await Promise.all([
      this.prismaService.product.findMany({
        where,
        skip: offset,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prismaService.product.count({ where }),
    ]);

    return { products, totalCount };
  }

  async createProduct({ body }: { body: CreateProductDto }) {
        // FRAGILE LOGIC: We don't check if name already exists, allowing duplicates
        const product = await this.prismaService.product.create({
          data: {
            name: body.name,
            description: body.description,
            price: body.price,
            stock: body.stock,
          },
        });

        return { product };
      }

  async deleteProduct({ id }: { id: number }) {
    // FRAGILE LOGIC: Try to find first, but if Prisma fails on delete,
    // it will throw a 500 which our future Filter will catch.
    const product = await this.prismaService.product.delete({
      where: { id },
    });

    return { product };
  }
}
