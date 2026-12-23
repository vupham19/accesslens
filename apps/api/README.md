# API configuration

## Environment

Set `DATABASE_URL` and `JWT_SECRET` for the API.

In the Render API service's environment, set `CORS_ORIGINS` to the exact
production frontend origin(s), comma-separated if there is more than one, for
example:

```text
CORS_ORIGINS=https://<your-frontend-host>.onrender.com
```

Use the frontend's browser origin only: include the scheme and host, but no
path or trailing slash. Add a custom domain and/or a second stable frontend
origin as another comma-separated value when needed. Do not use `*`: the API
uses credentialed requests for refresh-token cookies. Production startup fails
when `CORS_ORIGINS` is empty so a missing Render setting is reported directly.
Local development automatically allows `http://localhost:3000` and
`http://127.0.0.1:3000`.

For the web app, set `NEXT_PUBLIC_API_URL` to the API base URL without a
trailing slash. Locally this is `http://localhost:4000`; in the deployed web
service, use the API service's actual Render URL, such as
`https://<your-api-service>.onrender.com`. The browser origin configured in
the API's `CORS_ORIGINS` must match the deployed web URL exactly.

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
