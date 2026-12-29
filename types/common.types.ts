export enum EnvironmentName {
  QA = 'qa',
  STAGING = 'staging',
  PRODUCTION = 'production',
}

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface PageErrorCapture {
  readonly consoleErrors: string[];
  readonly pageErrors: string[];
  detach(): void;
}
