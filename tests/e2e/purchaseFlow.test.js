// tests/e2e/purchaseFlow.test.js
const request = require('../../helpers/request');
const { createUser, createProduct } = require('../../helpers/factory');

describe('E2E - Purchase Flow', () => {
  it('should complete purchase flow', async () => {
    // criar usuário
    const user = createUser();

    await request().post('/users').send(user);

    // login
    const loginRes = await request()
      .post('/auth/login')
      .send(user);

    const token = loginRes.body.token;

    // criar produto
    const product = createProduct();

    const productRes = await request()
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send(product);

    const productId = productRes.body._id;

    // adicionar ao carrinho
    const cartRes = await request()
      .post('/carts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        productId,
        quantity: 1
      });

    expect(cartRes.statusCode).toBe(201);
  });
});