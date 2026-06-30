import type { Client } from 'discord.js';
import type { PrismaClient } from '@prisma/client';
import type { Logger } from 'pino';

export interface Container {
  client: Client;
  prisma: PrismaClient;
  logger: Logger;
}

let container: Container | null = null;

export function setContainer(value: Container): void {
  container = value;
}

export function getContainer(): Container {
  if (!container) throw new Error('Container not initialized');
  return container;
}