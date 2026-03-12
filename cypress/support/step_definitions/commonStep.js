import { Given, When } from "@badeball/cypress-cucumber-preprocessor";

Given("que entro no site do Adopet", () => {
    cy.visit("https://adopet-frontend-cypress.vercel.app/");
    cy.wait(1000)
});

When("Clico no botão cadastrar na tela de cadastro", () => {
    cy.get('[data-test="submit-button"]', { timeout: 3000 }).click()
})

When("Clico no botão ver pets disponiveis", () => {
    cy.get('.button').click();
    cy.wait(2000);
})

When("Clico no botão de login", () => {
    cy.get('[data-test="login-button"]').click();
})

When("Clico no botão entrar", () => {
    cy.get('[data-test="submit-button"]').click()
    cy.wait(1000)
})

When("Sistema exibe mensagem de erro {string}", (mensagem) => {
    cy.get('p.error', { timeout: 5000 }).should('be.visible')
    cy.get('p.error').should('contain', mensagem)
})

When("Verifico se o texto {string} está presente no html", (mensagem) => {
    cy.contains('p', mensagem).should('be.visible')
    cy.contains('p', mensagem)
})