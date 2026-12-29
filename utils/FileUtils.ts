import { access, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

export class FileUtils {
  static async ensureDirectory(directoryPath: string): Promise<void> {
    await mkdir(directoryPath, { recursive: true });
  }

  static async exists(filePath: string): Promise<boolean> {
    try {
      await access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  static async readText(filePath: string): Promise<string> {
    return readFile(filePath, 'utf8');
  }

  static async readJson<T>(filePath: string): Promise<T> {
    const content = await readFile(filePath, 'utf8');

    try {
      return JSON.parse(content) as T;
    } catch (error) {
      throw new Error('Invalid JSON file: ' + filePath, { cause: error });
    }
  }

  static async writeText(filePath: string, content: string): Promise<void> {
    await this.ensureDirectory(path.dirname(filePath));
    await writeFile(filePath, content, 'utf8');
  }

  static async writeJson(filePath: string, data: unknown): Promise<void> {
    await this.writeText(filePath, JSON.stringify(data, null, 2));
  }

  static async removeFile(filePath: string): Promise<void> {
    try {
      await unlink(filePath);
    } catch (error) {
      if (
        !(error instanceof Error) ||
        !('code' in error) ||
        error.code !== 'ENOENT'
      ) {
        throw error;
      }
    }
  }
}
