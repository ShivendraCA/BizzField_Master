const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  reporter: [
    ['allure-playwright'],
    ['html']
  ], // ✅ comma added here

  projects: [
    {
      name: 'Desktop Chrome',
      use: {
        browserName: 'chromium'
      }
    },
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5']
      }
    }
  ]
});