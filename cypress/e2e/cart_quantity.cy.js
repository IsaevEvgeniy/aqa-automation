import CartPage from '../pageObjects/CartPage';
import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import ProductPage from '../pageObjects/ProductPage';
import { productNumber } from '../support/constans';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_13 | Cart Quantity Management', () => {
  it('TC_05.002.01 | Shopping Cart > Manage Quantities > Verify Product Quantities in Cart', () => {
    const cartPage = new CartPage();
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const productPage = new ProductPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickProducts();
    productPage.product.lookProductNumber(productNumber[5]);
    productPage.characteristics.increaseQuantity(4);
    productPage.characteristics.clickAddToCart();
    productPage.product.clickButtonBanner();
    headerMenu.mainNavigation.clickCart();
    cartPage.product.checkQuantities(4);
  });
});

// Проверка количества товара в корзине
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите «Просмотреть продукт» для любого продукта на главной странице.
// 5. Убедитесь, что информация о продукте открыта.
// 6. Увеличьте количество до 4.
// 7. Нажмите кнопку «Добавить в корзину».
// 8. Нажмите кнопку «Просмотреть корзину».
// 9. Убедитесь, что товар отображается на странице корзины с точным количеством.
