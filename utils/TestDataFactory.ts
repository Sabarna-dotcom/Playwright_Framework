import { faker } from '@faker-js/faker';
import type { RegistrationData } from '../types/registration.types';

export class TestDataFactory {
  static generateRegistrationData(): RegistrationData {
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
