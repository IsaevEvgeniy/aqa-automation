class Product {
  getProducts = () => cy.get('[class*="cart_product"]');
  getDescription = () => cy.get('class="cart_description"');
  getPrice = () => cy.get('[class="cart_price"]');
  getQuantity = () => cy.get('[class="disabled"]');
  getTotal = () => cy.get('[class="cart_total"]');
  proceedToOrder = () => cy.get('a[class="btn btn-default check_out"]');

  quantityProducts(сount) {
    this.getProducts().should('have.length', сount);
    return this;
  }

  checkPrices() {
    this.getPrice().each(($price) => {
      cy.wrap($price).should('be.visible').and('not.be.empty');
    });
    return this;
  }

  checkQuantities(сount) {
    this.getQuantity().each(($quantity) => {
      cy.wrap($quantity).should('be.visible').and('contain', сount);
    });
    return this;
  }

  checkTotals() {
    this.getTotal().each(($total) => {
      cy.wrap($total).should('be.visible').and('not.be.empty');
    });
    return this;
  }

  proceedToCheckout() {
    return this.proceedToOrder().click();
  }
}

class Order {
  getAddressDelivery = () => cy.get('#address_delivery');
  getCartInfo = () => cy.get('#cart_info');
  getCommentField = () => cy.get('[class="form-control"]');
  getButton = () => cy.get('[href="/payment"]');

  visibleverifyAddressDelivery() {
    return this.getAddressDelivery().should('be.visible');
  }
  visibleverifyCartInfo() {
    return this.getCartInfo().should('be.visible');
  }
  addComment() {
    return this.getCommentField().type('Test Comment');
  }
  clickButton() {
    return this.getButton().click();
  }
}

class Payment {
  getNameCart = () => cy.get('[class="form-control"]');
  getNumberCart = () => cy.get('[name="card_number"]');
  getCartCVC = () => cy.get('[name="cvc"]');
  getMonthCart = () => cy.get('[class="form-control card-expiry-month"]');
  getYearCart = () => cy.get('[name="expiry_year"]');
  getButton = () => cy.get('[class="form-control btn btn-primary submit-button"]');
  getMessage = () => cy.get('[style="font-size: 20px; font-family: garamond;"]');

  enterData({ nameCart, numberCart, cartCVC, monthCart, yearCart }) {
    this.getNameCart().type(nameCart);
    this.getNumberCart().type(numberCart);
    this.getCartCVC().type(cartCVC);
    this.getMonthCart().type(monthCart);
    this.getYearCart().type(yearCart);
    return this;
  }

  clickButton() {
    return this.getButton().click();
  }

  visibleMessage() {
    this.getMessage().should('be.visible');
    this.getMessage().should('have.text', 'Congratulations! Your order has been confirmed!');
    return this;
  }
}

class CartPage {
  constructor() {
    this.product = new Product();
    this.order = new Order();
    this.payment = new Payment();
  }
}

export default CartPage;
