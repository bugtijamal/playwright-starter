import { Config } from './config.interface';
import { env, TargetEnvironment } from './environments';
import { user } from './personas';
const environment:TargetEnvironment = process.env.ENV! as TargetEnvironment
export const defaultConfig: Config = {
  env: env(environment),
  user: user('user1@example.com'),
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
