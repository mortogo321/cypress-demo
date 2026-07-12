# Cypress Modern Features Demo

A Cypress test-suite demo showcasing modern end-to-end testing patterns: selector strategy, API testing, network interception/mocking, and session-based authentication caching.

## What it demonstrates

- Idiomatic Cypress command chaining, retry-ability, and assertion patterns
- API testing with `cy.request()` independent of the UI
- Network mocking and request/response modification with `cy.intercept()`
- Session caching and restoration across specs with `cy.session()`
- Reusable custom commands and fixture-driven test data

## What's inside

- `cypress/e2e/01-modern-commands.cy.js` — selectors, chaining, `.within()`, `.should()`/`.then()`, aliasing, `cy.wrap()`/`cy.invoke()`/`cy.its()`
- `cypress/e2e/02-api-testing.cy.js` — GET/POST/PUT/PATCH/DELETE via `cy.request()`, fixture-backed assertions, chained requests
- `cypress/e2e/03-network-intercepts.cy.js` — `cy.intercept()` mocking (fixture and inline), error/delay simulation, wildcard/regex matching, GraphQL mocking
- `cypress/e2e/04-sessions.cy.js` — `cy.session()` caching, multi-user sessions, localStorage/sessionStorage handling, token-based auth
- `cypress/support/commands.js` — custom commands: `login`, `loginViaOAuth`, `mockApiResponse`, `selectFromDropdown`, `dragTo`, `getByTestId`, `checkA11y`, `waitForNetworkIdle`
- `cypress/fixtures/` — sample user and API response data used across specs

Tests run against the public `https://example.cypress.io` demo site, so the suite works out of the box with no backend to stand up.

## Tech stack

Cypress, Node.js, pnpm

## Quickstart

```bash
pnpm install

# Interactive Test Runner
pnpm cy:open

# Headless run
pnpm cy:run

# Headless run in Chrome
pnpm cy:run:chrome

# Run a specific spec
pnpm cy:run --spec "cypress/e2e/01-modern-commands.cy.js"
```

## Configuration

`cypress.config.js` sets a fixed viewport, enables video/screenshot capture on failure, configures retries for CI runs, and defines a Node `task` for logging from within tests. A component-testing block (React + Vite) is present but no component specs are included yet.

## License

MIT
