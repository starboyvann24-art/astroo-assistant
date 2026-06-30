# Project Structure

## Top-level

- `src/` — TypeScript application source.
- `prisma/schema.prisma` — Database schema and model definitions.
- `config/` — Static JSON config files.
- `assets/` — Shared images and banners.
- `scripts/` — Utility scripts for deployment and smoke testing.
- `data/` — Local development database files.

## Source layout

- `src/index.ts` — Application entry point.
- `src/config/` — Environment and application constants.
- `src/database/` — Prisma client bootstrap.
- `src/managers/` — Module loading, event binding, registry, cache, and bootstrapping.
- `src/events/` — Discord event handlers.
- `src/commands/` — Slash command modules.
- `src/buttons/` — Button interaction handlers.
- `src/selectMenus/` — String select menu handlers.
- `src/modals/` — Modal submit handlers.
- `src/forms/` — Dynamic form helpers.
- `src/services/` — Domain services.
- `src/repositories/` — Data access layer.
- `src/controllers/` — Application controllers.
- `src/embeds/` — Embed factories and theme helpers.
- `src/utils/` — General utility helpers.

## Runtime flow

1. `src/index.ts` starts the application.
2. `src/managers/botFactory.ts` creates the Discord client, injects dependencies, and loads modules.
3. `src/managers/moduleLoader.ts` recursively imports command/component/event files.
4. `src/managers/eventBinder.ts` binds Discord events.
5. Handlers register themselves into in-memory registries during module import.
