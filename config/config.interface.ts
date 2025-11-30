import { EnvInfo } from './environments';
import { UserInfo } from './personas';

export interface Timeout {
  longTimeout: number;
  shortTimeout: number;
  waitingRemoteServerResponse: number;
  waitingCustomEvent: number;
  // Playwright timeouts
  actionTimeout: number;
  navigationTimeout: number;
  testTimeout: number;
  expectTimeout: number;

}

export interface Config {
  env?: EnvInfo;
  user?: UserInfo;
  timeout: Timeout;
  showConfig?: boolean;
}

export interface ParsedConfig {
  env?: EnvInfo;
  user?: UserInfo;
  timeout?: Partial<Timeout>;
  showConfig?: boolean;
}

// CLI argument types
export interface CLIArgs {
  env: string;
  user?: string;
  longTimeout?: string;
  shortTimeout?: string;
  waitingRemoteServerResponse?: string;
  waitingCustomEvent?: string;
  actionTimeout?: string;
  navigationTimeout?: string;
  testTimeout?: string;
  expectTimeout?: string;
  showConfig?: boolean;
}