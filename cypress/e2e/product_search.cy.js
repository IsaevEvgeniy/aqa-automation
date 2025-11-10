import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import ProductPage from '../pageObjects/ProductPage';
import Search from '../pageObjects/Search';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_09 | Product Search', () => {
  it('TC_03.002.01 | Product Catalog > Search Products > Verify Search Functionality', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const search = new Search();
    const productPage = new ProductPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickProducts();
    productPage.product.verifyAllProduct();
    search.searchProduct();
    productPage.product.verifySearchedProducts();
  });
});

// Поиск продукта
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Продукты».
// 5. Убедитесь, что пользователь успешно перешел на страницу ВСЕ ТОВАРЫ.
// 6. Введите название продукта в поле поиска и нажмите кнопку поиска.
// 7. Убедитесь, что раздел «ПОИСКНУТЫЕ ТОВАРЫ» отображается.
// 8. Убедитесь, что все продукты, соответствующие поиску, видны.
