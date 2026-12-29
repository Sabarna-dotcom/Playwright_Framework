import { test, expect } from '@playwright/test';
import { EnvironmentName } from '../../types/common.types';
import type { RegistrationData } from '../../types/registration.types';
import { AppError } from '../../utils/AppError';
import { DateUtils } from '../../utils/DateUtils';
import { TestDataBuilder } from '../../utils/TestDataBuilder';

test.describe('TypeScript Architecture and Error Handling', () => {
  test('Use an enum for environment values', async () => {
    const environment: EnvironmentName = EnvironmentName.QA;
    expect(environment).toBe('qa');
  });

  test('Use a generic builder with a strongly typed data model', async () => {
    const baseData: RegistrationData = {
      name: 'Alex Tester',
      email: 'alex@example.com',
      password: 'StrongPass123',
      firstName: 'Alex',
      lastName: 'Tester',
      company: 'Example Ltd',
      address: '1 Main Street',
      country: 'India',
      state: 'West Bengal',
      city: 'Kolkata',
      zipcode: '700001',
      mobileNumber: '9876543210',
    };

    const user = new TestDataBuilder<RegistrationData>(baseData)
      .set('city', 'Jamshedpur')
      .merge({ email: 'updated@example.com' })
      .build();

    expect(user.city).toBe('Jamshedpur');
    expect(user.email).toBe('updated@example.com');
  });

  test('Use a custom application error with an error code', async () => {
    const error = new AppError('Invalid test configuration', 'CONFIG_INVALID');

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('AppError');
    expect(error.code).toBe('CONFIG_INVALID');
    expect(error.message).toBe('Invalid test configuration');
  });

  test('Date utility validates and calculates dates', async () => {
    const baseDate = new Date('2026-01-01T00:00:00.000Z');
    const nextDate = DateUtils.addDays(baseDate, 7);

    expect(nextDate.toISOString()).toBe('2026-01-08T00:00:00.000Z');
    expect(DateUtils.isValidDate('2026-12-29')).toBe(true);
    expect(DateUtils.isValidDate('not-a-date')).toBe(false);
  });
});
