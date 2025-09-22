"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const axios_1 = require("axios");
async function login(email, password) {
    try {
        const res = await axios_1.default.post('http://localhost:3001/auth/login', { email, password });
        console.log(`[OK] ${email} -> token (recortado):`, res.data.access_token.slice(0, 25) + '...');
        return res.data.access_token;
    }
    catch (err) {
        if (err.response) {
            console.error(`[FAIL] ${email}`, err.response.status, err.response.data);
        }
        else {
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
//# sourceMappingURL=test-login.js.map