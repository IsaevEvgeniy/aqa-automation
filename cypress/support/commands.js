Cypress.Commands.add('loadUserFromDB', (userId) => {
  cy.task('getUserFromDB', userId).then((user) => {
    if (!user) {
      throw new Error(`Пользователь с ID ${userId} не найден в БД`);
    }

    const testUser = {
      username: user.username,
      email: user.email,
      password: user.password,
      firstName: user.first_name,
      lastName: user.last_name,
      company: user.company,
      address: user.address,
      address2: user.address2,
      country: user.country,
      state: user.state,
      city: user.city,
      zipcode: user.zipcode,
      mobileNumber: user.mobile_number,
      dayOfBirth: user.day_of_birth,
      monthOfBirth: user.month_of_birth,
      yearOfBirth: user.year_of_birth,
      title: user.title,
    };

    cy.log(`Загружен пользователь из БД: ${testUser.username} (ID: ${userId})`);

    cy.wrap(testUser);
  });
});
