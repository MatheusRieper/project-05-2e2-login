describe('test login', () => {

  beforeEach(() => {
    cy.openSite()
    cy.url().should('include', '/practice-test-login/')
  })

  // -------------- Successfull Login -------------- 
  describe('Positive scenario', () => {

    it('should login with registered', () => {

      cy.login(
        Cypress.env('ADMIN_USER'),
        Cypress.env('ADMIN_PASS')
      )

      cy.url().should('include', '/logged-in-successfully/')

      cy.contains('h1', 'Logged In Successfully')
        .should('be.visible')

      cy.contains('a', 'Log out')
        .should('be.visible')
        .click()

      cy.url().should('include', '/practice-test-login/')
    })
  })

  const INVALID_USER = 'TEST'
  const INVALID_PASS = 'PASS'
  // -------------- Invalid Login -------------- 
  describe('Negative scenarios', () => {

    it('should not login invalid email', () => {

      cy.login(
        INVALID_USER,
        Cypress.env('ADMIN_PASS')
      )

      cy.get('#error')
        .should('be.visible')
        .and('contain.text', 'Your username is invalid!')

      cy.url().should('include', '/practice-test-login/')
    })

    it('should not login invalid password', () => {

      cy.login(
        Cypress.env('ADMIN_USER'),
        INVALID_PASS)

      cy.get('#error')
        .should('be.visible')
        .and('contain.text', 'Your password is invalid!')

      cy.url().should('include', '/practice-test-login/')
    })
  })

})