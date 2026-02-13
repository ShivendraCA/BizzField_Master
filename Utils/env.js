const environments = {
  dev: {
    baseUrl: 'https://dev.app.com',
    apiBaseUrl: 'https://dev.api.com',
    username: 'dev_user',
    password: 'dev_pass'
  },
  qa: {
    baseUrl: 'https://qa.app.com',
    apiBaseUrl: 'https://qa.api.com',
    username: 'qa_user',
    password: 'qa_pass'
  },
  prod: {
    baseUrl: 'https://app.com',
    apiBaseUrl: 'https://api.com',
    username: 'prod_user',
    password: 'prod_pass'
  }
};

const envName = process.env.ENV || 'qa';
module.exports = environments[envName];