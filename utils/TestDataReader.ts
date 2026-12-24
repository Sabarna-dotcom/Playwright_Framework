
import fs from 'fs';
import path from 'path';

export class TestDataReader {
  static readJSON<T>(filePath: string): T {
    const absolutePath = path.resolve(process.cwd(), filePath);
    const fileContent = fs.readFileSync(absolutePath, 'utf-8');

    return JSON.parse(fileContent) as T;
  }
}
