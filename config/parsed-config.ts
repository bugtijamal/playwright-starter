import { ParsedConfig } from './config.interface';
import { env } from './environments';
import { user } from './personas';
import { parseCliArgs } from './cli-parser';

const args = parseCliArgs();

// Only show warnings once (in main process)
const silent = !!process.env.CONFIG_ALREADY_DISPLAYED;

export const parsedConfig: ParsedConfig = {
  env: env(args.env, silent),
  user: user(args.user, silent),
  showConfig: args.showConfig,
  timeout: {
    ...(args.longTimeout && { longTimeout: Number(args.longTimeout) }),
    ...(args.shortTimeout && { shortTimeout: Number(args.shortTimeout) }),
    ...(args.waitingRemoteServerResponse && { 
      waitingRemoteServerResponse: Number(args.waitingRemoteServerResponse) 
    }),
    ...(args.waitingCustomEvent && { 
      waitingCustomEvent: Number(args.waitingCustomEvent) 
    }),
      // Playwright timeouts
    ...(args.actionTimeout && { actionTimeout: Number(args.actionTimeout) }),
    ...(args.navigationTimeout && { navigationTimeout: Number(args.navigationTimeout) }),
    ...(args.testTimeout && { testTimeout: Number(args.testTimeout) }),
    ...(args.expectTimeout && { expectTimeout: Number(args.expectTimeout) }),
  },
};