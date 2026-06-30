import type { PrismaClient } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

type OrderStatus =
  | 'PENDING_PAYMENT'
  | 'PAID'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'EXPIRED'
  | 'REFUNDED';

export class OrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  create(data: {
    guildId: string;
    userId: string;
    ticketId?: string;
    totalAmount: string | number;
    status?: OrderStatus;
  }) {
    return this.prisma.order.create({
      data: {
        guildId: data.guildId,
        userId: data.userId,
        ticketId: data.ticketId,
        totalAmount: new Decimal(data.totalAmount),
        ...(data.status ? { status: data.status } : {}),
      },
    });
  }
}