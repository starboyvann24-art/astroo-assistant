import pino from 'pino';
import { env } from '../config/env';
import { APP_NAME } from '../config/constants';

export const logger = pino({
  level: env.LOG_LEVEL,
  name: APP_NAME,
  base: {
    app: APP_NAME,
    env: env.NODE_ENV,
  },
  redact: {
    paths: ['req.headers.authorization', 'BOT_TOKEN', 'DATABASE_URL'],
    censor: '[REDACTED]',
  },
  transport:
    env.NODE_ENV === 'production'
      ? undefined
      : {
          target: 'pino-pretty',
          options: {
            colorize: true,
            singleLine: false,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        },
});