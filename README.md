# Healthcare Appointment Management Platform

## Overview
A full-stack appointment management platform for patients, doctors, and admins. Includes authentication, doctor discovery, appointment booking, and admin management.

## Backend
### Install
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and update values.

### Run
- `npm run dev`

## Frontend
### Install
1. `cd frontend`
2. `npm install`

### Run
- `npm run dev`

## Docker
`docker-compose up --build`

## API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/verify/:token`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password/:token`
- `GET /api/doctors`
- `POST /api/appointments`
- `GET /api/appointments`
- `GET /api/docs` (Swagger UI)

## Seed Data
### Run
1. `cd backend`
2. `npm install`
3. `npm run seed`

## Notes
- Admin routes are available under `/api/admin`.
- Doctor availability is saved on `DoctorProfile`.
- Appointment conflicts are prevented by unique doctor/date/startTime index.
- Swagger API docs are available at `/api/docs`.
