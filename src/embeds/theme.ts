import { EmbedBuilder } from 'discord.js';
import { COLORS, APP_NAME } from '../config/constants';

export function createBaseEmbed() {
  return new EmbedBuilder().setColor(COLORS.primary).setFooter({ text: APP_NAME });
}

export function createSuccessEmbed(title: string, description?: string) {
  const embed = createBaseEmbed().setColor(COLORS.success).setTitle(title);
  if (description) embed.setDescription(description);
  return embed;
}

export function createDangerEmbed(title: string, description?: string) {
  const embed = createBaseEmbed().setColor(COLORS.danger).setTitle(title);
  if (description) embed.setDescription(description);
  return embed;
}

export function createInfoEmbed(title: string, description?: string) {
  const embed = createBaseEmbed().setColor(COLORS.secondary).setTitle(title);
  if (description) embed.setDescription(description);
  return embed;
}