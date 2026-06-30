import type { PrismaClient } from '@prisma/client';

export class GuildRepository {
  constructor(private readonly prisma: PrismaClient) {}

  findById(id: string) {
    return this.prisma.guild.findUnique({ where: { id }, include: { settings: true } });
  }
}