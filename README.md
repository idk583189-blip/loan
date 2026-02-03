# Loan Application (Local Dev)

This repository contains a simple, secure loan application frontend and backend designed for US compliance basics (privacy, ECOA disclosure, consent) and ready to run locally for development.

## Quickstart (local)

1. Start infrastructure services:

```bash
docker-compose up -d
```

2. Backend (in a new terminal):

```bash
cd backend
npm install
# generate prisma client & run migrations
npx prisma generate
npx prisma migrate dev --name init
# seed admin
node prisma/seed.js
npm run dev
```

3. Frontend (in another terminal):

```bash
cd frontend
npm install
npm run dev
```

4. Open the app:
- Frontend: http://localhost:5173
- MailHog UI (emails): http://localhost:8025

## Automated Git & Seed Script 🔧
A convenience PowerShell script is available at `scripts/setup-repo.ps1` to initialize the Git repository, create the initial commit, optionally add a remote and push, and optionally run the backend install, migrations, and seed.

Examples:

- Initialize repo, commit, and prompt for Git name/email:

```powershell
.\scripts\setup-repo.ps1
```

- Initialize repo, push to a remote, and run the backend seed/migrations:

```powershell
.\scripts\setup-repo.ps1 -RemoteUrl "git@github.com:you/repo.git" -Name "Your Name" -Email "you@example.com" -RunSeed
```

> Note: Ensure Git and Node are installed before running the script.

## Notes
- Update `.env` from `.env.example` for production values. For local development, Docker Compose exposes Postgres on port 5432 and MailHog on 1025/8025.
- Default seed admin credentials are set from `.env` during seeding; change immediately after first login.
