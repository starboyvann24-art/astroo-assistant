import { ButtonStyle } from 'discord.js';
import type { ButtonHandler } from '../interfaces/component';
import { registerButton } from '../managers/handlerRegistry';
import { createInfoEmbed } from '../embeds/theme';

const handler: ButtonHandler = {
  customId: 'store',
  async execute(interaction) {
    const action = interaction.customId.split(':')[1];
    if (action === 'open') {
      await interaction.reply({
        embeds: [createInfoEmbed('Store opened', 'Product catalog will be rendered here.')],
        ephemeral: true,
      });
      return;
    }

    if (action === 'ticket') {
      await interaction.reply({
        embeds: [createInfoEmbed('Support ticket', 'Ticket creation flow will be attached here.')],
        ephemeral: true,
      });
    }
  },
};

registerButton(handler);

export default handler;