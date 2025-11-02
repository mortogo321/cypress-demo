// Custom command examples showcasing Cypress latest features

/**
 * Custom login command using cy.session() for caching
 * cy.session() is a modern feature that caches browser state
 */
Cypress.Commands.add('login', (username = 'testuser', password = 'password123') => {
  cy.session(
    [username, password],
    () => {
      cy.visit('/login')
      cy.get('[data-test="username"]').type(username)
      cy.get('[data-test="password"]').type(password)
      cy.get('[data-test="login-button"]').click()
      cy.url().should('not.include', '/login')
    },
    {
      validate() {
        // Validate the session is still valid
        cy.getCookie('session_id').should('exist')
      },
      cacheAcrossSpecs: true
    }
  )
})

/**
 * Custom command using cy.origin() for cross-origin testing
 */
Cypress.Commands.add('loginViaOAuth', (provider) => {
  cy.visit('/login')
  cy.get(`[data-test="oauth-${provider}"]`).click()

  // cy.origin() allows testing across different origins
  cy.origin('https://oauth-provider.com', { args: { provider } }, ({ provider }) => {
    cy.get('[data-test="email"]').type('user@example.com')
    cy.get('[data-test="password"]').type('password')
    cy.get('[data-test="authorize"]').click()
  })
})

/**
 * Custom command for API requests with intercepts
 */
Cypress.Commands.add('mockApiResponse', (endpoint, fixture, alias) => {
  cy.intercept('GET', endpoint, { fixture }).as(alias)
})

/**
 * Custom command demonstrating .within() for scoped queries
 */
Cypress.Commands.add('selectFromDropdown', (dropdownSelector, optionText) => {
  cy.get(dropdownSelector).click().within(() => {
    cy.contains(optionText).click()
  })
})

/**
 * Custom command for drag and drop
 */
Cypress.Commands.add('dragTo', { prevSubject: 'element' }, (subject, targetSelector) => {
  cy.wrap(subject).trigger('dragstart')
  cy.get(targetSelector).trigger('drop')
  return cy.wrap(subject)
})

/**
 * Custom query command (new in Cypress 12+)
 * Query commands are retryable and composable
 */
Cypress.Commands.addQuery('getByTestId', (testId) => {
  const getFn = cy.now('get', `[data-test="${testId}"]`)
  return () => getFn()
})

/**
 * Custom command for accessibility testing
 */
Cypress.Commands.add('checkA11y', (selector) => {
  cy.get(selector).should('have.attr', 'aria-label')
    .and('not.have.css', 'display', 'none')
})

/**
 * Command to wait for network idle
 */
Cypress.Commands.add('waitForNetworkIdle', (timeout = 1000) => {
  let requestCount = 0

  cy.intercept('**', (req) => {
    requestCount++
    req.continue((res) => {
      requestCount--
    })
  })

  cy.waitUntil(() => requestCount === 0, { timeout })
})
