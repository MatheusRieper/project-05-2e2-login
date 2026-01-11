describe('test login', function () {

  beforeEach(function () {
    cy.openSite()
    cy.url().should('include', '/practice-test-login/')
  })

  // -------------- Successfull Login -------------- 
  describe('Positive scenario', function () {

    it('should login with registered', function () {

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

  // -------------- Invalid Login -------------- 
  describe('Negative scenarios', function () {

    beforeEach(function () {
      cy.fixture('login').as('login')
    })

    it('should not login invalid email', function () {

      this.login.invalid.forEach((data) => {

        cy.login(data.username, data.password)

        cy.contains(data.message)

        cy.reload()
      })
    })
  })

})