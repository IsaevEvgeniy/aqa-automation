import { randomCountry } from '../support/constans';

class Signup {
  getSignupForm = () => cy.get('.signup-form');
  getSignupName = () => cy.get('input[data-qa="signup-name"]');
  getSignupEmail = () => cy.get('input[data-qa="signup-email"]');
  getSignupButton = () => cy.get('button[data-qa="signup-button"]');

  getSinupPassword = () => cy.get('input[data-qa="password"]', { timeout: 3500 });
  getSignupDays = () => cy.get('#days');
  getSignupMouths = () => cy.get('#months');
  getSignupYears = () => cy.get('#years');
  getNewsLetter = () => cy.get('#newsletter');
  getSpecialOffers = () => cy.get('#optin');
  getFirstName = () => cy.get('#first_name');
  getLastName = () => cy.get('#last_name');
  getCompany = () => cy.get('#company');
  getAddress1 = () => cy.get('#address1');
  getAddress2 = () => cy.get('#address2');
  getCountry = () => cy.get('#country').select(randomCountry);
  getState = () => cy.get('#state');
  getCity = () => cy.get('#city');
  getZipcode = () => cy.get('#zipcode');
  getMobileNumber = () => cy.get('#mobile_number');
  getCreateAccountButton = () => cy.get("button[data-qa='create-account']");
  getAccountCreated = () => cy.get('h2[class="title text-center"]');
  getContinueButton = () => cy.get('a[data-qa="continue-button"]');
  getErrorMessage = () => cy.get('form[action="/signup"] > p');

  fillSignupName(userData) {
    this.getSignupName().type(userData.username);
    return this;
  }

  fillSignupEmail(userData) {
    this.getSignupEmail().type(userData.email);
    return this;
  }

  clickSignupButton() {
    this.getSignupButton().click();
    return this;
  }

  fillSignupPassword(userData) {
    this.getSinupPassword().type(userData.password);
    return this;
  }

  fillSignupDay(userData) {
    this.getSignupDays().type(userData.dayOfBirth);
    return this;
  }

  fillSignupMouths(userData) {
    this.getSignupMouths().type(userData.monthOfBirth);
    return this;
  }
  fillSignupYears(userData) {
    this.getSignupYears().type(userData.yearOfBirth);
    return this;
  }

  clickNewsLetter() {
    this.getNewsLetter().click();
    return this;
  }

  clickSpecialOffers() {
    this.getSpecialOffers().click();
    return this;
  }

  fillFirstName(userData) {
    this.getFirstName().type(userData.firstName);
    return this;
  }

  fillLastName(userData) {
    this.getLastName().type(userData.lastName);
    return this;
  }

  fillCompony(userData) {
    this.getCompany().type(userData.company);
    return this;
  }
  //
  fillAddress1(userData) {
    this.getAddress1().type(userData.address);
    return this;
  }
  fillAddress2(userData) {
    this.getAddress2().type(userData.address2);
    return this;
  }
  fillState(userData) {
    this.getState().type(userData.state);
    return this;
  }
  fillCity(userData) {
    this.getCity().type(userData.city);
    return this;
  }
  fillZipcode(userData) {
    this.getZipcode().type(userData.zipcode);
    return this;
  }

  fillMobileNumber(userData) {
    this.getMobileNumber().type(userData.mobileNumber);
    return this;
  }

  clickCreateAccountButton() {
    this.getCreateAccountButton().click();
    return this;
  }

  clickContinueButton() {
    this.getContinueButton().click();
    return this;
  }

  creatingNewAccount(userData) {
    this.fillSignupName(userData)
      .fillSignupEmail(userData)
      .clickSignupButton()
      .fillSignupPassword(userData)
      .fillSignupDay(userData)
      .fillSignupMouths(userData)
      .fillSignupYears(userData)
      .clickNewsLetter()
      .fillFirstName(userData)
      .fillLastName(userData)
      .fillCompony(userData)
      .fillAddress1(userData)
      .fillAddress2(userData)
      .fillState(userData)
      .fillCity(userData)
      .fillZipcode(userData)
      .fillMobileNumber(userData)
      .clickCreateAccountButton()
      .verifyAccountCreatedVisible()
      .clickContinueButton();
  }

  registrationExistingEmail(userData) {
    this.fillSignupName(userData).fillSignupEmail(userData).clickSignupButton();
    return this;
  }

  verifySignupFormVisible() {
    this.getSignupForm().should('be.visible');
    this.getSignupForm().find('h2').should('have.text', 'New User Signup!');
    return this;
  }

  verifyAccountCreatedVisible() {
    this.getAccountCreated().should('be.visible');
    this.getAccountCreated().find('b').should('have.text', 'Account Created!');
    return this;
  }
  checkingErrorMessage() {
    this.getErrorMessage().should('be.visible');
    this.getErrorMessage().should('have.text', 'Email Address already exist!');
    return this;
  }
}

export default Signup;
