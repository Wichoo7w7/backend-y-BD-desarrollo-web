"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const bcrypt = require("bcrypt");
const data_source_1 = require("./utils/data-source");
const user_entity_1 = require("../entities/user.entity");
function parseArg(key) {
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
    const ds = (0, data_source_1.buildDataSource)({ synchronize: true });
    await ds.initialize();
    const repo = ds.getRepository(user_entity_1.User);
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
//# sourceMappingURL=change-password.js.map