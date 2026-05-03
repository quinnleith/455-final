const { expect, test } = require('vitest');
const request = require('supertest');
const app = require('./index');

test('GET /contacts returns all 10 sample entries', async () => {
    const res = await request(app).get('/contacts');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(10);
    expect(res.body[0].name).toBe('Contact 1');
});