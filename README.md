# Cypress Modern Features Demo

A comprehensive demonstration project showcasing the latest features and best practices in Cypress testing.

## Features Demonstrated

### 1. Modern Commands and Selectors (01-modern-commands.cy.js)
- Data attribute selectors for reliable element targeting
- Command chaining and assertions
- `.within()` for scoped queries
- `.should()` with callbacks for complex assertions
- Automatic waiting and retry-ability
- `.then()` vs `.should()` patterns
- `cy.wrap()` for working with objects
- `cy.invoke()` and `cy.its()` for property access
- Element aliasing with `.as()`
- Debugging with `cy.log()`
- Multiple element handling with `.each()`

### 2. API Testing (02-api-testing.cy.js)
- `cy.request()` for comprehensive API testing
- GET, POST, PUT, PATCH, DELETE request methods
- Request/response validation
- Working with JSON structures
- Using fixtures for test data
- Chaining multiple API requests
- Header and status code validation
- Error handling
- Complex data validation patterns

### 3. Network Intercepts (03-network-intercepts.cy.js)
- `cy.intercept()` for powerful network request interception
- Mocking API responses with fixtures
- Inline response mocking
- Request and response modification
- Network error simulation
- Network delay simulation
- Pattern matching with wildcards and regex
- Request validation and conditional responses
- GraphQL request mocking
- Request throttling
- Sequential and conditional mocking patterns
- Authentication flow simulation

### 4. Session Management (04-sessions.cy.js)
- `cy.session()` for caching user sessions
- Session validation and restoration
- Performance optimization through session caching
- Cross-spec session persistence
- Multiple user session management
- localStorage and sessionStorage handling
- API token-based authentication
- Conditional validation
- Session isolation and cleanup
- Error handling in sessions

## Project Structure

```
cypress/
├── e2e/
│   ├── 01-modern-commands.cy.js    # Modern Cypress commands demo
│   ├── 02-api-testing.cy.js        # API testing patterns
│   ├── 03-network-intercepts.cy.js # Network interception demo
│   └── 04-sessions.cy.js           # Session management demo
├── fixtures/
│   ├── users.json                  # User test data
│   └── api-response.json           # Mock API responses
├── support/
│   ├── commands.js                 # Custom commands
│   └── e2e.js                      # Support file configuration
└── cypress.config.js               # Cypress configuration
```

## Getting Started

### Installation

```bash
# Install dependencies using pnpm
pnpm install

# Or using npm
npm install
```

### Running Tests

```bash
# Open Cypress Test Runner (interactive mode)
pnpm cy:open

# Run all tests headlessly
pnpm cy:run

# Run tests in Chrome
pnpm cy:run:chrome

# Run tests in headed mode
pnpm cy:run:headed
```

## Configuration Features

The `cypress.config.js` includes modern Cypress features:

- **Experimental Studio**: Visual test authoring
- **Run All Specs**: Execute multiple spec files together
- **Retry Configuration**: Automatic test retries on failure
- **Custom Tasks**: Node event listeners for extended functionality
- **Component Testing**: Ready for component-level testing
- **Video Recording**: Automatic video capture on test runs
- **Screenshots**: Captures on test failures

## Custom Commands

The project includes several custom commands in `cypress/support/commands.js`:

### Session-based Login
```javascript
cy.login('username', 'password')
```

### Cross-origin Authentication
```javascript
cy.loginViaOAuth('google')
```

### API Mocking
```javascript
cy.mockApiResponse('/api/users', 'users.json', 'getUsers')
```

### Dropdown Selection
```javascript
cy.selectFromDropdown('[data-test="dropdown"]', 'Option Text')
```

### Drag and Drop
```javascript
cy.get('[data-test="item"]').dragTo('[data-test="target"]')
```

### Test ID Query (Cypress 12+)
```javascript
cy.getByTestId('submit-button')
```

### Accessibility Check
```javascript
cy.checkA11y('[data-test="form"]')
```

### Network Idle Wait
```javascript
cy.waitForNetworkIdle(2000)
```

## Best Practices Demonstrated

1. **Selector Strategy**: Using `data-test` attributes for stable selectors
2. **API First**: Testing APIs independently before UI integration
3. **Network Control**: Mocking external dependencies for reliable tests
4. **Session Caching**: Optimizing test performance with `cy.session()`
5. **Fixture Usage**: Reusable test data management
6. **Custom Commands**: Encapsulating common patterns
7. **Proper Waiting**: Using Cypress's built-in retry-ability
8. **Assertion Patterns**: Combining multiple assertions effectively
9. **Error Handling**: Graceful handling of edge cases
10. **Test Organization**: Clear structure and descriptive names

## Latest Cypress Features Highlighted

### Cypress 13+ Features
- Enhanced `cy.session()` with cross-spec caching
- Improved `cy.intercept()` with more control options
- Better TypeScript support
- Enhanced debugging capabilities
- Faster test execution

### Modern Patterns
- Query commands for better composability
- Session validation for reliable authentication
- Network request modification
- Conditional response mocking
- Advanced error simulation

## Running Specific Test Files

```bash
# Run a specific test file
pnpm cy:run --spec "cypress/e2e/01-modern-commands.cy.js"

# Run tests matching a pattern
pnpm cy:run --spec "cypress/e2e/**/api*.cy.js"
```

## Debugging

```bash
# Open test with browser dev tools
pnpm cy:open

# Run with debugging output
DEBUG=cypress:* pnpm cy:run
```

## CI/CD Integration

This project is ready for CI/CD integration. Example GitHub Actions workflow:

```yaml
name: Cypress Tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: cypress-io/github-action@v5
        with:
          build: pnpm install
          start: pnpm start
```

## Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)
- [Cypress Examples](https://github.com/cypress-io/cypress-example-recipes)

## Roadmap & Future Enhancements

### Planned Features

#### High Priority
- [ ] **TypeScript Support** - Convert all test files to TypeScript with proper type definitions
- [ ] **Component Testing** - Add React/Vue component testing examples
- [ ] **Accessibility Testing** - Integrate cypress-axe for a11y testing (05-accessibility.cy.js)
- [ ] **GitHub Actions CI/CD** - Complete workflow file for automated testing

#### Medium Priority
- [ ] **Cross-Origin Testing** - Demonstrate `cy.origin()` for multi-domain scenarios (06-cross-origin.cy.js)
- [ ] **Visual Regression Testing** - Add screenshot comparison and visual testing (07-visual-testing.cy.js)
- [ ] **File Operations** - File upload/download testing examples (08-file-operations.cy.js)
- [ ] **Real-world Flows** - E-commerce checkout, login/logout, form validation examples
- [ ] **Custom Reporters** - Configure mochawesome and junit reporters
- [ ] **Code Coverage** - Integrate Istanbul/NYC for code coverage reports

#### Low Priority
- [ ] **Docker Integration** - Containerized testing environment
- [ ] **Parallel Execution** - Configuration for running tests in parallel
- [ ] **Percy Integration** - Visual testing with Percy.io
- [ ] **Cucumber/BDD** - Add Gherkin syntax support
- [ ] **Performance Testing** - Lighthouse integration for performance metrics
- [ ] **Database Testing** - Direct database query and validation examples

#### Plugins to Consider
```bash
# Accessibility
pnpm add -D cypress-axe

# File Upload
pnpm add -D cypress-file-upload

# Testing Library
pnpm add -D @testing-library/cypress

# Visual Testing
pnpm add -D @percy/cypress

# Code Coverage
pnpm add -D @cypress/code-coverage

# Cucumber/BDD
pnpm add -D @badeball/cypress-cucumber-preprocessor
```

### Current Status
- ✅ Modern Commands & Selectors
- ✅ API Testing Patterns
- ✅ Network Intercepts & Mocking
- ✅ Session Management
- ✅ Custom Commands Library
- ✅ Fixtures & Test Data
- ✅ Configuration Best Practices

## Contributing

Contributions are welcome! If you'd like to implement any features from the roadmap or suggest new ones:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Feel free to pick any item from the roadmap above and contribute!

## License

MIT

## Author

Created as a comprehensive demonstration of Cypress modern testing capabilities.
