class ContactUs {
  getButton = () => cy.get('.col-sm-12 .title.text-center');
  getFieldtName = () => cy.get('[class="form-group col-md-6"] [data-qa="name"]');
  getFieldEmail = () => cy.get('[class="form-group col-md-6"] [data-qa="email"]');
  getFieldSubject = () => cy.get('[class="form-group col-md-12"] [data-qa="subject"]');
  getFieldMessage = () => cy.get('[class="form-group col-md-12"] [data-qa="message"]');
  getUploadFile = () => cy.get('[class="form-group col-md-12"] [name="upload_file"]');
  getButtonSubmit = () => cy.get('[data-qa="submit-button"]');
  getUploadFile = () => cy.get('[class="form-group col-md-12"] [name="upload_file"]');
  getFormSubmission = () => cy.get('.status.alert.alert-success', { timeout: 30000 });
  getButtonHome = () => cy.get('[class="btn btn-success"]');

  fillName() {
    this.getFieldtName().clear().type('testName');
    return this;
  }
  fillEmail() {
    this.getFieldEmail().clear().type('test@email.ru');
    return this;
  }
  fillSubject() {
    this.getFieldSubject().clear().type('testSubject');
    return this;
  }
  fillMessage() {
    this.getFieldMessage().clear().type('testMessage');
    return this;
  }

  clickButtonSubmit() {
    this.getButtonSubmit().click();
    return this;
  }

  executeUploadFile() {
    this.getUploadFile().selectFile('cypress/support/test_file.txt', { force: true });
    return this;
  }

  clickButtonHome() {
    this.getButtonHome().click();
    return this;
  }

  verifyButtonText() {
    this.getButton().should('be.visible');
    this.getButton().should('contain', `Contact `);
    return this;
  }

  fillOutFeedback() {
    return this.fillName()
      .fillEmail()
      .fillSubject()
      .fillMessage()
      .executeUploadFile()
      .clickButtonSubmit();
  }

  verifyFormSubmission() {
    this.getFormSubmission().should('be.visible');
    this.getFormSubmission().should(
      'have.text',
      'Success! Your details have been submitted successfully.'
    );
    return this;
  }
}

export default ContactUs;
