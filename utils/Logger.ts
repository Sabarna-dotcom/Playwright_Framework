
export class Logger {
  constructor(
    private readonly output: (message: string) => void = console.log
  ) {}

  private log(level: string, message: string): void {
    const timestamp = new Date().toISOString();

    this.output(`[${timestamp}] [${level}] ${message}`);
  }

  info(message: string): void {
    this.log('INFO', message);
  }

  debug(message: string): void {
    this.log('DEBUG', message);
  }

  warn(message: string): void {
    this.log('WARN', message);
  }

  error(message: string, error?: unknown): void {
    const errorMessage =
      error instanceof Error ? error.stack ?? error.message :
      error !== undefined ? String(error) : '';

    this.log(
      'ERROR',
      errorMessage ? `${message} | ${errorMessage}` : message
    );
  }
}
