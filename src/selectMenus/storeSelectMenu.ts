import type { SelectMenuHandler } from '../interfaces/component';
import { registerSelectMenu } from '../managers/handlerRegistry';
import { createInfoEmbed } from '../embeds/theme';

const handler: SelectMenuHandler = {
  customId: 'store',
  async execute(interaction) {
    await interaction.reply({
      embeds: [createInfoEmbed('Selection received', `You selected: ${interaction.values.join(', ')}`)],
      ephemeral: true,
    });
  },
};

registerSelectMenu(handler);

export default handler;