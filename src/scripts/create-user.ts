// Script para crear un usuario adicional rápido.
// Uso:
//   npm --workspace backend run create:user -- email=nuevo@example.com password=Secret123
// Si no se pasan args genera uno con timestamp.
import 'reflect-metadata';
import { User } from '../entities/user.entity';
import * as dotenv from 'dotenv';
import { join } from 'path';
import { buildDataSource } from './utils/data-source';

dotenv.config({ path: join(__dirname, '../../.env') });

const AppDataSource = buildDataSource();

function parseArg(key: string, def?: string) {
  const raw = process.argv.find(a => a.startsWith(key + '='));
  if (!raw) return def;
  return raw.split('=')[1];
}

async function run() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(User);

  const email = parseArg('email', `user${Date.now()}@example.com`);
  const password = parseArg('password', 'Secret123');

  const exists = await repo.findOne({ where: { email } });
  if (exists) {
    console.log('> Ya existe un usuario con ese email:', email);
    await AppDataSource.destroy();
    return;
  }

  const user = repo.create({ email, password }); // hook @BeforeInsert hará el hash
  await repo.save(user);
  console.log('> Usuario creado');
  console.log({ id: user.id, email, password });
  await AppDataSource.destroy();
}

run().catch(err => {
  console.error('Error creando usuario:', err);
  process.exit(1);
});
