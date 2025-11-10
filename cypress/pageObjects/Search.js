class Search {
  getSale = () => cy.get('img#sale_image');
  getSearchProduct = () => cy.get('.container #search_product');
  getButtonSearchProduct = () => cy.get('button[id="submit_search"]');

  searchProduct() {
    this.getSearchProduct().type('polo');
    this.getButtonSearchProduct().click();
    return this;
  }
}

export default Search;
