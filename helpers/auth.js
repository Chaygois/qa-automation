// helpers/auth.js
const request = require('./request');

async function login() {
  const res = await request()
    .post('/auth/login')
    .send({
      email: 'test@test.com',
      password: '123456'
    });

  return res.body.token;
}

module.exports = { login };