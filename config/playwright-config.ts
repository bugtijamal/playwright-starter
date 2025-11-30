import { Config } from './config.interface';
import { defaultConfig } from './default-config';
import { parsedConfig } from './parsed-config';

const config: Config = {
  ...defaultConfig,
  ...(parsedConfig.env && { env: parsedConfig.env }),
  ...(parsedConfig.user && { user: parsedConfig.user }),
  ...(parsedConfig.showConfig !== undefined && { showConfig: parsedConfig.showConfig }),
  timeout: {
    ...defaultConfig.timeout,
    ...parsedConfig.timeout,
  },
};

// Display config only once
if (config.showConfig && !process.env.CONFIG_ALREADY_DISPLAYED) {
  process.env.CONFIG_ALREADY_DISPLAYED = 'true';
  console.log('Tests will run with the following global configuration:');
  console.log(JSON.stringify(config, null, 2));
}

export default config;

export const getCurrentConfig = (): Config => structuredClone(config);