# MediCare Appointment Manager

MediCare is a full-stack healthcare appointment and follow-up manager. Patients can find doctors, reserve and confirm appointment slots, submit symptoms, view reminders, and manage their appointment history. Doctors can manage queues, consultations, prescriptions, working hours, and leave. Administrators can manage doctors, leave records, and system settings.

## Features

- Role-based authentication for patients, doctors, and administrators
- Doctor profiles, specialties, working hours, and availability
- Five-minute appointment holds to prevent slot hoarding
- Transactional double-booking prevention with Prisma
- Appointment confirmation, cancellation, rescheduling, and history
- Symptom intake with Gemini summaries and a local fallback analyzer
- Doctor consultation notes, prescriptions, medication schedules, and follow-up instructions
- Background email notifications, reminders, and retry handling with BullMQ and Redis
- In-memory background-job fallback when Redis is not configured
- Optional Google Calendar OAuth synchronization
- Doctor leave management with appointment cancellation notifications

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, TypeScript, Prisma
- **Database:** PostgreSQL
- **Async jobs:** BullMQ and Redis, with an in-memory local fallback
- **Integrations:** Google Gemini, Nodemailer/Ethereal, Google Calendar

## Project Structure

```text
.
├── backend/       Express API, Prisma schema, seed data, integrations, and workers
├── frontend/      React application and dashboard views
├── system_design.md
└── README.md
```

## Requirements

- Node.js 18 or newer
- npm
- PostgreSQL
- Redis (optional for local development; the backend has an in-memory fallback)

## Getting Started

### 1. Configure the backend

```bash
cd backend
npm install
cp .env.example .env
```

Set a PostgreSQL connection string and a JWT secret in `backend/.env`:

```env
PORT=5050
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/medicare"
JWT_SECRET="replace-this-with-a-long-random-secret"
```

The Prisma datasource is PostgreSQL, so `DATABASE_URL` must use a PostgreSQL connection string. Add the optional integration variables from `.env.example` when those services are needed.

Initialize and seed the database:

```bash
npm run prisma:generate
npm run prisma:db-push
npm run prisma:seed
```

Start the API:

```bash
npm run dev
```

The backend health endpoint is available at [http://localhost:5050/health](http://localhost:5050/health).

### 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend defaults to `http://localhost:5050/api`. To use another backend URL, set:

```env
VITE_API_URL=http://localhost:5050/api
```

Vite will print the local frontend URL, normally [http://localhost:5173](http://localhost:5173).

## Demo Accounts

The seed script creates the following accounts. Every seeded account uses the password `password`.

| Role | Email |
| --- | --- |
| Admin | `admin@medicare.com` |
| Doctor | `doctor@medicare.com` |
| Doctor | `alex.rivera@medicare.com` |
| Doctor | `emily.chen@medicare.com` |
| Doctor | `michael.chang@medicare.com` |
| Doctor | `lisa.patel@medicare.com` |
| Patient | `patient@medicare.com` |
| Patient | `jane.smith@medicare.com` |
| Patient | `bob.johnson@medicare.com` |
| Patient | `alice.williams@medicare.com` |

## Environment Variables

### Backend

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port. Use `5050` for the frontend default. |
| `DATABASE_URL` | Yes | PostgreSQL connection string. |
| `JWT_SECRET` | Recommended | Secret used to sign authentication tokens. |
| `REDIS_URL` | No | Redis connection for BullMQ background jobs. |
| `GEMINI_API_KEY` | No | Google Gemini API key for AI summaries. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | No | SMTP email configuration. |
| `SMTP_FROM` | No | Sender address for email notifications. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | No | Google Calendar OAuth credentials. |
| `GOOGLE_REDIRECT_URI` | No | OAuth callback URL. |

Without Gemini credentials, the backend uses local fallback analysis. Without SMTP credentials, it attempts to use an Ethereal test account and logs a preview URL. Without Redis, jobs run through the in-memory simulator.

## Booking Flow

1. A patient selects a doctor, date, and available time slot.
2. The backend validates working hours, leave dates, and existing active holds inside a database transaction.
3. The slot is held for five minutes.
4. The patient submits symptoms to confirm the appointment.
5. Notifications and AI processing run asynchronously so external services do not block booking.
6. Doctors complete the consultation and can add prescriptions and follow-up instructions.

The transaction and background-processing decisions are described in [system_design.md](system_design.md).

## API Areas

The backend exposes these route groups under `/api`:

- `/api/auth`
- `/api/doctors`
- `/api/appointments`
- `/api/patients`
- `/api/notifications`

Use `GET /health` to verify that the API is running.

## Deployment Notes

- Set a strong production `JWT_SECRET`.
- Use a managed PostgreSQL database and Redis instance in production.
- Configure the Google OAuth redirect URI to match the deployed API URL.
- Set `VITE_API_URL` to the deployed backend API before building the frontend.
- Do not use the seeded demo password or default secrets in production.
