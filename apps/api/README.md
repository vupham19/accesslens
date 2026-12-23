# API configuration

Set `DATABASE_URL` and `JWT_SECRET` for the API. Set `CORS_ORIGINS` to a
comma-separated list of exact frontend origins (for example
`https://your-web-service.onrender.com`) in production. Local development
allows `http://localhost:3000` and `http://127.0.0.1:3000` automatically.

Run `npx prisma migrate deploy` when deploying schema changes. Refresh tokens
are stored as hashes and are issued in an HttpOnly cookie; production cookies
use `Secure` and `SameSite=None` for cross-origin frontend/API deployments.
