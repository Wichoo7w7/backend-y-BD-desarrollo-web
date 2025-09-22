"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = require("supertest");
const testing_1 = require("@nestjs/testing");
const app_module_1 = require("../src/app.module");
describe('Smoke E2E', () => {
    let app;
    let token;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    it('register -> login -> create task -> list', async () => {
        const email = 'smoke+' + Date.now() + '@example.com';
        const password = 'Secret123';
        await (0, supertest_1.default)(app.getHttpServer())
            .post('/auth/register')
            .send({ email, password, name: 'Smoke' })
            .expect(201);
        const loginRes = await (0, supertest_1.default)(app.getHttpServer())
            .post('/auth/login')
            .send({ email, password })
            .expect(201);
        token = loginRes.body.accessToken;
        expect(token).toBeDefined();
        const createRes = await (0, supertest_1.default)(app.getHttpServer())
            .post('/tasks')
            .set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea smoke', description: 'Desc' })
            .expect(201);
        expect(createRes.body.id).toBeDefined();
        const listRes = await (0, supertest_1.default)(app.getHttpServer())
            .get('/tasks')
            .set('Authorization', `Bearer ${token}`)
            .expect(200);
        expect(Array.isArray(listRes.body)).toBe(true);
        expect(listRes.body.length).toBeGreaterThanOrEqual(1);
    });
});
//# sourceMappingURL=smoke.e2e-spec.js.map