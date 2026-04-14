// tests/integration/auth.test.js
const request = require('../../helpers/request');

describe('Auth API', () => {
  it('should login successfully', async () => {
    const res = await request()
      .post('/auth/login')
      .send({
        email: 'test@test.com',
        password: '123456'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('should fail with wrong password', async () => {
    const res = await request()
      .post('/auth/login')
      .send({
        email: 'test@test.com',
        password: 'wrong'
      });

    expect(res.statusCode).toBe(401);
  });
});