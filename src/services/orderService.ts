import type { PrismaClient } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { createBusinessId } from '../utils/ids';
import { formatMoney } from '../utils/money';

export class OrderService {
  constructor(private readonly prisma: PrismaClient) {}

  async createInvoice(input: {
    guildId: string;
    ticketId?: string;
    amount: number;
    methodName?: string;
  }) {
    const invoiceNumber = createBusinessId('INV');
    return this.prisma.invoice.create({
      data: {
        guildId: input.guildId,
        ticketId: input.ticketId,
        invoiceNumber,
        amount: new Decimal(input.amount),
        methodName: input.methodName ?? 'QRIS',
      },
    });
  }

  previewAmount(amount: number, currency = 'IDR'): string {
    return formatMoney(amount, currency);
  }
}