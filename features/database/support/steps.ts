import {
  After,
  Before,
  When,
  Then,
  World,
  setWorldConstructor,
  setDefaultTimeout,
} from '@cucumber/cucumber';
import type { QueryResultRow } from 'pg';
import assert from 'node:assert/strict';
import dotenv from 'dotenv';
import { loadPostgresConfig } from '../../../config/database.environment';
import { PostgresClient } from '../../../database/PostgresClient';

class DatabaseWorld extends World {
  database?: PostgresClient;
  rows: QueryResultRow[] = [];
}

setWorldConstructor(DatabaseWorld);
dotenv.config();
setDefaultTimeout(30_000);

Before(function (this: DatabaseWorld) {
  const config = loadPostgresConfig();
  // Creating the pool is lazy; no connection is opened until a query is executed.
  this.database = new PostgresClient(config);
});

After(async function (this: DatabaseWorld) {
  if (this.database) await this.database.close();
});

When('I execute SQL statement {string}', async function (
  this: DatabaseWorld,
  sql: string,
) {
  assert.ok(this.database, 'Database client was not initialized');
  this.rows = await this.database.query(sql);
});

Then('the database result should contain {string} in column {string}', function (
  this: DatabaseWorld,
  expectedValue: string,
  columnName: string,
) {
  const firstRow = this.rows[0];
  assert.ok(firstRow, 'The database query did not return any rows');
  assert.ok(
    Object.prototype.hasOwnProperty.call(firstRow, columnName),
    `The query result did not contain column "${columnName}"`,
  );
  assert.equal(String(firstRow[columnName]), expectedValue);
});
