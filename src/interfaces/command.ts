import type { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js';

export interface CommandDefinition {
  builder: SlashCommandBuilder;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
}

export type CommandModule = CommandDefinition;