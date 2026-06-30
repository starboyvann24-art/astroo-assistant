import type { Client } from 'discord.js';
import { REST, Routes } from 'discord.js';
import { env } from '../config/env';
import { commandRegistry } from '../managers/handlerRegistry';

export async function deployCommands(): Promise<void> {
  if (!env.CLIENT_ID) throw new Error('CLIENT_ID is required for command deployment');

  const rest = new REST({ version: '10' }).setToken(env.BOT_TOKEN);
  const body = [...commandRegistry.values()].map((command) => command.builder.toJSON());
  const route = env.GUILD_ID
    ? Routes.applicationGuildCommands(env.CLIENT_ID, env.GUILD_ID)
    : Routes.applicationCommands(env.CLIENT_ID);

  await rest.put(route, { body });
}

export function registerCommandsFromClient(client: Client): void {
  void client;
}