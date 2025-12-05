import { test, expect } from '@playwright/test';

test.describe('Healthcare API Tests', () => {
  const baseURL = process.env.API_BASE_URL || 'https://api-demo-healthcare.com';
  const apiKey = process.env.API_KEY || 'test-api-key';

  test('should get patient list', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/patients`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    expect(response.status()).toBe(200);
  });

  test('should create a new patient', async ({ request }) => {
    const newPatient = {
      firstName: 'API',
      lastName: 'Test',
      email: 'api.test@healthcare.com'
    };

    const response = await request.post(`${baseURL}/api/patients`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      data: newPatient
    });

    expect(response.status()).toBe(201);
  });

  test('should handle unauthorized access', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/patients`, {
      headers: {
        'Authorization': 'Bearer invalid-token',
        'Content-Type': 'application/json'
      }
    });

    expect(response.status()).toBe(401);
  });
});