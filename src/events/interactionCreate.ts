import { Events, InteractionType } from 'discord.js';
import { commandRegistry, buttonRegistry, modalRegistry, selectMenuRegistry } from '../managers/handlerRegistry';

export const name = Events.InteractionCreate;

export async function execute(interaction: import('discord.js').Interaction): Promise<void> {
  if (interaction.type === InteractionType.ApplicationCommand && interaction.isChatInputCommand()) {
    const command = commandRegistry.get(interaction.commandName);
    if (!command) return;
    await command.execute(interaction);
    return;
  }

  if (interaction.isButton()) {
    const [root] = interaction.customId.split(':');
    const handler = buttonRegistry.get(root);
    if (handler) await handler.execute(interaction);
    return;
  }

  if (interaction.isStringSelectMenu()) {
    const [root] = interaction.customId.split(':');
    const handler = selectMenuRegistry.get(root);
    if (handler) await handler.execute(interaction);
    return;
  }

  if (interaction.isModalSubmit()) {
    const [root] = interaction.customId.split(':');
    const handler = modalRegistry.get(root);
    if (handler) await handler.execute(interaction);
  }
}