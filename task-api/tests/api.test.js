// INTEGRATION TESTS: send real HTTP requests to the API
const request = require('supertest');
const { createApp } = require('../src/app');

describe('Task API', () => {
  test('GET /health returns ok', async () => {
    const res = await request(createApp()).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('POST then GET /api/tasks', async () => {
    const app = createApp();
    await request(app).post('/api/tasks').send({ title: 'Submit activity' }).expect(201);
    const res = await request(app).get('/api/tasks').expect(200);
    expect(res.body[0].title).toBe('Submit activity');
  });

  test('POST without title returns 400', async () => {
    await request(createApp()).post('/api/tasks').send({}).expect(400);
  });
});
