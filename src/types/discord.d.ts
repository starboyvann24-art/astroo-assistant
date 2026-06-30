import type { PrismaClient } from '@prisma/client';
import type { Logger } from 'pino';

declare module 'discord.js' {
  interface Client {
    prisma?: PrismaClient;
    logger?: Logger;
  }
}