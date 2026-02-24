const { defineConfig } = require("cypress");

module.exports = defineConfig({

  env: {
    email: "cypress@test.test.com",
    password: "Cypress123",
    apiUrl: "https://conduit-api.bondaracademy.com/api/"
  },

  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    configFile: 'reporter-config.json',
  },

  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)

      config.env.email = process.env.EMAIL,
        config.env.password = process.env.PASSWORD
      return config
    },
    retries: {
      openMode: 0,
      runMode: 1
    }
  },
  viewportWidth: 1280,
  viewportHeight: 720
});
