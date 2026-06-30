import { createBot } from './managers/botFactory';
import { env } from './config/env';
import { logger } from './utils/logger';

async function main(): Promise<void> {
  const bot = await createBot();
  await bot.login(env.BOT_TOKEN);
}

void main().catch((error: unknown) => {
  logger.fatal({ err: error }, 'Application failed to start');
  process.exit(1);
});