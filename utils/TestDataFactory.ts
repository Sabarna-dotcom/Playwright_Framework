import type { RegistrationData } from '../types/registration.types';

export class TestDataFactory {
  static async generateRegistrationData(): Promise<RegistrationData> {
    // Faker v10 is ESM-only; dynamic import keeps the existing CommonJS
    // Playwright project configuration without lowering the Faker version.
    const { faker } = await import('@faker-js/faker');

    return {
      name: faker.person.fullName(),
      email: 'test_' + faker.string.uuid() + '@example.com',
      password: faker.internet.password({ length: 12 }),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      company: faker.company.name(),
      address: faker.location.streetAddress(),
      country: 'India',
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode('######'),
      mobileNumber: faker.string.numeric(10),
    };
  }
}
