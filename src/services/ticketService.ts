import type { PrismaClient } from '@prisma/client';
import { createBusinessId } from '../utils/ids';

export class TicketService {
  constructor(private readonly prisma: PrismaClient) {}

  async createTicket(input: { guildId: string; userId: string; channelId: string; subject: string }) {
    return this.prisma.ticket.create({
      data: {
        guildId: input.guildId,
        userId: input.userId,
        channelId: input.channelId,
        subject: input.subject,
      },
    });
  }

  createReference(): string {
    return createBusinessId('TKT');
  }
}