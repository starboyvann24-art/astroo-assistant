import { PrismaClient } from '@prisma/client';
import { env } from '../config/env';
import { logger } from '../utils/logger';

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      env.NODE_ENV === 'production'
        ? ['error', 'warn']
        : ['query', 'info', 'warn', 'error'],
  });

if (env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

type PrismaLogEvent = {
  target?: string;
  message: string;
};

prisma.$on('error', (event: PrismaLogEvent) => {
  logger.error({ target: event.target, message: event.message }, 'Prisma client error');
});

prisma.$on('warn', (event: PrismaLogEvent) => {
  logger.warn({ target: event.target, message: event.message }, 'Prisma client warning');
});