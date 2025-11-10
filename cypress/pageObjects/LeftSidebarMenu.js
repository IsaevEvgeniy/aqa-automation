class LeftSidebarMenu {
  getCategoryProducts = () => cy.get('.col-sm-3 #accordian');

  getWomenCategory = () => this.getCategoryProducts().contains('a', 'Women');
  getWomenDress = () => this.getWomenCategory().contains('a', 'Dress');
  getWomenTops = () => this.getWomenCategory().contains('a', 'Tops');
  getWomenSaree = () => this.getWomenCategory().contains('a', 'Saree');

  getMenCategory = () => this.getCategoryProducts().contains('a', 'Men');
  getMenTshirts = () => this.getMenCategory().contains('a', 'Tshirts');
  getMenJeans = () => this.getMenCategory().contains('a', 'Jeans');

  getKidsCategory = () => this.getCategoryProducts().contains('a', 'Kids');
  getKidsDress = () => this.getKidsCategory().contains('a', 'Dress');
  getKidsTopsShirts = () => this.getKidsCategory().contains('a', 'Tops & Shirts');

  clickWomenCategory() {
    this.getWomenCategory().click();
    return this;
  }

  clickWomenDress() {
    this.getWomenCategory().click();
    this.getWomenDress().click();
    return this;
  }

  clickWomenTops() {
    this.getWomenCategory().click();
    this.getWomenTops().click();
    return this;
  }

  clickWomenSaree() {
    this.getWomenCategory().click();
    this.getWomenSaree().click();
    return this;
  }

  clickMenCategory() {
    this.getMenCategory().click();
    return this;
  }

  clickMenTshirts() {
    this.getMenCategory().click();
    this.getMenTshirts().click();
    return this;
  }

  clickMenJeans() {
    this.getMenCategory().click();
    this.getMenJeans().click();
    return this;
  }

  clickKidsTopsShirts() {
    this.getKidsCategory().click();
    this.getKidsTopsShirts().click();
    return this;
  }

  clickKidsDress() {
    this.getKidsCategory().click();
    this.getKidsDress().click();
    return this;
  }

  clickKidsSarees() {
    this.getKidsCategory().click();
    this.getKidsSarees().click();
    return this;
  }
}

export default LeftSidebarMenu;
