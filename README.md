## Применение автотестов с использованием Cypress и Allure отчетов

## Структура проекта

```
aqa-automation/
│
├── allure-report/
├── cypress/
│   ├── e2e/
│   │   ├── user_registration.cy.js
│   │   ├── user_login.cy.js
│   │   ├── invalid_login.cy.js
│   │   ├── user_logout.cy.js
│   │   ├── duplicate_registration.cy.js
│   │   ├── contact_form.cy.js
│   │   ├── test_cases_page.cy.js
│   │   ├── products_catalog.cy.js
│   │   ├── product_search.cy.js
│   │   ├── newsletter_homepage.cy.js
│   │   ├── newsletter_cart.cy.js
│   │   ├── add_to_cart.cy.js
│   │   ├── cart_quantity.cy.js
│   │   └── checkout_registration.cy.js
│   ├── pageObjects/
│   │   ├── CartPage.js
│   │   ├── ContactUsPage.js
│   │   ├── FooterMenu.js
│   │   ├── HeaderMenu.js
│   │   ├── HomePage.js
│   │   ├── LeftSidebarMenu.js
│   │   ├── ProductPage.js
│   │   ├── Search.js
│   │   ├── SignupPage.js
│   │   └── LoginPage.js
│   └── support/
│       ├── constants.js
│       ├── helpers.js
│       ├── commands.js
│       ├── test_file.txt
│       └── e2e.js
│
├── db.config.js
├── cypress.config.js
├── package-lock.json
├── package.json
└── README.md
```

## Набор тестов

| Test Case ID | File                           | Description                  | Category           |
| ------------ | ------------------------------ | ---------------------------- | ------------------ |
| TC_01.001.01 | `user_registration.cy.js`      | Register User                | User Management    |
| TC_01.002.01 | `user_login.cy.js`             | Login User                   | User Management    |
| TC_01.003.01 | `invalid_login.cy.js`          | Invalid Login                | User Management    |
| TC_01.004.01 | `user_logout.cy.js`            | Logout User                  | User Management    |
| TC_01.005.01 | `duplicate_registration.cy.js` | Duplicate Email              | User Management    |
| TC_02.001.01 | `contact_form.cy.js`           | Contact Form                 | Contact System     |
| TC_02.002.01 | `test_cases_page.cy.js`        | Test Cases                   | Content Management |
| TC_03.001.01 | `products_catalog.cy.js`       | Browse Products              | Product Catalog    |
| TC_03.002.01 | `product_search.cy.js`         | Search Products              | Product Catalog    |
| TC_04.001.01 | `newsletter_homepage.cy.js`    | Homepage Subscribe           | Newsletter         |
| TC_04.002.01 | `newsletter_cart.cy.js`        | Cart Subscribe               | Newsletter         |
| TC_05.001.01 | `add_to_cart.cy.js`            | Add Products                 | Shopping Cart      |
| TC_05.002.01 | `cart_quantity.cy.js`          | Verify Quantities            | Shopping Cart      |
| TC_06.001.01 | `checkout_registration.cy.js`  | Registration During Purchase | Check              |

## Инструкция по запуску

## 1. Установка зависимостей

```bash
npm install
```

## 2. Настройка окружения

Конфигурация базы данных уже настроена в файле db.config.js.
Для пользовательской настройки создайте файл .env:

```bash
DB_HOST=your_database_host
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_username
DB_PASSWORD=your_password
DB_SSL=true
```

## 3. Запуск тестов

### Режим без графического интерфейса

```bash
npx cypress run
```

### Режим с графическим интерфейсом

```bash
npx cypress open
```

## 4. Просмотр отчетов

### Генерация HTML отчета

```bash
npx allure generate allure-results --clean
```

### Открытие отчета

```bash
npx allure open allure-report
```

### Быстрый просмотр (одна команда)

```bash
npx allure serve allure-results
```
