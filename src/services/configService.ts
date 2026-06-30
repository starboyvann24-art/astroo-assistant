import type { PrismaClient } from '@prisma/client';

export class ConfigService {
  constructor(private readonly prisma: PrismaClient) {}

  async ensureGuild(guildId: string, guildName: string): Promise<void> {
    await this.prisma.guild.upsert({
      where: { id: guildId },
      update: { name: guildName },
      create: { id: guildId, name: guildName },
    });
  }
}