class Product {
  getAllProduct = () => cy.get('[class="title text-center"]');
  getProductLink = (productNumber) => cy.get(`[href="/product_details/${productNumber}"]`);
  getSearchedProducts = () => cy.get('[class="features_items"]');
  getaddToCart = (productNumber) => cy.get(`[data-product-id=${productNumber}]:visible`);
  getBanner = () => cy.get('[class="btn btn-success close-modal btn-block"]');

  lookProductNumber(productNumber) {
    return this.getProductLink(productNumber).click();
  }

  addToCart(productNumber) {
    return this.getaddToCart(productNumber).click();
  }

  clickButtonBanner() {
    return this.getBanner().click();
  }

  verifyAllProduct() {
    return this.getAllProduct().should('be.visible').and('have.text', 'All Products');
  }

  verifySearchedProducts() {
    return this.getSearchedProducts().should('be.visible');
  }
}

class Characteristics {
  getСharacteristics = () => cy.get('.product-information, .col-sm-7');
  getQuantity = () => cy.get('#quantity');
  getAddToCartButton = () => cy.get('button[class="btn btn-default cart"]');

  nameProduct() {
    this.getСharacteristics().should('contain', 'Blue Top');
    return this;
  }

  category() {
    this.getСharacteristics().should('contain', 'Women > Tops');
    return this;
  }

  price() {
    this.getСharacteristics().should('contain', 'Rs. 500');
    return this;
  }

  availability() {
    this.getСharacteristics().should('contain', 'In Stock');
    return this;
  }

  condition() {
    this.getСharacteristics().should('contain', 'New');
    return this;
  }

  brand() {
    this.getСharacteristics().should('contain', 'Polo');
    return this;
  }

  increaseQuantity(counter) {
    return this.getQuantity().clear().type(counter.toString());
  }

  clickAddToCart() {
    return this.getAddToCartButton().click();
  }

  verifyProductCharacteristics() {
    this.nameProduct().category().price().availability().condition().brand();
    return this;
  }
}

class ProductPage {
  constructor() {
    this.product = new Product();
    this.characteristics = new Characteristics();
  }
}

export default ProductPage;
