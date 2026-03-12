import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("Verifico se estou na página principal do adopet", () => {
  cy.title().should('eq', 'AdoPet');
  cy.contains('h3', 'Boas-vindas!').should('be.visible');
})

When("Verifico se o sistema entrou na home", () => {
  cy.get('.home', { timeout: 5000 }).should('be.visible');
})

When("Clico no icone de mensagem no header", () => {
  cy.get('.header__message').click();
  cy.wait(1000);
})

When("Verifico se entrou na página de login", () => {
  cy.get('.register').should('be.visible');
})

When("Clico no botão de casa no header", () => {
  cy.get('.header__home').click();
})

When("Clico no botão cadastrar", () => {
  cy.get('[data-test="register-button"]', { timeout: 5000 }).click();
})

//fluxo cadastro 

When("Preencho os campos da tela de cadastro corretamente", () => {
  cy.get('[data-test="input-name"]').type('Sabrina R.');
  cy.get('[data-test="input-email"]').type('Teste@teste.com');
  cy.get('[data-test="input-password"]').type('Teste123');
  cy.get('[data-test="input-confirm-password"]').type('Teste123');
})

When("Preencho o campo senha sem letra maiúscula, sem números e com 5 caracteres", () => {
  cy.get('[data-test="input-name"]').type('Sabrina R.');
  cy.get('[data-test="input-email"]').type('Teste@teste.com');
  cy.get('[data-test="input-password"]').type('teste');
  cy.get('[data-test="input-confirm-password"]').type('teste');
})

When("Preencho os campos da tela de cadastro com os campos de senha diferentes", () => {
  cy.get('[data-test="input-name"]').type('Sabrina R.');
  cy.get('[data-test="input-email"]').type('Teste@teste.com');
  cy.get('[data-test="input-password"]').type('Teste123');
  cy.get('[data-test="input-confirm-password"]').type('Tes123');
})

//fluxo login
When("Preencho os campos de login corretamente", () => {
  cy.get('[data-test="input-loginEmail"]', { timeout: 5000 }).type('Teste@teste.com')
  cy.get('[data-test="input-loginPassword"]').type('Teste123')
})

When("Preencho os campos de login incorretamente", () => {
  cy.get('[data-test="input-loginEmail"]', { timeout: 5000 }).type('Teste@com')
  cy.get('[data-test="input-loginPassword"]').type('teste')
})

Then("Sistema exibe mensagem de erro", () => {
  cy.contains('Por favor, verifique o email digitado').should('be.visible')
  cy.contains('A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres').should('be.visible')
})