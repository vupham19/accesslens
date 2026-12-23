# API configuration

Set `DATABASE_URL` and `JWT_SECRET` for the API. Set `CORS_ORIGINS` to a
comma-separated list of exact frontend origins (for example
`https://your-web-service.onrender.com`) in production. Local development
allows `http://localhost:3000` and `http://127.0.0.1:3000` automatically.

The API generates Prisma Client from `prisma/schema.prisma` during dependency
installation and again before building. For a Render API service with
`apps/api` as its root directory, use `npm ci && npm run build` as the build
command, `npm start` as the start command, and `npx prisma migrate deploy` as
the release command. The release command must run against the production
`DATABASE_URL` before the new API version serves requests. Run
`npx prisma migrate deploy` manually before starting the API if your host does
not support a release command.

If `prisma.refreshToken` is undefined, redeploy after ensuring the API install
or build generated Prisma Client from this schema. If the generated client
contains `refreshToken` but its table has not been created, Prisma reports a
missing-table database error instead; apply pending migrations with
`npx prisma migrate deploy`.

Refresh tokens are stored as hashes and are issued in an HttpOnly cookie;
production cookies use `Secure` and `SameSite=None` for cross-origin
frontend/API deployments.
