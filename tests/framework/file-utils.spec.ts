import { test, expect } from '@playwright/test';
import path from 'node:path';
import { FileUtils } from '../../utils/FileUtils';

test('File utilities create, write, read and remove a JSON file', async ({
}, testInfo) => {
  const directory = testInfo.outputPath('file-utils');
  const filePath = path.join(directory, 'sample.json');

  await FileUtils.ensureDirectory(directory);
  await FileUtils.writeJson(filePath, {
    name: 'Framework test',
    enabled: true,
  });

  expect(await FileUtils.exists(filePath)).toBe(true);

  const data = await FileUtils.readJson<{
    name: string;
    enabled: boolean;
  }>(filePath);

  expect(data.name).toBe('Framework test');
  expect(data.enabled).toBe(true);

  await FileUtils.removeFile(filePath);
  expect(await FileUtils.exists(filePath)).toBe(false);
});
