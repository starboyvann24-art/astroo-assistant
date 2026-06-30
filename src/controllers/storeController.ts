import type { PrismaClient } from '@prisma/client';
import { ProductRepository } from '../repositories/productRepository';

export class StoreController {
  private readonly products: ProductRepository;

  constructor(prisma: PrismaClient) {
    this.products = new ProductRepository(prisma);
  }

  async getStoreSummary(guildId: string) {
    const products = await this.products.listActiveByGuild(guildId);
    return { products };
  }
}