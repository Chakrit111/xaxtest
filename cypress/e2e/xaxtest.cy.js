import { loginPage } from '../page/loginPage';

describe('Login Test', () => {
  it('should login successfully and redirect to dashboard', () => {

    // 1. Setup: Start by visiting the login page
    cy.visit(Cypress.env('baseUrl') + '/login');

    // 2. Action: Locate the username input field and type the username
    cy.get(loginPage.usernameInput).type(Cypress.env('username'));

    // 3. Action: Locate the password input field and type the password
    cy.get(loginPage.passwordInput).type(Cypress.env('password'));

    // 4. Action: Click the login button to submit the form
    cy.get(loginPage.loginButton).click();

    // 5. Assertion: Verify that the welcome message is visible confirming successful login
    cy.get(loginPage.welcomeMessage)
      .should('be.visible')
      .and('contain', 'Welcome Mr.John');

    // 6. Assertion: Check that the URL has changed to the dashboard page
    cy.url().should('include', '/dashboard');
  });
});