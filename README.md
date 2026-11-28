# ChamaSave

Built with Agent Bera on BERAHOST from the prompt:

> Build ChamaSave — a SACCO and chama management app for Kenyan savings groups. Implement exactly these resources, all stored in the built-in database: (1) users — fields: name, email, password, phone. Endpoints: POST /api/users (register), POST /api/users/login (checks email and password against stored users, returns the user without the password), GET /api/users, GET /api/users/1, DELETE /api/users/1. (2) deposits — fields: memberEmail, amount in KSh, method (M-Pesa, cash or bank). Endpoints: POST, GET list, GET one, DELETE under /api/deposits. (3) loans — fields: memberEmail, amount in KSh, reason, status (pending, approved, rejected, repaid). Endpoints: POST, GET list, GET one, PUT (to change status), DELETE under /api/loans. (4) enquiries — fields: name, phone, message. Endpoints: POST /api/enquiries, GET /api/enquiries. The page: a modern fintech design in green and white — hero for ChamaSave with a tagline, a live dashboard section showing total members, total savings and active loans loaded from the API, members table, deposits table, loans table with status badges, a register form, a login form, and a contact section with an enquiry form. Fully responsive.

## API

- `GET /api/health`
- `POST /api/users`
- `POST /api/users/login`
- `GET /api/users`
- `GET /api/users/1`
- `DELETE /api/users/1`
- `POST /api/deposits`
- `GET /api/deposits`
- `GET /api/deposits/1`
- `DELETE /api/deposits/1`
- `POST /api/loans`
- `GET /api/loans`
- `GET /api/loans/1`
- `PUT /api/loans/1`
- `DELETE /api/loans/1`
- `POST /api/enquiries`
- `GET /api/enquiries`
- `GET /api/enquiries/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
