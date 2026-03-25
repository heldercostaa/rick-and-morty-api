import pino from 'pino';
import type { PrettyOptions } from 'pino-pretty';

const pinoPrettyOptions: PrettyOptions = {
  colorize: true,
  ignore: 'pid,hostname',
};

export const logger = pino({
  level: 'trace',
  transport: {
    target: 'pino-pretty',
    options: pinoPrettyOptions,
  },
});
