import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductInput } from './dto/create-product.input';
import { Product, Prisma } from '@prisma/client';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(createProductInput: CreateProductInput): Promise<Product> {
    const { initialStock, ...productData } = createProductInput;
    
    const product = await this.prisma.product.create({
      data: {
        ...productData,
        inventory: {
          create: {
            stock: initialStock,
          },
        },
      },
      include: {
        inventory: true,
      },
    });

    await this.cacheManager.del('products_all');
    return product;
  }

  async findAll(
    category?: string, 
    search?: string, 
    page: number = 1, 
    limit: number = 10
  ): Promise<any> {
    const skip = (page - 1) * limit;
    const cacheKey = `products_${category || 'all'}_${search || 'none'}_${page}_${limit}`;
    const cachedData = await this.cacheManager.get<any>(cacheKey);
    
    if (cachedData) {
      return cachedData;
    }

    const where = {
      category: category ? category : undefined,
      OR: search ? [
        { name: { contains: search, mode: 'insensitive' as Prisma.QueryMode } },
        { description: { contains: search, mode: 'insensitive' as Prisma.QueryMode } },
      ] : undefined,
    };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: {
          inventory: true,
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    const result = {
      data: products,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };

    await this.cacheManager.set(cacheKey, result, 60000);
    return result;
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        inventory: true,
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(id: string, data: any): Promise<Product> {
    return this.prisma.product.update({
      where: { id },
      data,
      include: {
        inventory: true,
      },
    });
  }

  async remove(id: string): Promise<Product> {
    // Need to delete inventory first or use cascading delete
    await this.prisma.inventory.deleteMany({
      where: { productId: id },
    });
    
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async updateStock(productId: string, stock: number): Promise<any> {
    return this.prisma.inventory.update({
      where: { productId },
      data: { stock },
    });
  }
}
