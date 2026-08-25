# MediCare

A full-stack healthcare appointment manager for patients, doctors, and administrators.

## Stack

- React, TypeScript, Vite, Tailwind CSS
- Node.js, Express, Prisma
- PostgreSQL
- Optional Redis, Gemini, email, and Google Calendar integrations

## Features

- Book, confirm, cancel, and reschedule appointments
- Prevent double-booking with transactional slot holds
- Manage doctor availability, queues, consultations, prescriptions, and leave
- Send appointment notifications and generate symptom summaries

## Run Locally

Requirements: Node.js 18+, npm, and PostgreSQL.

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Set `DATABASE_URL` and `JWT_SECRET` in `.env`. Use `PORT=5050` so the frontend can reach the API.

```bash
npm run prisma:generate
npm run prisma:db-push
npm run prisma:seed
npm run dev
```

### Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173` and uses the API at `http://localhost:5050/api` by default.

## Demo Login

The seed script creates demo accounts. Password: `password`

| Role | Email |
| --- | --- |
| Admin | `admin@medicare.com` |
| Doctor | `doctor@medicare.com` |
| Patient | `patient@medicare.com` |

## Scripts

Backend: `npm run dev`, `npm run build`, `npm start`, `npm run prisma:seed`

Frontend: `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`

See [system_design.md](system_design.md) for architecture and concurrency details.
