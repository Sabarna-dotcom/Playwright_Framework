
import { test, expect } from '../../fixtures/lifecycle.fixture';

test.describe('Fixture Lifecycle Tests', () => {

  test('Verify test-scoped fixture initialization', async ({
    testResource,
  }) => {
    expect(testResource.id).toBeTruthy();
  });

  test('Verify test-scoped fixture isolation', async ({
    testResource,
  }) => {
    expect(testResource.id).toBeTruthy();
  });

  test.describe('Worker Fixture Tests', () => {

    test.describe.configure({ mode: 'serial' });

    test('Verify worker fixture initialization', async ({
      workerResource,
    }) => {
      workerResource.usageCount++;

      expect(workerResource.workerIndex).toBeGreaterThanOrEqual(0);
      expect(workerResource.usageCount).toBe(1);
    });

    test('Verify worker fixture reuse', async ({
      workerResource,
    }) => {
      workerResource.usageCount++;

      expect(workerResource.usageCount).toBe(2);
    });

  });

  test('Verify automatic fixture execution', async ({
    appPage,
  }) => {
    await expect(appPage).toHaveURL(/automationexercise\.com/);
  });

});
