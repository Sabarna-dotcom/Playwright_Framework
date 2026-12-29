import fs from 'node:fs';
import path from 'node:path';

export class TestDataReader {
  static readJSON<T>(filePath: string): T {
    const absolutePath = path.resolve(process.cwd(), filePath);

    if (!fs.existsSync(absolutePath)) {
      throw new Error('Test data file does not exist: ' + absolutePath);
    }

    const fileContent = fs.readFileSync(absolutePath, 'utf8');

    try {
      return JSON.parse(fileContent) as T;
    } catch (error) {
      throw new Error('Unable to parse test data JSON: ' + absolutePath, {
        cause: error,
      });
    }
  }
}
