/// <reference types="cypress" />

/**
 * Demo: API Testing with Cypress
 *
 * This test showcases:
 * - cy.request() for API testing
 * - Request/response validation
 * - Working with JSON responses
 * - API test patterns
 * - Using fixtures for test data
 */

describe('API Testing Demo', () => {
  const apiUrl = 'https://jsonplaceholder.typicode.com'

  it('makes a simple GET request', () => {
    cy.request(`${apiUrl}/users/1`)
      .its('status')
      .should('equal', 200)
  })

  it('validates response structure and data', () => {
    cy.request('GET', `${apiUrl}/users/1`)
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id', 1)
        expect(response.body).to.have.property('name')
        expect(response.body).to.have.property('email')
        expect(response.body.email).to.match(/\S+@\S+\.\S+/)
      })
  })

  it('demonstrates cy.request() with options', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/posts`,
      qs: {
        userId: 1
      },
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.be.an('array')
      expect(response.body).to.have.length.greaterThan(0)

      // Validate that all posts belong to userId 1
      response.body.forEach(post => {
        expect(post.userId).to.eq(1)
      })
    })
  })

  it('makes a POST request', () => {
    const newPost = {
      title: 'Test Post',
      body: 'This is a test post created via Cypress',
      userId: 1
    }

    cy.request('POST', `${apiUrl}/posts`, newPost)
      .then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('id')
        expect(response.body.title).to.eq(newPost.title)
        expect(response.body.body).to.eq(newPost.body)
        expect(response.body.userId).to.eq(newPost.userId)
      })
  })

  it('makes a PUT request to update data', () => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    }

    cy.request('PUT', `${apiUrl}/posts/1`, updatedPost)
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.title).to.eq(updatedPost.title)
        expect(response.body.body).to.eq(updatedPost.body)
      })
  })

  it('makes a PATCH request for partial updates', () => {
    cy.request('PATCH', `${apiUrl}/posts/1`, { title: 'Patched Title' })
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.title).to.eq('Patched Title')
      })
  })

  it('makes a DELETE request', () => {
    cy.request('DELETE', `${apiUrl}/posts/1`)
      .its('status')
      .should('eq', 200)
  })

  it('uses fixture data for API requests', () => {
    cy.fixture('users').then((userData) => {
      // Use fixture data in your API request
      const user = userData.validUser

      cy.log(`Testing with user: ${user.username}`)

      // Simulate creating a user
      cy.request('POST', `${apiUrl}/users`, {
        name: user.username,
        email: user.email
      }).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('id')
      })
    })
  })

  it('chains multiple API requests', () => {
    // Get a user, then get their posts
    cy.request(`${apiUrl}/users/1`)
      .its('body.id')
      .then((userId) => {
        cy.request(`${apiUrl}/posts?userId=${userId}`)
          .its('body')
          .should('be.an', 'array')
          .and('have.length.greaterThan', 0)
      })
  })

  it('validates response headers', () => {
    cy.request(`${apiUrl}/users/1`)
      .then((response) => {
        expect(response.headers).to.have.property('content-type')
        expect(response.headers['content-type']).to.include('application/json')
      })
  })

  it('handles API errors gracefully', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/users/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404)
    })
  })

  it('uses aliases with API requests', () => {
    cy.request(`${apiUrl}/users/1`).as('getUser')

    cy.get('@getUser')
      .its('body')
      .should('have.property', 'name')

    cy.get('@getUser')
      .its('status')
      .should('eq', 200)
  })

  it('validates nested JSON structures', () => {
    cy.request(`${apiUrl}/users/1`)
      .its('body')
      .should('have.nested.property', 'address.city')
      .and('be.a', 'string')
  })

  it('performs complex data validation', () => {
    cy.request(`${apiUrl}/users`)
      .then((response) => {
        const users = response.body

        // Validate array of users
        expect(users).to.be.an('array')
        expect(users.length).to.be.greaterThan(5)

        // Validate each user has required fields
        users.forEach(user => {
          expect(user).to.have.all.keys(
            'id', 'name', 'username', 'email',
            'address', 'phone', 'website', 'company'
          )
        })

        // Find specific user
        const specificUser = users.find(u => u.id === 1)
        expect(specificUser).to.exist
        expect(specificUser.email).to.be.a('string')
      })
  })
})
