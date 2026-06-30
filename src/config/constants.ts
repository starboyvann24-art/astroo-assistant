export const APP_NAME = 'ASTROO ASSISTANT';
export const APP_PREFIX = 'astroo';
export const COLORS = {
  primary: 0x8b5cf6,
  secondary: 0x6366f1,
  success: 0x22c55e,
  warning: 0xf59e0b,
  danger: 0xef4444,
  dark: 0x0f172a,
} as const;

export const LIMITS = {
  ticketAutoCloseMinutes: 30,
  ticketAutoDeleteMinutes: 10,
  cacheTtlMs: 30_000,
} as const;