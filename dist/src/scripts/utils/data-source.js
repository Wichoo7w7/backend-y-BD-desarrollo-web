"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildDataSource = buildDataSource;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const dotenv = require("dotenv");
const path_1 = require("path");
const user_entity_1 = require("../../entities/user.entity");
const task_entity_1 = require("../../entities/task.entity");
dotenv.config({ path: (0, path_1.join)(__dirname, '../../../.env') });
function buildDataSource(options) {
    var _a;
    let host = process.env.DB_HOST || 'localhost';
    let port = +(process.env.DB_PORT || 5432);
    let username = process.env.DB_USER || 'postgres';
    let password = process.env.DB_PASS || 'password';
    let database = process.env.DB_NAME || 'nestjs_db';
    if (process.env.DATABASE_URL) {
        try {
            const url = new URL(process.env.DATABASE_URL);
            host = url.hostname || host;
            if (url.port)
                port = +url.port;
            username = decodeURIComponent(url.username) || username;
            password = decodeURIComponent(url.password) || password;
            database = url.pathname.replace(/^\//, '') || database;
        }
        catch (e) {
            console.warn('> Advertencia: DATABASE_URL no se pudo parsear, usando variables individuales');
        }
    }
    return new typeorm_1.DataSource({
        type: 'postgres',
        host,
        port,
        username,
        password,
        database,
        entities: [user_entity_1.User, task_entity_1.Task],
        synchronize: (_a = options === null || options === void 0 ? void 0 : options.synchronize) !== null && _a !== void 0 ? _a : true,
    });
}
//# sourceMappingURL=data-source.js.map