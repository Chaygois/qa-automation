// helpers/factory.js
function createUser() {
  return {
    name: 'User Test',
    email: `user${Date.now()}@test.com`,
    password: '123456'
  };
}

function createProduct() {
  return {
    name: 'Produto Teste',
    price: Math.floor(Math.random() * 1000)
  };
}

module.exports = { createUser, createProduct };