import type { ModalHandler } from '../interfaces/component';
import { registerModal } from '../managers/handlerRegistry';
import { createSuccessEmbed } from '../embeds/theme';

const handler: ModalHandler = {
  customId: 'store',
  async execute(interaction) {
    await interaction.reply({
      embeds: [createSuccessEmbed('Form submitted', 'Your custom form payload was received.')],
      ephemeral: true,
    });
  },
};

registerModal(handler);

export default handler;