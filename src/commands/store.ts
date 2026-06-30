import { ActionRowBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder } from 'discord.js';
import type { CommandModule } from '../interfaces/command';
import { registerCommand } from '../managers/handlerRegistry';
import { createBaseEmbed } from '../embeds/theme';

const command: CommandModule = {
  builder: new SlashCommandBuilder().setName('store').setDescription('Send the store panel'),
  async execute(interaction) {
    const embed = createBaseEmbed()
      .setTitle('🌌 ASTROO ASSISTANT Store')
      .setDescription('Select a product to open your ticket and invoice flow.');

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder().setCustomId('store:open').setLabel('Open Store').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('store:ticket').setLabel('Support Ticket').setStyle(ButtonStyle.Secondary),
    );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};

registerCommand(command);

export default command;