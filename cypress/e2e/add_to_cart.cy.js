import CartPage from '../pageObjects/CartPage';
import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import ProductPage from '../pageObjects/ProductPage';
import { productNumber } from '../support/constans';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_12 | Add Products to Cart', () => {
  it('TC_05.001.01 | Shopping Cart > Add Products > Verify Multiple Products Added to Cart', () => {
    const cartPage = new CartPage();
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const productPage = new ProductPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickProducts();
    productPage.product.addToCart(productNumber[0]);
    productPage.product.clickButtonBanner();
    productPage.product.addToCart(productNumber[1]);
    productPage.product.clickButtonBanner();
    headerMenu.mainNavigation.clickCart();
    cartPage.product.quantityProducts(2);
    cartPage.product.checkPrices().checkQuantities(1).checkTotals();
  });
});

// Добавление товаров в корзину
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Продукты».
// 5. Наведите курсор на первый товар и нажмите «Добавить в корзину».
// 6. Нажмите кнопку «Продолжить покупки».
// 7. Наведите курсор на второй товар и нажмите «Добавить в корзину».
// 8. Нажмите кнопку «Просмотреть корзину».
// 9. Убедитесь, что оба товара добавлены в корзину.
// 10. Проверьте цены, количество и общую стоимость.
