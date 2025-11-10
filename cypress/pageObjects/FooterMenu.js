class Subscription {
  getText = () => cy.get('.single-widget h2');
  getEmail = () => cy.get('#susbscribe_email');
  getButton = () => cy.get('#subscribe');
  getMessage = () => cy.get('[class="alert-success alert"]');

  fillEmail() {
    return this.getEmail().type('testtest@email.ru');
  }

  clickButton() {
    return this.getButton().click();
  }

  verifyText() {
    return this.getText().should('be.visible').and('have.text', 'Subscription');
  }

  verifyMessage() {
    return this.getMessage()
      .should('be.visible')
      .and('have.text', 'You have been successfully subscribed!');
  }
}

class ScrollUp {
  get;
}

class Container {
  get;
}

class FooterMenu {
  constructor() {
    this.subscription = new Subscription();
    this.scrollUp = new ScrollUp();
    this.container = new Container();
  }
}

export default FooterMenu;
