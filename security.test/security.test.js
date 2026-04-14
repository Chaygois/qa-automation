const request = require('../../helpers/request');

describe('Security tests', () => {
  it('should block access without token', async () => {
    const res = await request().get('/users');

    expect(res.statusCode).toBe(401);
  });

  it('should prevent SQL injection-like input', async () => {
    const res = await request()
      .post('/auth/login')
      .send({
        email: "' OR 1=1 --",
        password: "123"
      });

    expect(res.statusCode).toBe(400);
  });
});