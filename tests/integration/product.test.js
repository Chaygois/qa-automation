// tests/integration/product.test.js
const request = require('../../helpers/request');
const { createProduct } = require('../../helpers/factory');

describe('Product API', () => {
  it('should create product', async () => {
    const product = createProduct();

    const res = await request()
      .post('/products')
      .send(product);

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe(product.name);
  });

  it('should not create product with negative price', async () => {
    const res = await request()
      .post('/products')
      .send({
        name: 'Invalid',
        price: -10
      });

    expect(res.statusCode).toBe(400);
  });
});