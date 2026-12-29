import { test, expect } from '../../fixtures/base.fixture';
import { HomePage } from '../../pages/HomePage';
import { SignupPage } from '../../pages/SignupPage';
import { TestDataFactory } from '../../utils/TestDataFactory';
import { TestDataReader } from '../../utils/TestDataReader';

interface RegistrationConfig {
  validRegistration: {
    scenario: string;
    country: string;
    gender: string;
  };
}

const registrationConfig =
  TestDataReader.readJSON<RegistrationConfig>(
    'test-data/ui/registration.json',
  );

test('Register a new user', async ({ appPage }) => {
  const homePage = new HomePage(appPage);
  const signupPage = new SignupPage(appPage);

  const user = await TestDataFactory.generateRegistrationData();

  await homePage.clickSignupLogin();
  await signupPage.enterSignupDetails(user.name, user.email);

  await expect(signupPage.accountInformationHeading).toBeVisible();

  await signupPage.fillAccountInformation({
    password: user.password,
    firstName: user.firstName,
    lastName: user.lastName,
    address: user.address,
    country: registrationConfig.validRegistration.country,
    state: user.state,
    city: user.city,
    zipcode: user.zipcode,
    mobileNumber: user.mobileNumber,
  });

  await signupPage.createAccount();
  await expect(signupPage.accountCreatedHeading).toBeVisible();
});
