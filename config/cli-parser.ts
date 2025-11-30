import { CLIArgs } from './config.interface';

export function parseCliArgs(): CLIArgs {
  return process.argv.slice(2).reduce((acc, arg) => {
    if (arg.startsWith('--')) {
      const [key, value] = arg.slice(2).split('=');
      const camelKey = key.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      acc[camelKey] = value ?? true;
    }
    return acc;
  }, {} as Record<string, any>) as CLIArgs;
}