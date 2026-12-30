# BusinessOS – AI-Powered Business Operating System

A full-stack platform for small businesses (clinics, gyms, tuition centres, etc.) to manage their operations in one place.

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | Next.js 15, TypeScript, Tailwind CSS |
| Backend   | NestJS, TypeScript, REST API        |
| Database  | PostgreSQL, Prisma ORM *(coming soon)* |
| Queue     | BullMQ + Redis *(coming soon)*      |
| AI        | Gemini API + pgvector *(coming soon)* |
| DevOps    | Docker, GitHub Actions *(coming soon)* |

## Project Structure

```
business-os/
├── frontend/                  # Next.js application
│   ├── app/                   # App Router pages and layouts
│   │   └── (dashboard)/       # Dashboard route group
│   ├── components/
│   │   ├── ui/                # Reusable UI primitives
│   │   └── layout/            # Header, sidebar, footer
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # API clients, utilities
│   └── types/                 # Shared TypeScript interfaces
│
└── backend/                   # NestJS application
    └── src/
        ├── modules/           # Feature modules (auth, users, etc.)
        ├── common/
        │   ├── guards/        # Auth guards
        │   ├── interceptors/  # Logging, transform interceptors
        │   ├── pipes/         # Validation pipes
        │   ├── filters/       # Exception filters
        │   └── decorators/    # Custom decorators
        ├── config/            # App configuration
        ├── app.module.ts
        └── main.ts
```

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:3000**

### Run the Backend

```bash
cd backend
npm install
npm run start:dev
```

Runs on **http://localhost:4000/api**

### Health Check

```
GET http://localhost:4000/api/health
```

Expected response:
```json
{ "status": "ok", "app": "BusinessOS API", "timestamp": "..." }
```
