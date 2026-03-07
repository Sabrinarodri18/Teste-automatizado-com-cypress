import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que entro no site do Adopet", () => {
  cy.visit("https://adopet-frontend-cypress.vercel.app/");
  cy.wait(1000)
});

When("Verifico se estou na página principal do Adopet", () => {
cy.contains('h3', 'Boas-vindas!').should('be.visible');
})

When("Verifico se o sistema entrou na home", () => {
cy.get('.home', {timeout: 5000}).should('be.visible');
})

When("Clico no icone de mensagem no header", () => {
cy.get('.header__message').click();
cy.wait(1000);
})

When("Verifico se entrou na página de login", () => {
cy.get('form').should('be.visible');
})

When("Clico no botão de casa no header", () => {
  cy.get('.header__home').click();
})

When("Clico no botão cadastrar", () => {
cy.contains('a', "Cadastrar", {timeout: 5000}).click(); //no campo não tem id por isso peguei nome do botão
})

When("Preencho os campos da tela de cadastro", () => {
cy.get('[data-test="input-name"]').type('Sabrina R.');
cy.get('[data-test="input-email"]').type('Teste@teste.com');
cy.get('[data-test="input-password"]').type('Teste123');
cy.get('[data-test="input-confirm-password"]').type('Teste123');
})

When("Preencho os campos da tela de cadastro sem uma letra maiúscula, sem um número e com 5 caracteres", () => {
cy.get('[data-test="input-name"]').type('Sabrina R.');
cy.get('[data-test="input-email"]').type('Teste@teste.com');
cy.get('[data-test="input-password"]').type('teste123');
cy.get('[data-test="input-confirm-password"]').type('tes123');
})

When("Preencho os campos da tela de cadastro com os campos de senha diferentes", () => {
cy.get('[data-test="input-name"]').type('Sabrina R.');
cy.get('[data-test="input-email"]').type('Teste@teste.com');
cy.get('[data-test="input-password"]').type('Teste123');
cy.get('[data-test="input-confirm-password"]').type('Tes123');
})