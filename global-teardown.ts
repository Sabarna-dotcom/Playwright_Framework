import { unlink } from 'node:fs/promises';
import { GLOBAL_SETUP_MARKER } from './global-setup';

async function globalTeardown(): Promise<void> {
  console.log('\n========== GLOBAL TEARDOWN STARTED ==========');

  try {
    await unlink(GLOBAL_SETUP_MARKER);
  } catch (error) {
    if (
      !(error instanceof Error) ||
      !('code' in error) ||
      error.code !== 'ENOENT'
    ) {
      throw error;
    }
  }

  console.log('Global setup marker cleaned up.');
  console.log('========== GLOBAL TEARDOWN FINISHED ==========\n');
}

export default globalTeardown;
