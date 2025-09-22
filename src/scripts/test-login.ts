import 'reflect-metadata';
import axios from 'axios';

async function login(email: string, password: string) {
  try {
    const res = await axios.post('http://localhost:3001/auth/login', { email, password });
    console.log(`[OK] ${email} -> token (recortado):`, res.data.access_token.slice(0, 25) + '...');
    return res.data.access_token;
  } catch (err: any) {
    if (err.response) {
      console.error(`[FAIL] ${email}`, err.response.status, err.response.data);
    } else {
      console.error(`[ERROR] ${email}`, err.message);
    }
  }
}

async function main() {
  await login('demo@example.com', 'Secret123');
  await login('prueba3@example.com', 'Secret123');
  await login('demo@example.com', 'ClaveIncorrecta');
}

main();