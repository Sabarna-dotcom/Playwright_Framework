
import { test as base } from './base.fixture';
import { randomUUID } from 'node:crypto';

type TestFixtures = {
  testResource: {
    id: string;
  };
  automaticSetup: void;
};

type WorkerFixtures = {
  workerResource: {
    workerIndex: number;
    usageCount: number;
  };
};

export const test = base.extend<TestFixtures, WorkerFixtures>({

  // Test-scoped fixture
  testResource: async ({}, use, testInfo) => {
    const resource = {
      id: randomUUID(),
    };

    console.log(`[SETUP] Test fixture: ${testInfo.title}`);

    await use(resource);

    console.log(`[TEARDOWN] Test fixture: ${testInfo.title}`);
  },

  // Worker-scoped fixture
  workerResource: [
    async ({}, use, workerInfo) => {
      const resource = {
        workerIndex: workerInfo.workerIndex,
        usageCount: 0,
      };

      console.log(
        `[SETUP] Worker fixture: ${workerInfo.workerIndex}`
      );

      await use(resource);

      console.log(
        `[TEARDOWN] Worker fixture: ${workerInfo.workerIndex}`
      );
    },
    { scope: 'worker' },
  ],

  // Automatic test-scoped fixture
  automaticSetup: [
    async ({}, use, testInfo) => {
      console.log(`[AUTO SETUP] ${testInfo.title}`);

      await use();

      console.log(`[AUTO TEARDOWN] ${testInfo.title}`);
    },
    { auto: true },
  ],

});

export { expect } from './base.fixture';
