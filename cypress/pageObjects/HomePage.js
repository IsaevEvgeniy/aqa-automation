import { siteUrl } from '../support/constans';

class HomePage {
  getCarouselSlide = () => cy.get('.col-sm-12 .carousel-inner');
  getUrl = () => cy.url().should('eq', siteUrl);

  verifyCarouselSlideVisible() {
    this.getCarouselSlide().should('be.visible');
  }

  verifyUrl() {
    this.getUrl();
    return this;
  }
}

export default HomePage;
