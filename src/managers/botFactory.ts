import { Client, GatewayIntentBits, Partials } from 'discord.js';
import { prisma } from '../database';
import { logger } from '../utils/logger';
import { bindEvents } from './eventBinder';
import { loadModulesRecursively } from './moduleLoader';
import path from 'node:path';
import { setContainer } from './container';

export async function createBot(): Promise<Client> {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.GuildMessageReactions,
      GatewayIntentBits.DirectMessages,
    ],
    partials: [Partials.Channel, Partials.Message, Partials.Reaction, Partials.User],
  });

  client.prisma = prisma;
  client.logger = logger;

  setContainer({ client, prisma, logger });

  loadModulesRecursively(path.join(__dirname, '..', 'commands'));
  loadModulesRecursively(path.join(__dirname, '..', 'buttons'));
  loadModulesRecursively(path.join(__dirname, '..', 'selectMenus'));
  loadModulesRecursively(path.join(__dirname, '..', 'modals'));
  bindEvents(client);

  return client;
}