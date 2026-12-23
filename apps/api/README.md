# API configuration

Set `DATABASE_URL` and `JWT_SECRET` for the API. Set `CORS_ORIGINS` to a
comma-separated list of exact frontend origins (for example
`https://your-web-service.onrender.com`) in production. Local development
allows `http://localhost:3000` and `http://127.0.0.1:3000` automatically.

The API generates Prisma Client from `prisma/schema.prisma` during dependency
installation, before building, and as part of the `npm start` command. The
repository root is not an npm workspace and does not install API dependencies.
In Render, set the API service's **Root Directory** to `apps/api`, **Build
Command** to `npm ci --include=dev && npm run build`, **Start Command** to
`npm start`, and **Pre-Deploy Command** to `npx prisma migrate deploy`. The
pre-deploy command must use the production `DATABASE_URL` and complete before
the new API version serves requests. If pre-deploy commands are unavailable,
apply migrations manually before deploying the API.

If Render's **Root Directory** remains the repository root, use **Build
Command** `cd apps/api && npm ci --include=dev && npm run build`, **Start
Command** `cd apps/api && npm start`, and **Pre-Deploy Command**
`cd apps/api && npx prisma migrate deploy`.

The API fails during startup with an actionable error if the generated client
does not expose `RefreshToken`. A missing database table is a separate Prisma
database error; apply pending migrations with `npx prisma migrate deploy`.

Refresh tokens are stored as hashes and are issued in an HttpOnly cookie;
production cookies use `Secure` and `SameSite=None` for cross-origin
frontend/API deployments.
