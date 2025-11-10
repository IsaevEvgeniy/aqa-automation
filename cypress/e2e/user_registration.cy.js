import HeaderMenu from '../pageObjects/HeaderMenu';
import HomePage from '../pageObjects/HomePage';
import SignupPage from '../pageObjects/SignupPage';
import { checkVisitSiteUrl, getRandomUserId } from '../support/helpers';

describe('US_01 | User Registration', () => {
  let testUser;
  before(() => {
    cy.loadUserFromDB(getRandomUserId()).then((user) => {
      testUser = user;
    });
  });

  it('TC_01.001.01 | User Management > Register User > Verify Successful Registration', () => {
    const homePage = new HomePage();
    const headerMenu = new HeaderMenu();
    const signupPage = new SignupPage();

    checkVisitSiteUrl();
    homePage.verifyCarouselSlideVisible();
    headerMenu.mainNavigation.clickSignupLogin();
    signupPage.verifySignupFormVisible();
    signupPage.creatingNewAccount(testUser);
    headerMenu.mainNavigation.verifyUserLoggedVisible(testUser);
    headerMenu.deleteAccount();
  });
});

// Регистрация пользователя
// 1. Запустить браузер
// 2. Перейдите по адресу «http://automationexercise.com».
// 3. Убедитесь, что домашняя страница отображается успешно.
// 4. Нажмите кнопку «Регистрация/Вход».
// 5. Убедитесь, что надпись «Регистрация нового пользователя!» отображается.
// 6. Введите имя и адрес электронной почты.
// 7. Нажмите кнопку «Зарегистрироваться».
// 8. Убедитесь, что отображается надпись «ВВЕДИТЕ ДАННЫЕ УЧЕТНОЙ ЗАПИСИ».
// 9. Заполните данные: титул, имя, адрес электронной почты, пароль, дата рождения.
// 10. Установите флажок «Подпишитесь на нашу рассылку!»
// 11. Установите флажок «Получайте специальные предложения от наших партнеров!»
// 12. Заполните данные: Имя, Фамилия, Компания, Адрес, Адрес2, Страна, Штат, Город, Почтовый индекс, Номер мобильного телефона.
// 13. Нажмите кнопку «Создать учетную запись».
// 14. Убедитесь, что отображается сообщение «АККАУНТ СОЗДАН!»
// 15. Нажмите кнопку «Продолжить».
// 16. Убедитесь, что отображается надпись «Выполнен вход под именем пользователя».
// 17. Нажмите кнопку «Удалить учетную запись».
// 18. Убедитесь, что отображается сообщение «АККАУНТ УДАЛЕН!», и нажмите кнопку «Продолжить».
