const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
  it('returns 200 and "Hello World"', async () => {
    const res = await request(app).get('/');

    assert.equal(res.status, 200);
    assert.equal(res.text, 'Hello from repoooooooo');
  });
});