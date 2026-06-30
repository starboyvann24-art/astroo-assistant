# Changelog

## Unreleased

### Fixed
- Hardened environment parsing for log levels.
- Improved structured logging with app metadata and secret redaction.
- Added Prisma client singleton reuse for development hot reloads.
- Added safe async event execution with rejected-promise logging.
- Removed a duplicate `ClientReady` startup module to prevent double execution.
- Improved cache utilities with bounded size management helpers.
- Stabilized recursive module loading and event binding.

### Verified
- `npm run build` passes successfully.
