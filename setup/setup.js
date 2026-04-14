// setup/setup.js
const mongoose = require('mongoose');

beforeAll(async () => {
  await mongoose.connect(process.env.DATABASE_URL);
});

beforeEach(async () => {
  await mongoose.connection.db.dropDatabase();
});