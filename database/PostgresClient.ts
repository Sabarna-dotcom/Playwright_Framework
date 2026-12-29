import { Pool, type QueryResultRow } from 'pg';
import type { PostgresConfig } from '../config/database.environment';

export class PostgresClient {
  private readonly pool: Pool;

  constructor(config: PostgresConfig) {
    this.pool = new Pool({
      host: config.host,
      port: config.port,
      database: config.database,
      user: config.user,
      password: config.password,
      ssl: config.ssl,
      max: 3,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 10_000,
    });
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    sql: string,
    values: Array<string | number | boolean | Date | null> = [],
  ): Promise<T[]> {
    const result = await this.pool.query<T>(sql, values);
    return result.rows;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
