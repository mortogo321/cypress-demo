/// <reference types="cypress" />

/**
 * Demo: Modern Cypress Commands and Selectors
 *
 * This test showcases:
 * - Modern selector strategies (data-test attributes)
 * - Chaining and assertions
 * - .within() for scoped queries
 * - .should() with callbacks
 * - Automatic waiting and retry-ability
 */

describe('Modern Cypress Commands Demo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('demonstrates modern selector patterns', () => {
    // Best practice: use data-* attributes for test selectors
    // Falls back to class selector for this demo site
    cy.get('.action-email')
      .type('fake@email.com')
      .should('have.value', 'fake@email.com')
  })

  it('showcases command chaining and assertions', () => {
    cy.get('.action-email')
      .type('test@example.com')
      .should('have.value', 'test@example.com')
      .and('have.attr', 'type', 'email')
      .and('be.visible')
      .clear()
      .should('have.value', '')
  })

  it('demonstrates .within() for scoped queries', () => {
    cy.get('.action-form').within(() => {
      // All queries are scoped within .action-form
      cy.get('.action-email').type('scoped@email.com')
      cy.get('.action-disabled').should('be.disabled')
    })
  })

  it('uses .should() with callback for complex assertions', () => {
    cy.get('.action-email').should(($input) => {
      // Direct DOM access when needed
      expect($input).to.have.length(1)
      expect($input[0].placeholder).to.match(/Email/)
    })
  })

  it('demonstrates automatic waiting and retry-ability', () => {
    // Cypress automatically waits and retries
    cy.get('.action-email')
      .should('be.visible')
      .and('be.enabled')
      .type('auto-wait@example.com')
      .should('have.value', 'auto-wait@example.com')
  })

  it('showcases .then() vs .should() for assertions', () => {
    // .should() retries, .then() does not
    cy.get('.action-email')
      .type('example@test.com')
      .should('have.value', 'example@test.com')
      .then(($el) => {
        // .then() gives you access to the yielded subject
        const value = $el.val()
        expect(value).to.include('example')
      })
  })

  it('demonstrates cy.wrap() for working with objects', () => {
    const user = {
      name: 'Test User',
      email: 'test@example.com',
      age: 25
    }

    cy.wrap(user)
      .should('have.property', 'name')
      .and('equal', 'Test User')

    cy.wrap(user).its('email').should('contain', '@')
  })

  it('showcases cy.invoke() for method calls', () => {
    cy.get('.action-email')
      .type('invoke@example.com')
      .invoke('val')
      .should('equal', 'invoke@example.com')

    // Can also invoke jQuery methods
    cy.get('.action-email')
      .invoke('attr', 'placeholder')
      .should('exist')
  })

  it('demonstrates cy.its() for property access', () => {
    cy.wrap({ user: { name: 'John', age: 30 } })
      .its('user')
      .its('name')
      .should('equal', 'John')

    // Chained property access
    cy.wrap({ user: { address: { city: 'NYC' } } })
      .its('user.address.city')
      .should('equal', 'NYC')
  })

  it('showcases modern aliasing with .as()', () => {
    cy.get('.action-email').as('emailInput')

    // Reuse the aliased element
    cy.get('@emailInput')
      .type('alias@example.com')
      .should('have.value', 'alias@example.com')

    cy.get('@emailInput').clear()
    cy.get('@emailInput').should('have.value', '')
  })

  it('demonstrates cy.log() for debugging', () => {
    cy.log('Starting test with custom logging')

    cy.get('.action-email').then(($el) => {
      const placeholder = $el.attr('placeholder')
      cy.log(`Placeholder text: ${placeholder}`)
    })

    cy.log('Test completed successfully')
  })

  it('showcases multiple element handling with .each()', () => {
    cy.visit('https://example.cypress.io/commands/querying')

    cy.get('.query-list li')
      .should('have.length.greaterThan', 1)
      .each(($el, index) => {
        cy.log(`Item ${index}: ${$el.text()}`)
        cy.wrap($el).should('be.visible')
      })
  })
})
