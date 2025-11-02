/// <reference types="cypress" />

/**
 * Demo: Network Intercepts with cy.intercept()
 *
 * This test showcases:
 * - cy.intercept() for network request interception
 * - Mocking API responses
 * - Request/response modification
 * - Network testing patterns
 * - Waiting for requests
 */

describe('Network Intercepts Demo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io')
  })

  it('intercepts a basic network request', () => {
    // Intercept any GET request
    cy.intercept('GET', '**/commands/network-requests').as('getNetworkPage')

    cy.visit('https://example.cypress.io/commands/network-requests')

    // Wait for the intercepted request
    cy.wait('@getNetworkPage').then((interception) => {
      expect(interception.response.statusCode).to.eq(200)
    })
  })

  it('mocks API response with fixture', () => {
    // Mock the API response
    cy.intercept('GET', '**/api/users', { fixture: 'users.json' }).as('getUsers')

    // Trigger the request (simulated with visit)
    cy.visit('https://example.cypress.io')

    // Note: In a real app, you'd interact with UI that triggers this request
    cy.log('API response mocked with fixture data')
  })

  it('mocks API response with inline data', () => {
    cy.intercept('GET', '**/api/items', {
      statusCode: 200,
      body: {
        items: [
          { id: 1, name: 'Item 1' },
          { id: 2, name: 'Item 2' }
        ]
      }
    }).as('getItems')

    cy.log('Inline mock data configured')
  })

  it('modifies request before sending', () => {
    cy.intercept('POST', '**/api/users', (req) => {
      // Modify request body
      req.body.timestamp = Date.now()
      req.headers['x-custom-header'] = 'test-value'
    }).as('createUser')

    // Request would be modified if triggered
    cy.log('Request modification configured')
  })

  it('modifies response before returning', () => {
    cy.intercept('GET', '**/api/users', (req) => {
      req.continue((res) => {
        // Modify response
        res.body.modified = true
        res.body.timestamp = Date.now()
      })
    }).as('getUsersWithModification')

    cy.log('Response modification configured')
  })

  it('simulates network errors', () => {
    cy.intercept('GET', '**/api/data', {
      statusCode: 500,
      body: {
        error: 'Internal Server Error'
      }
    }).as('serverError')

    cy.log('Network error simulation configured')
  })

  it('simulates network delays', () => {
    cy.intercept('GET', '**/api/slow-endpoint', (req) => {
      // Add 2 second delay
      req.continue((res) => {
        res.delay = 2000
      })
    }).as('slowRequest')

    cy.log('Network delay simulation configured')
  })

  it('intercepts specific routes with pattern matching', () => {
    // Match specific patterns
    cy.intercept('GET', '**/users/*', { fixture: 'users.json' }).as('getUser')
    cy.intercept('POST', '**/users', { statusCode: 201 }).as('createUser')
    cy.intercept('PUT', '**/users/*', { statusCode: 200 }).as('updateUser')
    cy.intercept('DELETE', '**/users/*', { statusCode: 204 }).as('deleteUser')

    cy.log('Multiple route patterns configured')
  })

  it('validates request details', () => {
    cy.intercept('POST', '**/api/login', (req) => {
      expect(req.body).to.have.property('username')
      expect(req.body).to.have.property('password')

      req.reply({
        statusCode: 200,
        body: {
          token: 'fake-jwt-token',
          user: { id: 1, username: req.body.username }
        }
      })
    }).as('login')

    cy.log('Request validation configured')
  })

  it('waits for multiple requests', () => {
    cy.intercept('GET', '**/api/users').as('getUsers')
    cy.intercept('GET', '**/api/posts').as('getPosts')
    cy.intercept('GET', '**/api/comments').as('getComments')

    // Would wait for all three requests
    // cy.wait(['@getUsers', '@getPosts', '@getComments'])

    cy.log('Multiple request waiting configured')
  })

  it('conditionally mocks based on request', () => {
    cy.intercept('GET', '**/api/users/*', (req) => {
      const userId = req.url.split('/').pop()

      if (userId === '1') {
        req.reply({
          statusCode: 200,
          body: { id: 1, name: 'Admin User', role: 'admin' }
        })
      } else if (userId === '999') {
        req.reply({
          statusCode: 404,
          body: { error: 'User not found' }
        })
      } else {
        req.continue()
      }
    }).as('conditionalResponse')

    cy.log('Conditional mocking configured')
  })

  it('intercepts and counts requests', () => {
    let requestCount = 0

    cy.intercept('GET', '**/api/**', (req) => {
      requestCount++
      cy.log(`Request #${requestCount}`)
      req.continue()
    }).as('apiRequests')

    cy.log('Request counting configured')
  })

  it('mocks GraphQL requests', () => {
    cy.intercept('POST', '**/graphql', (req) => {
      if (req.body.operationName === 'GetUsers') {
        req.reply({
          data: {
            users: [
              { id: 1, name: 'User 1' },
              { id: 2, name: 'User 2' }
            ]
          }
        })
      }
    }).as('graphqlRequest')

    cy.log('GraphQL mocking configured')
  })

  it('uses regex patterns for flexible matching', () => {
    // Match any API endpoint
    cy.intercept(/\/api\/.*/).as('anyApiCall')

    // Match specific patterns
    cy.intercept(/\/api\/users\/\d+/).as('specificUserCall')

    cy.log('Regex pattern matching configured')
  })

  it('demonstrates request throttling', () => {
    cy.intercept('GET', '**/api/data', (req) => {
      req.continue((res) => {
        // Throttle response to simulate slow network
        res.throttleKbps = 50
      })
    }).as('throttledRequest')

    cy.log('Request throttling configured')
  })

  it('intercepts and logs all network activity', () => {
    cy.intercept('**', (req) => {
      cy.log(`${req.method} ${req.url}`)
      req.continue((res) => {
        cy.log(`Response: ${res.statusCode}`)
      })
    })

    cy.visit('https://example.cypress.io/commands/network-requests')
  })
})

describe('Advanced Network Intercept Patterns', () => {
  it('demonstrates sequential request mocking', () => {
    let callCount = 0

    cy.intercept('GET', '**/api/status', (req) => {
      callCount++

      if (callCount === 1) {
        req.reply({ status: 'pending' })
      } else if (callCount === 2) {
        req.reply({ status: 'processing' })
      } else {
        req.reply({ status: 'complete' })
      }
    }).as('status')

    cy.log('Sequential mocking configured')
  })

  it('simulates authentication flow', () => {
    let isAuthenticated = false

    cy.intercept('POST', '**/api/login', (req) => {
      if (req.body.username === 'admin' && req.body.password === 'password') {
        isAuthenticated = true
        req.reply({
          statusCode: 200,
          body: { token: 'auth-token-123', success: true }
        })
      } else {
        req.reply({
          statusCode: 401,
          body: { error: 'Invalid credentials' }
        })
      }
    }).as('login')

    cy.intercept('GET', '**/api/protected', (req) => {
      if (isAuthenticated || req.headers.authorization === 'Bearer auth-token-123') {
        req.reply({ statusCode: 200, body: { data: 'Protected data' } })
      } else {
        req.reply({ statusCode: 403, body: { error: 'Forbidden' } })
      }
    }).as('protectedEndpoint')

    cy.log('Authentication flow simulation configured')
  })
})
