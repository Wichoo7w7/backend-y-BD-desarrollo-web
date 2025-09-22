"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const user_entity_1 = require("../entities/user.entity");
const task_entity_1 = require("../entities/task.entity");
const dotenv = require("dotenv");
const path_1 = require("path");
const data_source_1 = require("./utils/data-source");
dotenv.config({ path: (0, path_1.join)(__dirname, '../../.env') });
const AppDataSource = (0, data_source_1.buildDataSource)();
async function run() {
    await AppDataSource.initialize();
    console.log('> Conectado a la base de datos');
    const userRepo = AppDataSource.getRepository(user_entity_1.User);
    const taskRepo = AppDataSource.getRepository(task_entity_1.Task);
    const email = 'demo@example.com';
    let user = await userRepo.findOne({ where: { email } });
    if (!user) {
        user = userRepo.create({ email, password: 'Secret123' });
        await userRepo.save(user);
        console.log('> Usuario demo creado:', email);
    }
    else {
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
            const t = taskRepo.create(Object.assign(Object.assign({}, s), { userId: user.id }));
            await taskRepo.save(t);
        }
        console.log('> Tareas demo insertadas:', samples.length);
    }
    else {
        console.log('> Tareas demo ya existentes:', existingTasks);
    }
    await AppDataSource.destroy();
    console.log('> Seed finalizado');
}
run().catch(err => {
    console.error('Error en seed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map