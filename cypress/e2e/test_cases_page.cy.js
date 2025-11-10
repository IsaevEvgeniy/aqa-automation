import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import { checkVisitSiteUrl } from '../support/helpers';

describe('US_07 | Test Cases Page Access', () => {});
it('TC_02.002.01 | Content Management > Display Test Cases > Verify Test Cases Page Content', () => {
  checkVisitSiteUrl();
  const headerMenu = new HeaderMenu();
  const homePage = new HomePage();

  homePage.verifyCarouselSlideVisible();
  headerMenu.mainNavigation.clickTestCases();
  headerMenu.testCases.verifyUrl();
});

// Страница проверки тестовых случаев
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Тестовые случаи».
// 5. Убедитесь, что пользователь успешно перешел на страницу тестовых случаев.
