import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/**/schema.ts',
  out: './src/module/db/migrations',
  dbCredentials: {
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: '12345678',
    database: 'nestdb',
    ssl: false,
  },
});
