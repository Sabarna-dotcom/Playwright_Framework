export interface PostgresConfig {
  readonly host: string;
  readonly port: number;
  readonly database: string;
  readonly user: string;
  readonly password: string;
  readonly ssl: boolean;
}

function requiredValue(value: string | undefined, variableName: string): string {
  const normalized = value?.trim();

  if (
    !normalized ||
    /^your[-_ ]/i.test(normalized) ||
    /replace_with/i.test(normalized)
  ) {
    throw new Error(
      `${variableName} is not configured. Copy .env.example to .env and provide a reachable PostgreSQL demo connection before running the database demonstration.`,
    );
  }

  return normalized;
}

export function loadPostgresConfig(
  environment: NodeJS.ProcessEnv = process.env,
): PostgresConfig {
  const rawPort = environment.DB_PORT ?? '5432';
  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DB_PORT must be a valid TCP port number.');
  }

  return {
    host: requiredValue(environment.DB_HOST, 'DB_HOST'),
    port,
    database: requiredValue(environment.DB_NAME, 'DB_NAME'),
    user: requiredValue(environment.DB_USER, 'DB_USER'),
    password: requiredValue(environment.DB_PASSWORD, 'DB_PASSWORD'),
    ssl: (environment.DB_SSL ?? 'false').toLowerCase() === 'true',
  };
}
