import { Config } from './config.interface';
import { env } from './environments';
import { user } from './personas';

// Use silent=true to avoid duplicate warnings
export const defaultConfig: Config = {
  env: env(process.env.ENV, true),
  user: user('user1@example.com', true),
  showConfig: true,
  timeout: {
    // Custom timeouts
    longTimeout: 30000,
    shortTimeout: 5000,
    waitingRemoteServerResponse: 180000,
    waitingCustomEvent: 4000,
    
    // Playwright timeouts
    actionTimeout: 15000,
    navigationTimeout: 30000,
    testTimeout: 60000,
    expectTimeout: 10000,
  },
};
