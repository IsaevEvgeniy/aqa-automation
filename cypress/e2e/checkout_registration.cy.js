import CartPage from '../pageObjects/CartPage';
import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import Login from '../pageObjects/LoginPage';
import ProductPage from '../pageObjects/ProductPage';
import Signup from '../pageObjects/SignupPage';
import { productNumber } from '../support/constans';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_14 | Checkout with Registration', () => {
  let testUser;

  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });
  it('TC_06.001.01 | Checkout System > Complete Purchase > Verify Checkout with Registration', () => {
    const cartPage = new CartPage();
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const productPage = new ProductPage();
    const signupPage = new Signup();
    const loginPage = new Login();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickProducts();
    productPage.product.addToCart(productNumber[5]);
    productPage.product.clickButtonBanner();
    headerMenu.mainNavigation.clickCart();
    cartPage.product.proceedToCheckout();
    loginPage.clickBanner();

    signupPage.verifySignupFormVisible();
    signupPage.creatingNewAccount(testUser);
    headerMenu.mainNavigation.verifyUserLoggedVisible(testUser);
    headerMenu.mainNavigation.clickCart();

    cartPage.product.proceedToCheckout();
    cartPage.order.visibleverifyAddressDelivery();
    cartPage.order.visibleverifyCartInfo();
    cartPage.order.addComment();
    cartPage.order.clickButton();
    cartPage.payment.enterData({
      nameCart: 'test',
      numberCart: 'test',
      cartCVC: 123,
      monthCart: 12,
      yearCart: 2023,
    });
    cartPage.payment.clickButton();
    cartPage.payment.visibleMessage();

    headerMenu.delete.clickDeletedAccount();
    headerMenu.delete.verifyDeletedAccountMessage();
    headerMenu.delete.clickContinueButton();
  });
});

// Размещение заказа: регистрация во время оформления заказа
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Добавьте товары в корзину.
// 5. Нажмите кнопку «Корзина».
// 6. Убедитесь, что страница корзины отображается.
// 7. Нажмите «Перейти к оформлению заказа».
// 8. Нажмите кнопку «Регистрация/Войти».
// 9. Заполните все данные в разделе «Регистрация» и создайте учетную запись.
// 10. Убедитесь, что «АККАУНТ СОЗДАН!» и нажмите кнопку «Продолжить».
// 11. Проверьте «Выполнен вход под именем пользователя» вверху.
// 12. Нажмите кнопку «Корзина».
// 13. Нажмите кнопку «Перейти к оформлению заказа».
// 14. Проверьте адрес и проверьте свой заказ.
// 15. Введите описание в поле для комментариев и нажмите «Оформить заказ».
// 16. Введите данные платежа: имя владельца карты, номер карты, CVC-код, срок действия.
// 17. Нажмите кнопку «Оплатить и подтвердить заказ».
// 18. Подтвердите сообщение об успешном оформлении заказа: «Ваш заказ успешно размещен!»
// 19. Нажмите кнопку «Удалить учетную запись».
// 20. Убедитесь, что «АККАУНТ УДАЛЕН!» и нажмите кнопку «Продолжить».
