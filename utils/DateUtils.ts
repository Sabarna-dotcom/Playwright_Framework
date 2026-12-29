export class DateUtils {
  static addDays(date: Date, days: number): Date {
    if (Number.isNaN(date.getTime())) {
      throw new RangeError('A valid date is required.');
    }

    if (!Number.isInteger(days)) {
      throw new TypeError('days must be an integer.');
    }

    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static format(date: Date, locale = 'en-GB'): string {
    if (Number.isNaN(date.getTime())) {
      throw new RangeError('A valid date is required.');
    }

    return new Intl.DateTimeFormat(locale).format(date);
  }

  static isValidDate(value: string): boolean {
    return value.trim().length > 0 && !Number.isNaN(Date.parse(value));
  }
}
