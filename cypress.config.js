const { defineConfig } = require("cypress");
require("dotenv").config(); // โหลดค่าจากไฟล์ .env
module.exports = defineConfig({
  projectId: "32xgup",
  viewportHeight: 1080,
  viewportWidth: 1920,
  video: false,
  defaultCommandTimeout: 10000,

  

  e2e: {
    supportFile: "cypress/support/e2e.js",
    specPattern: ["cypress/e2e/**/*{js,jsx,ts,tsx}"],
    
    watchForFileChanges: false,
    chromeWebSecurity: false,
    testIsolation: false,

    setupNodeEvents(on, config) {
    const environment = config.env.ENV || 'dev'; 
    config.env = require('./cypress.env.json')[environment];
    return config;
    },
  },
});
