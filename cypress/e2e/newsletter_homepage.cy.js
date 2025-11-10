import FooterMenu from '../pageObjects/FooterMenu';
import HomePage from '../pageObjects/HomePage';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_10 | Homepage Newsletter Subscription', () => {
  it('TC_04.001.01 | Newsletter System > Subscribe Newsletter > Verify Homepage Subscription', () => {
    const homePage = new HomePage();
    const footerMenu = new FooterMenu();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    footerMenu.subscription.verifyText();
    footerMenu.subscription.fillEmail();
    footerMenu.subscription.clickButton();
    footerMenu.subscription.verifyMessage();
  });
});

// Проверка подписки на домашней странице
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Прокрутите вниз до нижнего колонтитула.
// 5. Проверьте текст «ПОДПИСКА».
// 6. Введите адрес электронной почты в поле ввода и нажмите кнопку со стрелкой.
// 7. Убедитесь, что отображается сообщение об успешной подписке «Вы успешно подписались!»
