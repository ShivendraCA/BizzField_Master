const { request } = require('@playwright/test');

async function getApiContext(envConfig, token) {
  return await request.newContext({
    baseURL: envConfig.apiBaseUrl,
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
}

module.exports = { getApiContext };