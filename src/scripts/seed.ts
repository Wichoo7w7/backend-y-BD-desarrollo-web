// Script de seed: crea un usuario demo y varias tareas
// Ejecutar con: npx ts-node src/scripts/seed.ts (o añadir script npm)
import 'reflect-metadata';
import { User } from '../entities/user.entity';
import { Task } from '../entities/task.entity';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { join } from 'path';
import { buildDataSource } from './utils/data-source';

dotenv.config({ path: join(__dirname, '../../.env') });




const AppDataSource = buildDataSource();

async function run() {
  await AppDataSource.initialize();
  console.log('> Conectado a la base de datos');

  const userRepo = AppDataSource.getRepository(User);
  const taskRepo = AppDataSource.getRepository(Task);

  const email = 'demo@example.com';
  let user = await userRepo.findOne({ where: { email } });
  if (!user) {
    user = userRepo.create({ email, password: 'Secret123' }); // hook @BeforeInsert hará el hash
    await userRepo.save(user);
    console.log('> Usuario demo creado:', email);
  } else {
    console.log('> Usuario demo ya existe');
  }

  const existingTasks = await taskRepo.count({ where: { userId: user.id } });
  if (existingTasks === 0) {
    const samples = [
      { title: 'Configurar entorno', description: 'Instalar dependencias y configurar .env' },
      { title: 'Crear primera tarea', description: 'Probar endpoint POST /tasks' },
      { title: 'Marcar tarea como completada', description: 'Usar PATCH /tasks/:id' },
      { title: 'Explorar filtros', description: 'Filtrar por completadas/pendientes' },
    ];

    for (const s of samples) {
      const t = taskRepo.create({ ...s, userId: user.id });
      await taskRepo.save(t);
    }
    console.log('> Tareas demo insertadas:', samples.length);
  } else {
    console.log('> Tareas demo ya existentes:', existingTasks);
  }

  await AppDataSource.destroy();
  console.log('> Seed finalizado');
}

run().catch(err => {
  console.error('Error en seed:', err);
  process.exit(1);
});
