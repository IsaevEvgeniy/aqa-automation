import FooterMenu from '../pageObjects/FooterMenu';
import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_11 | Cart Page Newsletter Subscription', () => {
  it('TC_04.002.01 | Newsletter System > Subscribe Newsletter > Verify Cart Page Subscription', () => {
    const footerMenu = new FooterMenu();
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickCart();
    footerMenu.subscription.verifyText();
    footerMenu.subscription.fillEmail();
    footerMenu.subscription.clickButton();
    footerMenu.subscription.verifyMessage();
  });
});

// Проверка подписки на странице корзины
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Корзина».
// 5. Прокрутите вниз до нижнего колонтитула.
// 6. Проверьте текст «ПОДПИСКА».
// 7. Введите адрес электронной почты в поле ввода и нажмите кнопку со стрелкой.
// 8. Убедитесь, что отображается сообщение об успешной подписке «Вы успешно подписались!»
