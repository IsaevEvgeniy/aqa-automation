import { allureCypress } from 'allure-cypress/reporter';
import { defineConfig } from 'cypress';
import dotenv from 'dotenv';
import { Client } from 'pg';
import dbConfig from './db.config.js';

dotenv.config();

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: 'allure-results',
      });
      on('task', {
        async getUserFromDB(userId) {
          const client = new Client(dbConfig);

          try {
            await client.connect();
            console.log('Подключение к Neon установлено');

            const result = await client.query('SELECT * FROM users WHERE id = $1', [userId]);
            await client.end();

            return result.rows[0] || null;
          } catch (error) {
            console.error('Ошибка Neon DB:', error.message);
            await client.end();
            return null;
          }
        },
      });
      return config;
    },
  },
  viewportWidth: 1280,
  viewportHeight: 720,
});
