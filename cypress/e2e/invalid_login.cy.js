import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import LoginPage from '../pageObjects/LoginPage';
import SignupPage from '../pageObjects/SignupPage';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_03 | Invalid Login Handling', () => {
  let testUser;
  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });

  it('TC_01.003.01 | User Management > Login User > Verify Error Message with Invalid Credentials', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const loginPage = new LoginPage();
    const signupPage = new SignupPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickSignupLogin();
    signupPage.creatingNewAccount(testUser);
    headerMenu.logout.clickAccountlogout();
    headerMenu.mainNavigation.clickSignupLogin();
    loginPage.errorAccountlogin(testUser);
    loginPage.verifyMessageError();
  });
});

// Вход пользователя с неверным адресом электронной почты и паролем
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Регистрация/Вход».
// 5. Убедитесь, что кнопка «Войти в свою учетную запись» отображается.
// 6. Введите неверный адрес электронной почты и пароль.
// 7. Нажмите кнопку «Войти».
// 8. Убедитесь, что отображается ошибка «Ваш адрес электронной почты или пароль неверны!»
