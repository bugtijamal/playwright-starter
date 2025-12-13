import { ParsedConfig } from './config.interface';
import { env } from './environments';
import { user } from './personas';
import { parseCliArgs } from './cli-parser';

const args = parseCliArgs();

export const parsedConfig: ParsedConfig = {
  env: env(args.env),
  user: user(args.user),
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