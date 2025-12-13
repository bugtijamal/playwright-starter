export type TargetEnvironment = 'local' | 'qaPractice' | 'uat1' | 'uat2' | 'prod';

export interface EnvInfo {
  name: TargetEnvironment;
  url: string;
}

export const environments: EnvInfo[] = [
  { name: 'local', url: 'https://playwright.dev/' },
  { name: 'qaPractice', url: 'https://www.qa-practice.com//'},
  { name: 'uat1', url: 'http://uat1.my-company.com' },
  { name: 'uat2', url: 'http://uat2.my-company.com' },
  { name: 'prod', url: 'http://prod.my-company.com' },
];

const envNames = environments.map((e) => e.name);
export function env(name: string | undefined): EnvInfo | undefined {
  if (name === undefined) {
      console.warn(
        `Environment name is undefined. Available environments are: ${envNames.join(',')}.
      (You can add to the command-line: --env=${envNames[0]})`
      );
    return undefined;
  }

  const found = environments.find((e) => e.name === name);
  
  if (!found) {
    console.warn(`Environment "${name}" not found. Available: ${envNames.join(',')}`);
  }

  return found;
}