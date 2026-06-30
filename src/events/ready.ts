import { Events } from 'discord.js';
import { env } from '../config/env';
import { logger } from '../utils/logger';
import { commandRegistry } from '../managers/handlerRegistry';

export const name = Events.ClientReady;
export const once = true;

export async function execute(client: import('discord.js').Client<true>): Promise<void> {
  client.logger = logger;
  client.logger.info({ bot: client.user.tag }, 'ASTROO ASSISTANT ready');
  client.logger.info(
    {
      commands: commandRegistry.size,
      guildId: env.GUILD_ID || 'global',
    },
    'Command registry initialized',
  );
}