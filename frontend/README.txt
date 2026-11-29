MEDICONNECT FRONTEND
====================

Requirements
- Node.js 18 or newer
- Your Spring Boot services and API Gateway running

Run it
1. Extract the ZIP.
2. Open the extracted MediConnect-Frontend folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: npm install
5. Run: npm run dev
6. Open: http://localhost:5173

Backend connection
- Default API base URL: http://localhost:8000
- To change it, create a .env file in this folder with:
  VITE_API_BASE_URL=http://localhost:8000
- Login calls POST /auth/login and sends { "username": "...", "password": "..." }.
- The response is expected to contain token, username and role.
- The Axios client attaches the JWT as Authorization: Bearer <token>.

Roles
- role=admin opens the administrator-flavoured dashboard.
- role=practitioner or doctor opens the practitioner-flavoured dashboard.
- Other roles (including your existing role=user) open the patient-flavoured dashboard.
- The frontend uses the role returned by your Auth Service; it does not create roles in the database.

Important integration notes
- Registration is a clear placeholder until the backend registration endpoint and required fields are known.
- Dashboard cards are interface modules only. They do not claim to show live appointment, patient, prescription, laboratory or insurance data yet.
- Protected routes check for a locally stored token. Your API Gateway must validate JWTs and configure CORS to allow http://localhost:5173.
- This is the frontend folder only; it does not include or replace your Spring Boot microservices or database.

If npm install or npm run dev reports an error, share the complete terminal error.
