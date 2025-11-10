class MainNavigation {
  getShopMenu = () => cy.get('ul.navbar-nav');
  getLogoMenu = () => cy.get('img[src*="/logo.png"]');
  getUserLogged = () => cy.get('[class="nav navbar-nav"] b');

  clickHome() {
    this.getShopMenu().contains('a', 'Home').click();
    return this;
  }

  clickProducts() {
    this.getShopMenu().contains('a', 'Products').click();
    return this;
  }

  clickCart() {
    this.getShopMenu().contains('a', 'Cart').click();
    return this;
  }

  clickSignupLogin() {
    this.getShopMenu().contains('a', 'Signup / Login').click();
    return this;
  }

  clickLogin() {
    this.getShopMenu().contains('a', 'Login').click();
    return this;
  }
  clickDeleteAccount() {
    this.getShopMenu().contains('a', 'Delete Account').click();
    return this;
  }

  clickTestCases() {
    this.getShopMenu().contains('a', 'Test Cases').click();
    return this;
  }

  clickAPITesting() {
    this.getShopMenu().contains('a', 'API Testing').click();
    return this;
  }

  clickVideoTutorials() {
    this.getShopMenu().contains('a', ' Video Tutorials').click();
    return this;
  }

  clickContactUs() {
    this.getShopMenu().contains('a', ' Contact us').click();
    return this;
  }

  verifyUserLoggedVisible(userData) {
    this.getUserLogged().should('contain.text', `${userData.username}`);
    return this;
  }
}

class Logout {
  getAccountlogout = () => cy.get('a[href="/logout"]');

  clickAccountlogout() {
    this.getAccountlogout().click();
    return this;
  }
}

class Delete {
  getDeletedAccount = () => cy.get('a[href="/delete_account"]');
  getAccountDeletedMessage = () => cy.get('h2[class="title text-center"]');
  getContinueButton = () => cy.get('a[data-qa="continue-button"]');

  clickDeletedAccount() {
    this.getDeletedAccount().click();
    return this;
  }

  clickContinueButton() {
    this.getContinueButton().click();
    return this;
  }

  verifyDeletedAccountMessage() {
    this.getAccountDeletedMessage().should('be.visible');
    this.getAccountDeletedMessage().find('b').should('have.text', 'Account Deleted!');
    return this;
  }
}

class TestCases {
  getUrl = () => cy.url().should('include', '/test_cases');

  verifyUrl() {
    this.getUrl();
    return this;
  }
}

class HeaderMenu {
  constructor() {
    this.mainNavigation = new MainNavigation();
    this.logout = new Logout();
    this.delete = new Delete();
    this.testCases = new TestCases();
  }

  deleteAccount() {
    this.mainNavigation.clickDeleteAccount();
    this.delete.verifyDeletedAccountMessage();
    this.delete.clickContinueButton();
    return this;
  }
}

export default HeaderMenu;
