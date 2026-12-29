
import { test, expect } from '@playwright/test';
import { Logger } from '../../utils/Logger';

test.describe('Logger Utility Tests', () => {

  test('Verify INFO log output', async () => {
    const logs: string[] = [];
    const logger = new Logger((message) => logs.push(message));

    logger.info('Test execution started');

    expect(logs).toHaveLength(1);
    expect(logs[0]).toContain('[INFO]');
    expect(logs[0]).toContain('Test execution started');
  });

  test('Verify DEBUG log output', async () => {
    const logs: string[] = [];
    const logger = new Logger((message) => logs.push(message));

    logger.debug('Debugging test execution');

    expect(logs[0]).toContain('[DEBUG]');
    expect(logs[0]).toContain('Debugging test execution');
  });

  test('Verify WARN log output', async () => {
    const logs: string[] = [];
    const logger = new Logger((message) => logs.push(message));

    logger.warn('Element took longer than expected');

    expect(logs[0]).toContain('[WARN]');
  });

  test('Verify ERROR log output', async () => {
    const logs: string[] = [];
    const logger = new Logger((message) => logs.push(message));

    const error = new Error('Element not found');

    logger.error('Test execution failed', error);

    expect(logs[0]).toContain('[ERROR]');
    expect(logs[0]).toContain('Test execution failed');
    expect(logs[0]).toContain('Element not found');
  });

  test('Verify timestamp in log output', async () => {
    const logs: string[] = [];
    const logger = new Logger((message) => logs.push(message));

    logger.info('Timestamp verification');

    expect(logs[0]).toMatch(
      /^\[\d{4}-\d{2}-\d{2}T.*\] \[INFO\]/
    );
  });

});
