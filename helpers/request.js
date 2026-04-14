// helpers/request.js
const request = require('supertest');

const BASE_URL = 'http://localhost:6400';

module.exports = () => request(BASE_URL);