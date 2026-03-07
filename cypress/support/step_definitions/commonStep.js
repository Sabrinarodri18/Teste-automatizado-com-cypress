import { When } from "@badeball/cypress-cucumber-preprocessor";

When("Clico no botão cadastrar na tela de cadastro", () => {
    cy.contains('button', 'Cadastrar').click();
})

When("Clico no botão ver pets disponiveis", () => {
    cy.contains('a', 'Ver pets disponíveis para adoção').click();
    cy.wait(2000);
})

When("Clico no botão de login", () => {
    cy.contains('a', "Fazer login").click();
})

When("Sistema mostra mensagem de erro {string}", (mensagem) => {
    cy.get('p.error', { timeout: 5000 }).should('be.visible')
    cy.get('p.error').should('contain', mensagem)
})
