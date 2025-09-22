// Script para cambiar la contraseña de un usuario existente.
// Uso:
//   npm --workspace backend run password:change -- email=usuario@example.com new=NuevaClave123
// Opcional: se puede pasar plain=1 para mostrar el password plano al final (por defecto ya se muestra el argumento new).
// Si el usuario no existe, opción createIfMissing=1 creará el usuario.
import 'reflect-metadata';
import * as bcrypt from 'bcrypt';
import { buildDataSource } from './utils/data-source';
import { User } from '../entities/user.entity';

function parseArg(key: string): string | undefined {
  const raw = process.argv.find(a => a.startsWith(key + '='));
  return raw ? raw.split('=')[1] : undefined;
}

async function run() {
  const email = parseArg('email');
  const newPass = parseArg('new');
  const createIfMissing = parseArg('createIfMissing') === '1';

  if (!email || !newPass) {
    console.error('> Faltan argumentos. Ejemplo: email=usuario@example.com new=NuevaClave123');
    process.exit(1);
  }

  const ds = buildDataSource({ synchronize: true });
  await ds.initialize();
  const repo = ds.getRepository(User);

  let user = await repo.findOne({ where: { email } });
  if (!user) {
    if (!createIfMissing) {
      console.error('> Usuario no encontrado:', email);
      await ds.destroy();
      process.exit(2);
    }
    console.log('> Usuario no existe. Creando porque createIfMissing=1');
    user = repo.create({ email, password: '' });
  }

  const hashed = await bcrypt.hash(newPass, 10);
  user.password = hashed;
  await repo.save(user);

  console.log('> Contraseña actualizada correctamente');
  console.log({ id: user.id, email: user.email, newPassword: newPass });

  await ds.destroy();
}

run().catch(err => {
  console.error('Error cambiando contraseña:', err);
  process.exit(1);
});
