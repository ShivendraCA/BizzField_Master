const { request } = require('@playwright/test');

async function getAuthToken(envConfig) {
  const context = await request.newContext({
    baseURL: envConfig.apiBaseUrl
  });

  const response = await context.post('/login', {
    data: {
      username: envConfig.username,
      password: envConfig.password
    }
  });

  const body = await response.json();
  return body.token;
}

module.exports = { getAuthToken };