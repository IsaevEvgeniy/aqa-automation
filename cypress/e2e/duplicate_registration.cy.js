import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import Signup from '../pageObjects/SignupPage';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_05 | Duplicate Registration Prevention', () => {
  let testUser;
  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });

  it('TC_01.005.01 | User Management > Register User > Verify Error with Existing Email', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const signupPage = new Signup();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickSignupLogin();
    signupPage.creatingNewAccount(testUser);
    headerMenu.logout.clickAccountlogout();
    signupPage.registrationExistingEmail(testUser);
    signupPage.checkingErrorMessage();
  });
});

// Регистрация пользователя с существующим адресом электронной почты
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Регистрация/Вход».
// 5. Убедитесь, что надпись «Регистрация нового пользователя!» отображается.
// 6. Введите имя и уже зарегистрированный адрес электронной почты.
// 7. Нажмите кнопку «Зарегистрироваться».
// 8. Убедитесь, что отображается ошибка «Адрес электронной почты уже существует!»
