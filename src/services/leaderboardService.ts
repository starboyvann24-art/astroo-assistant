import type { PrismaClient } from '@prisma/client';

export class LeaderboardService {
  constructor(private readonly prisma: PrismaClient) {}

  async topOrders(guildId: string, limit = 10) {
    return this.prisma.order.groupBy({
      by: ['userId'],
      where: { guildId },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: limit,
    });
  }
}