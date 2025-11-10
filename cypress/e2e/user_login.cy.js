import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import LoginPage from '../pageObjects/LoginPage';
import SignupPage from '../pageObjects/SignupPage';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_02 | User Login', () => {
  let testUser;
  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });

  it('TC_01.002.01 | User Management > Login User > Verify Successful Login with Valid Credentials', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const signupPage = new SignupPage();
    const loginPage = new LoginPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickSignupLogin();
    signupPage.creatingNewAccount(testUser);
    headerMenu.logout.clickAccountlogout();
    headerMenu.mainNavigation.clickSignupLogin();
    loginPage.verifyLoginFormVisible();
    loginPage.accountlogin(testUser);
    headerMenu.mainNavigation.verifyUserLoggedVisible(testUser);
    headerMenu.deleteAccount();
  });
});

// Вход пользователя с правильным адресом электронной почты и паролем
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Регистрация/Вход».
// 5. Убедитесь, что кнопка «Войти в свою учетную запись» отображается.
// 6. Введите правильный адрес электронной почты и пароль.
// 7. Нажмите кнопку «Войти».
// 8. Убедитесь, что отображается надпись «Выполнен вход под именем пользователя».
// 9. Нажмите кнопку «Удалить учетную запись».
// 10. Убедитесь, что отображается сообщение «АККАУНТ УДАЛЕН!»
