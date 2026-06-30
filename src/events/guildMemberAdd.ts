import { Events } from 'discord.js';

export const name = Events.GuildMemberAdd;

export async function execute(member: import('discord.js').GuildMember): Promise<void> {
  void member;
}