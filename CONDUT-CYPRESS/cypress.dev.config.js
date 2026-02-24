const { defineConfig } = require("cypress");

module.exports = defineConfig({

  env: {
    email: "cypressDEV@test.test.com",
    password: "WELCOMEDEV12345",
    apiUrl: "https://conduit-api.bondaracademy.com/api/"
  },
  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      config.env.email = process.env.EMAIL,
      config.env.password = process.env.PASSWORD
      return config

    },
  },
  viewportWidth: 1280,
  viewportHeight: 720
});
