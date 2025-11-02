/// <reference types="cypress" />

/**
 * Demo: cy.session() for Session Management
 *
 * This test showcases:
 * - cy.session() for caching user sessions
 * - Session validation and restoration
 * - Performance benefits of session caching
 * - Best practices for authentication testing
 */

describe('Session Management Demo', () => {
  const baseUrl = 'https://example.cypress.io'

  it('demonstrates basic session usage', () => {
    cy.session('user-session', () => {
      // Setup code runs only once
      cy.visit(`${baseUrl}/commands/actions`)
      cy.get('.action-email').type('user@example.com')

      // Simulate login by setting a cookie
      cy.setCookie('sessionId', 'abc123')
    })

    // After session is cached, this runs instantly on subsequent tests
    cy.visit(`${baseUrl}`)
    cy.getCookie('sessionId').should('exist')
  })

  it('uses session with validation', () => {
    cy.session(
      'validated-session',
      () => {
        // Setup: Login process
        cy.visit(`${baseUrl}`)
        cy.setCookie('auth_token', 'token123')
        cy.setCookie('user_id', '42')
      },
      {
        validate() {
          // Validate the session is still valid
          cy.getCookie('auth_token').should('exist')
          cy.getCookie('user_id').should('exist')

          // Could also validate by making an API call
          // cy.request('/api/validate-session').its('status').should('eq', 200)
        }
      }
    )

    cy.visit(`${baseUrl}`)
    cy.getCookie('auth_token').should('have.property', 'value', 'token123')
  })

  it('demonstrates session caching across specs', () => {
    cy.session(
      'cross-spec-session',
      () => {
        cy.log('Setting up session - this runs only once')
        cy.setCookie('persistent', 'true')
      },
      {
        cacheAcrossSpecs: true
      }
    )

    cy.getCookie('persistent').should('exist')
  })

  it('shows session with multiple users', () => {
    const login = (username) => {
      cy.session(username, () => {
        cy.visit(`${baseUrl}`)
        cy.setCookie('username', username)
        cy.setCookie('sessionId', `${username}-session`)
      })
    }

    // Login as different users in different tests
    login('user1')
    cy.getCookie('username').should('have.property', 'value', 'user1')
  })

  it('demonstrates another user session', () => {
    const login = (username) => {
      cy.session(username, () => {
        cy.visit(`${baseUrl}`)
        cy.setCookie('username', username)
        cy.setCookie('sessionId', `${username}-session`)
      })
    }

    login('user2')
    cy.getCookie('username').should('have.property', 'value', 'user2')
  })

  it('uses session with custom commands', () => {
    // Custom login command (defined in commands.js)
    // cy.login('testuser', 'password123')

    // For demo purposes, we'll inline it
    cy.session('custom-command-session', () => {
      cy.visit(`${baseUrl}`)
      cy.setCookie('logged_in', 'true')
    })

    cy.visit(`${baseUrl}`)
    cy.getCookie('logged_in').should('exist')
  })

  it('demonstrates session clearing', () => {
    // Setup a session
    cy.session('clearable-session', () => {
      cy.setCookie('temp', 'value')
    })

    cy.getCookie('temp').should('exist')

    // Clear all sessions (useful for logout tests)
    // Cypress.session.clearAllSavedSessions()
  })

  it('shows performance benefits with session', () => {
    const startTime = Date.now()

    cy.session('performance-test', () => {
      // Expensive setup
      cy.visit(`${baseUrl}`)
      cy.wait(100)
      cy.setCookie('performance', 'optimized')
    })

    const endTime = Date.now()
    cy.log(`Session setup took ${endTime - startTime}ms`)

    // On subsequent runs, this will be instant
    cy.getCookie('performance').should('exist')
  })
})

describe('Advanced Session Patterns', () => {
  it('demonstrates session with localStorage and sessionStorage', () => {
    cy.session('storage-session', () => {
      cy.visit('https://example.cypress.io')

      cy.window().then((win) => {
        win.localStorage.setItem('user', JSON.stringify({ id: 1, name: 'Test' }))
        win.sessionStorage.setItem('token', 'session-token')
      })
    })

    cy.visit('https://example.cypress.io')

    cy.window().its('localStorage').invoke('getItem', 'user').should('exist')
    cy.window().its('sessionStorage').invoke('getItem', 'token').should('exist')
  })

  it('demonstrates conditional session validation', () => {
    cy.session(
      'conditional-session',
      () => {
        cy.visit('https://example.cypress.io')
        cy.setCookie('expires_at', String(Date.now() + 3600000))
      },
      {
        validate() {
          cy.getCookie('expires_at').should('exist').then((cookie) => {
            const expiresAt = parseInt(cookie.value)
            const now = Date.now()

            if (now > expiresAt) {
              // Session expired, throw to trigger re-setup
              throw new Error('Session expired')
            }
          })
        }
      }
    )

    cy.visit('https://example.cypress.io')
  })

  it('demonstrates session with API token', () => {
    const getAuthToken = () => {
      return cy.request({
        method: 'POST',
        url: 'https://jsonplaceholder.typicode.com/posts',
        body: { username: 'test', password: 'password' }
      }).then((response) => {
        // In a real app, you'd extract the token from response
        return 'fake-jwt-token-123'
      })
    }

    cy.session('api-token-session', () => {
      getAuthToken().then((token) => {
        cy.setCookie('auth_token', token)
        cy.window().then((win) => {
          win.localStorage.setItem('token', token)
        })
      })
    })

    cy.visit('https://example.cypress.io')
    cy.getCookie('auth_token').should('exist')
  })

  it('shows session with multiple validation steps', () => {
    cy.session(
      'multi-validation',
      () => {
        cy.visit('https://example.cypress.io')
        cy.setCookie('step1', 'complete')
        cy.setCookie('step2', 'complete')
        cy.setCookie('step3', 'complete')
      },
      {
        validate() {
          // Multiple validation checks
          cy.getCookie('step1').should('have.property', 'value', 'complete')
          cy.getCookie('step2').should('have.property', 'value', 'complete')
          cy.getCookie('step3').should('have.property', 'value', 'complete')

          // Could also validate via API
          // cy.request('/api/session/validate').its('status').should('eq', 200)
        }
      }
    )

    cy.visit('https://example.cypress.io')
  })

  it('demonstrates session with dynamic data', () => {
    const userData = {
      id: Math.floor(Math.random() * 1000),
      username: 'dynamic-user',
      timestamp: Date.now()
    }

    cy.session(['user', userData.id], () => {
      cy.visit('https://example.cypress.io')
      cy.setCookie('user_id', String(userData.id))
      cy.window().then((win) => {
        win.localStorage.setItem('user_data', JSON.stringify(userData))
      })
    })

    cy.visit('https://example.cypress.io')
    cy.getCookie('user_id').should('exist')
  })
})

describe('Session Best Practices', () => {
  it('demonstrates proper session isolation', () => {
    // Each session should be isolated by unique identifier
    const sessions = ['admin', 'user', 'guest']

    sessions.forEach((role) => {
      cy.session(`${role}-session`, () => {
        cy.visit('https://example.cypress.io')
        cy.setCookie('role', role)
        cy.setCookie('session_id', `${role}-${Date.now()}`)
      })
    })

    // Test with specific role
    cy.session('admin-session')
    cy.visit('https://example.cypress.io')
    cy.getCookie('role').should('have.property', 'value', 'admin')
  })

  it('shows session with cleanup', () => {
    cy.session(
      'cleanup-session',
      () => {
        // Setup
        cy.visit('https://example.cypress.io')
        cy.setCookie('needs-cleanup', 'true')
      },
      {
        validate() {
          cy.getCookie('needs-cleanup').should('exist')
        }
      }
    )

    // Your test code
    cy.visit('https://example.cypress.io')

    // Cleanup happens automatically between tests
  })

  it('demonstrates session with error handling', () => {
    cy.session('error-handling', () => {
      cy.visit('https://example.cypress.io')

      // Simulate error-prone operation
      cy.setCookie('status', 'initialized').then(() => {
        // Error handling in setup
        cy.log('Session initialized successfully')
      })
    }, {
      validate() {
        // Validation with error handling
        cy.getCookie('status')
          .should('exist')
          .and('have.property', 'value', 'initialized')
      }
    })

    cy.visit('https://example.cypress.io')
  })
})
