# Healthcare Automation Framework

A comprehensive Playwright automation framework designed for healthcare web applications.

## 🏥 Overview

This framework provides end-to-end testing capabilities for healthcare applications including:
- **UI Testing**: Login, patient management, appointments
- **API Testing**: RESTful API endpoints
- **Accessibility Testing**: WCAG compliance validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
npx playwright install
```

### Configuration
1. Copy `.env.example` to `.env`
2. Update environment variables with your test environment URLs and credentials

### Running Tests
```bash
# Run all tests
npm test

# Run specific test suites
npm run test:ui
npm run test:api
npm run test:accessibility

# Run in headed mode
npm run test:headed

# Debug mode
npm run test:debug
```

## 📁 Project Structure

```
healthcare-automation-framework/
├── src/
│   ├── pages/           # Page Object Models
│   └── data/            # Test data
├── tests/
│   ├── ui-tests/        # UI test cases
│   ├── api-tests/       # API test cases
│   ├── accessibility/   # Accessibility tests
│   └── setup/           # Global setup
├── playwright.config.ts # Playwright configuration
└── package.json
```

## 🧪 Test Suites

### UI Tests
- **Authentication**: Login/logout functionality
- **Patient Management**: CRUD operations for patient data
- **Appointments**: Scheduling and management

### API Tests
- **Patient API**: RESTful endpoints for patient operations
- **Authentication**: API security testing

### Accessibility Tests
- **WCAG Compliance**: Automated accessibility scanning
- **Keyboard Navigation**: Tab order and focus management

## 📊 Reporting

- **HTML Reports**: Built-in Playwright HTML reporter
- **Allure Reports**: Comprehensive test reporting with screenshots
- **JSON Reports**: Machine-readable test results

## 🔧 Configuration

Key configuration files:
- `playwright.config.ts`: Main Playwright configuration
- `.env`: Environment variables
- `tsconfig.json`: TypeScript configuration

## 🏗️ Page Object Model

The framework uses the Page Object Model pattern for maintainable and reusable test code:

```typescript
// Example: LoginPage
export class LoginPage {
  constructor(private page: Page) {}
  
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

## 🌐 Cross-Browser Testing

Supports testing across multiple browsers:
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

## 📱 Mobile Testing

Framework supports mobile testing on:
- Chrome Mobile
- Safari Mobile

## 🔐 Security

- Environment-based credential management
- No hardcoded sensitive data
- API key and token handling

## 🚀 CI/CD Integration

Ready for integration with:
- GitHub Actions
- Jenkins
- Azure DevOps
- Other CI/CD platforms

## 📝 Best Practices

1. **Page Objects**: Use page object model for UI elements
2. **Test Data**: Externalize test data in separate files
3. **Environment Config**: Use environment variables for configuration
4. **Assertions**: Use meaningful assertions with clear error messages
5. **Reporting**: Generate comprehensive test reports

## 🤝 Contributing

1. Follow TypeScript coding standards
2. Add appropriate test coverage
3. Update documentation for new features
4. Use meaningful commit messages

## 📄 License

MIT License - see LICENSE file for details