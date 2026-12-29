import {
  After,
  Before,
  Given,
  When,
  Then,
  World,
  setWorldConstructor,
  setDefaultTimeout,
} from '@cucumber/cucumber';
import { request } from '@playwright/test';
import type {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';
import assert from 'node:assert/strict';
import dotenv from 'dotenv';
import { loadEnvironmentConfig } from '../../../config/environment';
import { ApiClient } from '../../../api/ApiClient';

interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

interface CreateBookingResponse {
  bookingid?: number;
  booking?: BookingPayload;
}

interface AuthResponse {
  token?: string;
}

class ApiWorld extends World {
  requestContext!: APIRequestContext;
  apiClient!: ApiClient;
  response?: APIResponse;
  responseBody?: unknown;
  bookingPayload?: BookingPayload;
  bookingId?: number;
  authToken?: string;
}

setWorldConstructor(ApiWorld);
dotenv.config();
setDefaultTimeout(45_000);

Before(async function (this: ApiWorld) {
  const environment = loadEnvironmentConfig();

  this.requestContext = await request.newContext({
    baseURL: environment.API_BASE_URL,
    timeout: 30_000,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  this.apiClient = new ApiClient(this.requestContext);
});

After(async function (this: ApiWorld) {
  if (this.requestContext) await this.requestContext.dispose();
});

Given('a new booking payload', function (this: ApiWorld) {
  this.bookingPayload = {
    firstname: 'Framework',
    lastname: 'Automation',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2030-01-01',
      checkout: '2030-01-05',
    },
    additionalneeds: 'Breakfast',
  };
});

When('I retrieve the booking list', async function (this: ApiWorld) {
  this.response = await this.apiClient.get('/booking');
  this.responseBody = await this.response.json();
});

When('I create the booking', async function (this: ApiWorld) {
  assert.ok(this.bookingPayload, 'Booking payload was not initialized');

  this.response = await this.apiClient.post('/booking', this.bookingPayload);
  this.responseBody = await this.response.json();

  const created = this.responseBody as CreateBookingResponse;
  assert.ok(
    typeof created.bookingid === 'number',
    'Create booking response did not contain a numeric bookingid',
  );
  this.bookingId = created.bookingid;
});

When('I retrieve the created booking', async function (this: ApiWorld) {
  assert.ok(this.bookingId, 'Booking must be created before it can be retrieved');

  this.response = await this.apiClient.get(`/booking/${this.bookingId}`);
  this.responseBody = await this.response.json();
});

When('I authenticate with the demo API account', async function (this: ApiWorld) {
  const username = process.env.API_TEST_USERNAME || 'admin';
  const password = process.env.API_TEST_PASSWORD || 'password123';
  const response = await this.apiClient.post('/auth', { username, password });

  assert.equal(response.status(), 200, 'Demo API authentication failed');

  const body = await response.json() as AuthResponse;
  assert.ok(body.token, 'Authentication response did not contain a token');
  this.authToken = body.token;
});

When('I update the created booking', async function (this: ApiWorld) {
  assert.ok(this.bookingId, 'Booking must be created before it can be updated');
  assert.ok(this.bookingPayload, 'Booking payload was not initialized');
  assert.ok(this.authToken, 'Authenticate before updating a booking');

  const updatedPayload: BookingPayload = {
    ...this.bookingPayload,
    firstname: 'Updated',
  };

  this.response = await this.apiClient.put(
    `/booking/${this.bookingId}`,
    updatedPayload,
    { Cookie: `token=${this.authToken}` },
  );
  this.responseBody = await this.response.text();
});

Then('the API response status should be {int}', function (
  this: ApiWorld,
  expectedStatus: number,
) {
  assert.ok(this.response, 'No API response is available');
  assert.equal(this.response.status(), expectedStatus);
});

Then('the response body should be a JSON array', function (this: ApiWorld) {
  assert.ok(Array.isArray(this.responseBody), 'Expected the response body to be an array');
});

Then('the create response should contain a booking identifier', function (this: ApiWorld) {
  assert.ok(this.bookingId, 'Expected the create response to include bookingid');
});

Then('the retrieved booking should match the submitted details', function (this: ApiWorld) {
  assert.ok(this.bookingPayload, 'Booking payload was not initialized');
  const booking = this.responseBody as BookingPayload;

  assert.equal(booking.firstname, this.bookingPayload.firstname);
  assert.equal(booking.lastname, this.bookingPayload.lastname);
  assert.equal(booking.totalprice, this.bookingPayload.totalprice);
  assert.equal(booking.depositpaid, this.bookingPayload.depositpaid);
});

Then('the updated booking first name should be {string}', function (
  this: ApiWorld,
  expectedName: string,
) {
  const booking = this.responseBody as BookingPayload;
  assert.equal(booking.firstname, expectedName);
});
