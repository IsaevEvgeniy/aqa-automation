import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import LoginPage from '../pageObjects/LoginPage';
import SignupPage from '../pageObjects/SignupPage';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_04 | User Logout', () => {
  let testUser;
  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });

  it('TC_01.004.01 | User Management > Logout User > Verify Successful Logout', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const loginPage = new LoginPage();
    const signupPage = new SignupPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickSignupLogin();
    signupPage.creatingNewAccount(testUser);
    headerMenu.logout.clickAccountlogout();
    loginPage.verifyUrl();
  });
});

// Выход пользователя из системы
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Регистрация/Вход».
// 5. Убедитесь, что кнопка «Войти в свою учетную запись» отображается.
// 6. Введите правильный адрес электронной почты и пароль.
// 7. Нажмите кнопку «Войти».
// 8. Убедитесь, что отображается надпись «Выполнен вход под именем пользователя».
// 9. Нажмите кнопку «Выйти».
// 10. Убедитесь, что пользователь перенаправлен на страницу входа.
