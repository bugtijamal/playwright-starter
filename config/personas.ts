export type Email = 'user1@example.com' | 'user2@example.com' | 'user3@example.com';

export interface UserInfo {
  name: string;
  login: Email;
  password?: string;
}

export const personas: UserInfo[] = [
  { name: 'user 1', login: 'user1@example.com', password: 'user1' },
  { name: 'user 2', login: 'user2@example.com', password: 'user2' },
  { name: 'user 3', login: 'user3@example.com', password: 'user3' },
];

const userLogins = personas.map((p) => p.login);

export function user(login: string | undefined, silent = false): UserInfo | undefined {
  if (!login) {
    if (!silent) {
      console.warn(
        `User login is undefined. Available logins are: ${userLogins.join(',')}.
    (You can add to the command-line: --user=${userLogins[0]})`
      );
    }
    return undefined;
  }

  const found = personas.find((p) => p.login === login);

  if (!found && !silent) {
    console.warn(`User "${login}" not found. Available: ${userLogins.join(',')}`);
  }

  return found;
}