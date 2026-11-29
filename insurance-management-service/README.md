# Insurance Management Service

Spring Boot 3 / Java 17 microservice for HealthConnect.

## Import into STS
1. Extract this ZIP.
2. In STS: **File → Import → Maven → Existing Maven Projects**.
3. Browse to the extracted project folder and Finish.
4. Right-click project → Run As → Spring Boot App.

## Setup
Create PostgreSQL database `insurance_db`. Defaults: PostgreSQL on localhost:5432, user `postgres`, password `postgres` (change via environment variables).

Environment variables: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `EUREKA_URL` (defaults to http://localhost:8761/eureka), `JWT_SECRET`. Set `JWT_SECRET` to the exact HS256 secret used by your auth service; the local default is for development only. Tokens must be signed with HS256.

Port: 8008. Eureka application name: `insurance-management-service`.

## API (Bearer JWT required)
- `/api/providers`: GET list, GET /{id}, POST, PUT /{id}, DELETE /{id}
- `/api/policies`: GET list, GET /{id}, POST, PUT /{id}, DELETE /{id}
- `/api/claims`: GET list, GET /{id}, POST, PUT /{id}, DELETE /{id}

`/actuator/health` is public. API Gateway route must be configured in your existing gateway to forward requests to the service name or port. This project does not modify your existing gateway or other services.
