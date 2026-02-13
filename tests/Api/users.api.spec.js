const { test, expect } = require('@playwright/test');
const { apiContext } = require('../../utils/apiClient');

test('GET users API', async () => {
  const api = await apiContext();
  const response = await api.get('/users/2');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data.id).toBe(2);
});