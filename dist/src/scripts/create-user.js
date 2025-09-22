"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const user_entity_1 = require("../entities/user.entity");
const dotenv = require("dotenv");
const path_1 = require("path");
const data_source_1 = require("./utils/data-source");
dotenv.config({ path: (0, path_1.join)(__dirname, '../../.env') });
const AppDataSource = (0, data_source_1.buildDataSource)();
function parseArg(key, def) {
    const raw = process.argv.find(a => a.startsWith(key + '='));
    if (!raw)
        return def;
    return raw.split('=')[1];
}
async function run() {
    await AppDataSource.initialize();
    const repo = AppDataSource.getRepository(user_entity_1.User);
    const email = parseArg('email', `user${Date.now()}@example.com`);
    const password = parseArg('password', 'Secret123');
    const exists = await repo.findOne({ where: { email } });
    if (exists) {
        console.log('> Ya existe un usuario con ese email:', email);
        await AppDataSource.destroy();
        return;
    }
    const user = repo.create({ email, password });
    await repo.save(user);
    console.log('> Usuario creado');
    console.log({ id: user.id, email, password });
    await AppDataSource.destroy();
}
run().catch(err => {
    console.error('Error creando usuario:', err);
    process.exit(1);
});
//# sourceMappingURL=create-user.js.map