// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('openSite', () => {

    cy.viewport(1440, 900)
    cy.visit('https://practicetestautomation.com/practice-test-login/')
})


Cypress.Commands.add('login', (username, password) => {

    cy.get('input[type="text"]')
        .should('be.visible')
        .clear()
        .type(username)

    cy.get('input[type="password"]')
        .should('be.visible')
        .clear()
        .type(password)

    cy.get('#submit')
        .should('be.visible')
        .and('be.enabled')
        .click()
})