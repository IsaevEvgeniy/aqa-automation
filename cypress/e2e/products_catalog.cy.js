import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import ProductPage from '../pageObjects/ProductPage';
import { productNumber } from '../support/constans';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_08 | Products Browsing', () => {
  it('TC_03.001.01 | Product Catalog > Browse Products > Verify Products Display and Details', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const productPage = new ProductPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickProducts();
    productPage.product.verifyAllProduct();
    productPage.product.lookProductNumber(productNumber[0]);
    productPage.characteristics.verifyProductCharacteristics();
  });
});

// Проверка всех продуктов и страницы сведений о продукте
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Продукты».
// 5. Убедитесь, что пользователь успешно перешел на страницу ВСЕ ТОВАРЫ.
// 6. Список товаров виден.
// 7. Нажмите «Просмотреть продукт» для первого продукта.
// 8. Пользователь перенаправляется на страницу с подробной информацией о продукте.
// 9. Убедитесь, что отображаются подробные сведения: название продукта, категория, цена, наличие, состояние, бренд.
