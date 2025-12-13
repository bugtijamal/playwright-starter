import { CLIArgs } from './config.interface';

export function parseCliArgs(): CLIArgs {
  return {
    // Add ?.trim() to string variables
    env: process.env.ENV?.trim()!, 
    user: process.env.USER_LOGIN?.trim(),
    
    // Booleans
    showConfig: process.env.SHOW_CONFIG?.trim() === 'true',

    // Numbers (trim before casting later)
    longTimeout: process.env.LONG_TIMEOUT?.trim(),
    shortTimeout: process.env.SHORT_TIMEOUT?.trim(),
    waitingRemoteServerResponse: process.env.WAITING_REMOTE_SERVER_RESPONSE?.trim(),
    waitingCustomEvent: process.env.WAITING_CUSTOM_EVENT?.trim(),
    
    // Playwright timeouts
    actionTimeout: process.env.ACTION_TIMEOUT?.trim(),
    navigationTimeout: process.env.NAVIGATION_TIMEOUT?.trim(),
    testTimeout: process.env.TEST_TIMEOUT?.trim(),
    expectTimeout: process.env.EXPECT_TIMEOUT?.trim(),
  };
}