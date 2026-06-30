import { createBaseEmbed } from './theme';

export function buildStoreStatusEmbed(stats: { products: number; tickets: number; orders: number }) {
  return createBaseEmbed()
    .setTitle('🌌 Store Status')
    .setDescription('Premium store assistant dashboard')
    .addFields(
      { name: 'Products', value: String(stats.products), inline: true },
      { name: 'Tickets', value: String(stats.tickets), inline: true },
      { name: 'Orders', value: String(stats.orders), inline: true },
    );
}