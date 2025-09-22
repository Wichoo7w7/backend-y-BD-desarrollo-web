import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

// Smoke test muy básico para validar ciclo auth + task

describe('Smoke E2E', () => {
  let app: INestApplication;
  let token: string;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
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

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password, name: 'Smoke' })
      .expect(201);

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password })
      .expect(201);

    token = loginRes.body.accessToken;
    expect(token).toBeDefined();

    const createRes = await request(app.getHttpServer())
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Tarea smoke', description: 'Desc' })
      .expect(201);

    expect(createRes.body.id).toBeDefined();

    const listRes = await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBeGreaterThanOrEqual(1);
  });
});
