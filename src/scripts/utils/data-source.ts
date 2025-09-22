import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { join } from 'path';
import { User } from '../../entities/user.entity';
import { Task } from '../../entities/task.entity';

dotenv.config({ path: join(__dirname, '../../../.env') });

export function buildDataSource(options?: { synchronize?: boolean }) {
  let host = process.env.DB_HOST || 'localhost';
  let port = +(process.env.DB_PORT || 5432);
  let username = process.env.DB_USER || 'postgres';
  let password = process.env.DB_PASS || 'password';
  let database = process.env.DB_NAME || 'nestjs_db';

  if (process.env.DATABASE_URL) {
    try {
      const url = new URL(process.env.DATABASE_URL);
      host = url.hostname || host;
      if (url.port) port = +url.port;
      username = decodeURIComponent(url.username) || username;
      password = decodeURIComponent(url.password) || password;
      database = url.pathname.replace(/^\//, '') || database;
    } catch (e) {
      console.warn('> Advertencia: DATABASE_URL no se pudo parsear, usando variables individuales');
    }
  }

  return new DataSource({
    type: 'postgres',
    host,
    port,
    username,
    password,
    database,
    entities: [User, Task],
    synchronize: options?.synchronize ?? true,
  });
}
