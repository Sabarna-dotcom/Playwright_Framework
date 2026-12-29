export interface EnvironmentConfig {
  readonly testEnvironment: 'qa' | 'staging' | 'production';
  readonly UI_BASE_URL: string;
  readonly API_BASE_URL: string;
  readonly HEADLESS: boolean;
}

export const environments = {
  automationExercise: {
    baseURL: 'https://automationexercise.com',
  },
  restfulBooker: {
    baseURL: 'https://restful-booker.herokuapp.com',
  },
} as const;

function validateHttpUrl(value: string, variableName: string): string {
  let parsed: URL;

  try {
    parsed = new URL(value);
  } catch {
    throw new Error(variableName + ' must be a valid absolute URL.');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(variableName + ' must use HTTP or HTTPS.');
  }

  return parsed.toString().replace(/\/$/, '');
}

export function loadEnvironmentConfig(): EnvironmentConfig {
  const rawEnvironment = (process.env.TEST_ENV ?? 'qa').toLowerCase();

  if (!['qa', 'staging', 'production'].includes(rawEnvironment)) {
    throw new Error(
      'TEST_ENV must be one of: qa, staging, production. Received: ' +
        rawEnvironment,
    );
  }

  const testEnvironment = rawEnvironment as EnvironmentConfig['testEnvironment'];
  const uiBaseUrl = validateHttpUrl(
    process.env.UI_BASE_URL ?? environments.automationExercise.baseURL,
    'UI_BASE_URL',
  );
  const apiBaseUrl = validateHttpUrl(
    process.env.API_BASE_URL ?? environments.restfulBooker.baseURL,
    'API_BASE_URL',
  );

  return {
    testEnvironment,
    UI_BASE_URL: uiBaseUrl,
    API_BASE_URL: apiBaseUrl,
    HEADLESS: (process.env.HEADLESS ?? 'true').toLowerCase() !== 'false',
  };
}
