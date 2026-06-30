import type { PrismaClient } from '@prisma/client';

export class ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  listActiveByGuild(guildId: string) {
    return this.prisma.product.findMany({
      where: { guildId, isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      include: { category: true, formBindings: { include: { form: { include: { fields: true } } } } },
    });
  }
}