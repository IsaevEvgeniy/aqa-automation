import ContactUs from '../pageObjects/ContactUsPage';
import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_06 | Contact Form Submission', () => {
  it('TC_02.001.01 | Contact System > Submit Contact Form > Verify Successful Form Submission', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const contactUs = new ContactUs();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickContactUs();
    contactUs.verifyButtonText().fillOutFeedback().verifyFormSubmission().clickButtonHome();
    homePage.verifyUrl();
  });
});

// Форма связи с нами
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Связаться с нами».
// 5. Убедитесь, что кнопка «СВЯЖИТЕСЬ» отображается.
// 6. Введите имя, адрес электронной почты, тему и сообщение.
// 7. Загрузить файл
// 8. Нажмите кнопку «Отправить».
// 9. Нажмите кнопку ОК.
// 10. Убедитесь, что отображается сообщение об успешном завершении операции: «Успех! Ваши данные успешно отправлены».
// 11. Нажмите кнопку «Домой» и убедитесь, что вы успешно перешли на домашнюю страницу.
