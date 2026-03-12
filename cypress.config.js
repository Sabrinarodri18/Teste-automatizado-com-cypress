const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin =
  require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
const createEsbuildPlugin =
  require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin;

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/**/*.feature",
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },
    video: true,
    reporter: 'mochawesome',
    reporterOptions: {    //traz as opções abaixo 
      reportDir: 'cypress/results',  //diretorio onde fica os relatorios
      overwrite: false,     //n vai sobrescrever
      html: true,      //os relatorios vao ser gerados em html 
      json: false,
      timestamp: "mmddyyyy_HHMMss"}
  },
});