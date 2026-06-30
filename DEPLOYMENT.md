# Deployment Guide

## Requirements

- Node.js 20 or newer.
- A PostgreSQL-compatible database for Prisma.
- A Discord bot token and application/client ID.

## Environment variables

Create a `.env` file with the following values:

```env
BOT_TOKEN=
CLIENT_ID=
GUILD_ID=
DATABASE_URL=
NODE_ENV=production
LOG_LEVEL=info
TZ=UTC
```

## Install and build

```bash
npm install
npm run db:generate
npm run build
```

## Database deployment

Use Prisma migrations in production:

```bash
npm run db:deploy
```

If you are developing locally and need a migration:

```bash
npm run db:migrate
```

## Register commands

Deploy slash commands after the bot is configured:

```bash
npm run deploy
```

If `GUILD_ID` is set, commands are deployed to that guild.
If it is empty, commands are deployed globally.

## Start the bot

```bash
npm start
```

## Operational notes

- The bot uses structured logging via Pino.
- Prisma logging is enabled for warnings and errors.
- Event handlers are loaded dynamically from `src/events/`.
- Command, button, select menu, and modal handlers self-register when imported.

## Verification

Before release, confirm:

- `npm run build` succeeds.
- `npm run deploy` completes successfully.
- The database schema has been migrated.
- Required env vars are present in production.
