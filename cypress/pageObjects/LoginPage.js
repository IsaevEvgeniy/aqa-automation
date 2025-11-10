import { invalidEmails, invalidUsernames } from '../support/constans';

class Login {
  getLoginForm = () => cy.get('.login-form');
  getLoginEmail = () => cy.get('input[data-qa="login-email"]');
  getLoginPassword = () => cy.get('input[data-qa="login-password"]');
  getLoginButton = () => cy.get('button[data-qa="login-button"]');
  getMessageError = () => cy.get('[action="/login"] p');
  getUrl = () => cy.url().should('include', '/login');
  getBanner = () => cy.get('.text-center [href="/login"]');

  fillLoginEmail(userData) {
    this.getLoginEmail().type(userData.email);
    return this;
  }

  fillLoginPassword(userData) {
    this.getLoginPassword().type(userData.password);
    return this;
  }

  errorFillingInEmail(userData) {
    this.getLoginEmail().type(userData.email + invalidEmails[0]);
    return this;
  }

  errorFillingInPassword(userData) {
    this.getLoginPassword().type(userData.password + invalidUsernames[2]);
    return this;
  }

  clickLoginButton() {
    this.getLoginButton().click();
    return this;
  }

  accountlogin(userData) {
    this.fillLoginEmail(userData);
    this.fillLoginPassword(userData);
    this.clickLoginButton();
  }

  errorAccountlogin(userData) {
    this.verifyLoginFormVisible();
    this.errorFillingInEmail(userData);
    this.errorFillingInPassword(userData);
    this.clickLoginButton();
  }

  verifyLoginFormVisible() {
    this.getLoginForm().should('be.visible');
    this.getLoginForm().find('h2').should('have.text', 'Login to your account');
    return this;
  }

  verifyMessageError() {
    this.getMessageError().should('be.visible');
    this.getMessageError().should('have.text', 'Your email or password is incorrect!');
  }
  verifyUrl() {
    this.getUrl();
    return this;
  }
  clickBanner() {
    return this.getBanner().click();
  }
}

export default Login;
