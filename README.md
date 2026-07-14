# Syncspace

A real-time collaborative document editor — think a lightweight, self-built Notion/Google Docs — with workspace-based access control and live multi-user editing.

## Features

- **Auth** — JWT-based signup/login with refresh token rotation, cookie-based session handling.
- **Workspaces** — create workspaces, add members, assign roles (`OWNER`, `EDITOR`, `VIEWER`).
- **Documents** — nested documents within a workspace (parent/child hierarchy), full CRUD, soft deletes.
- **Real-time collaboration** — concurrent multi-user editing powered by [Yjs](https://github.com/yjs/yjs) + [TipTap](https://tiptap.dev/), synced over WebSockets, with document state seeded server-side from Postgres.
- **Role-based access control (RBAC)** — roles are enforced both at the REST layer and at the WebSocket layer (`VIEWER`s cannot push document edits; enforced server-side, not just hidden client-side).

## Tech Stack

**Backend**
- Node.js, Express, TypeScript
- PostgreSQL + [Prisma](https://www.prisma.io/) ORM
- `ws` (WebSocket server) + Yjs for CRDT-based real-time sync
- JWT (`jsonwebtoken`) for authentication

**Frontend**
- React + Vite + TypeScript
- TipTap v3 (rich text editor) with Yjs collaboration extension
- Tailwind CSS
- React Router

## Project Structure

```
Syncspace/
├── backend/
│   ├── src/
│   │   ├── route/          # Express route definitions
│   │   ├── controller/     # Request handlers
│   │   ├── middleware/      # Auth + role-check middleware
│   │   ├── yjs/             # WebSocket + Yjs setup
│   │   └── lib/             # Prisma client
│   └── prisma/
│       └── schema.prisma
└── frontend/
    └── src/
        ├── pages/           # Route-level pages
        ├── components/      # Dashboard, editor, members, etc.
        ├── hooks/            # Data-fetching hooks
        └── context/          # Auth context
```

## Getting Started

### Prerequisites
- Node.js 18+
- A PostgreSQL database (e.g. a free instance from [Neon](https://neon.tech))

### 1. Clone the repo
```bash
git clone https://github.com/Gaurav-1149/Syncspace.git
cd Syncspace
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:
```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<db>?sslmode=require"
JWT_SECRET="your_jwt_secret"
PORT=3000
```

Run Prisma migrations and generate the client:
```bash
npx prisma migrate dev
npx prisma generate
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm run dev
```

The frontend expects the backend API at `http://localhost:3000` (see `src/api/axios.ts`). If you change the backend `PORT`, update the `baseURL` there to match.

The app will be available at `http://localhost:5173`.

## Roadmap

The following are scoped but intentionally deferred to keep the core product tight:
- Version history
- Threaded comments
- Redis pub/sub for cross-instance notifications
- Full-text search
- Google OAuth
- Dark mode
