import type { Client } from 'discord.js';
import { Events } from 'discord.js';
import { loadModulesRecursively } from './moduleLoader';
import path from 'node:path';
import { logger } from '../utils/logger';

type EventModule = {
  name: keyof typeof Events | string;
  once?: boolean;
  execute: (...args: unknown[]) => Promise<void> | void;
};

export function bindEvents(client: Client): void {
  const eventsPath = path.join(__dirname, '..', 'events');
  const loadedFiles = loadModulesRecursively(eventsPath);

  for (const file of loadedFiles) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
    const module = require(file) as Partial<EventModule>;
    if (!module.name || typeof module.execute !== 'function') {
      logger.warn({ file }, 'Skipping invalid event module');
      continue;
    }

    const execute = module.execute;
    const register = module.once ? client.once.bind(client) : client.on.bind(client);
    register(module.name, (...args: unknown[]) => {
      void Promise.resolve(execute(...args)).catch((error: unknown) => {
        logger.error({ file, err: error }, 'Event handler failed');
      });
    });
  }
}