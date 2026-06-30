import type { PrismaClient } from '@prisma/client';

export class InviteTrackerService {
  constructor(private readonly prisma: PrismaClient) {}

  async upsertInviteStat(input: { guildId: string; userId: string; inviteCode: string; uses: number }) {
    return this.prisma.inviteStat.upsert({
      where: {
        guildId_userId_inviteCode: {
          guildId: input.guildId,
          userId: input.userId,
          inviteCode: input.inviteCode,
        },
      },
      update: { uses: input.uses },
      create: input,
    });
  }
}