export class AppError extends Error {
  constructor(
    message: string,
    public readonly code = 'APP_ERROR',
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'AppError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
