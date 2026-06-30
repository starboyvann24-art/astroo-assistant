import { SlashCommandBuilder } from 'discord.js';
import type { CommandModule } from '../interfaces/command';
import { registerCommand } from '../managers/handlerRegistry';
import { createSuccessEmbed } from '../embeds/theme';

const command: CommandModule = {
  builder: new SlashCommandBuilder().setName('ping').setDescription('Check bot latency'),
  async execute(interaction) {
    await interaction.reply({
      embeds: [createSuccessEmbed('Pong!', `Latency: ${interaction.client.ws.ping}ms`)],
      ephemeral: true,
    });
  },
};

registerCommand(command);

export default command;