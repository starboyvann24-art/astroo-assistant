import type { Client } from 'discord.js';
import type { PrismaClient } from '@prisma/client';
import type { Logger } from 'pino';

export interface AppContext {
  client: Client;
  prisma: PrismaClient;
  logger: Logger;
}