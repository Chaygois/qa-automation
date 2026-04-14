import http from 'k6/http';
import { sleep } from 'k6';

export default function () {
  http.get('http://localhost:6400/products');
  sleep(1);
}