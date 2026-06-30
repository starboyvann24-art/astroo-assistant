import { Events } from 'discord.js';

export const name = Events.GuildMemberRemove;

export async function execute(member: import('discord.js').GuildMember): Promise<void> {
  void member;
}