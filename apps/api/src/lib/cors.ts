import type { CorsOptions } from "cors";

const localOrigins = ["http://localhost:3000", "http://127.0.0.1:3000"];

type CorsEnvironment = {
  CORS_ORIGINS?: string;
  NODE_ENV?: string;
};

export function createCorsOptions(
  env: CorsEnvironment = process.env
): CorsOptions {
  const configuredOrigins = (env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (env.NODE_ENV === "production" && configuredOrigins.length === 0) {
    throw new Error(
      "CORS_ORIGINS must contain the exact production frontend origin(s)."
    );
  }

  if (
    configuredOrigins.some((origin) => {
      try {
        const parsedOrigin = new URL(origin);
        return (
          (parsedOrigin.protocol !== "http:" &&
            parsedOrigin.protocol !== "https:") ||
          parsedOrigin.origin !== origin
        );
      } catch {
        return true;
      }
    })
  ) {
    throw new Error(
      "CORS_ORIGINS entries must be exact HTTP(S) origins without paths, wildcards, or trailing slashes."
    );
  }

  const allowedOrigins = new Set(configuredOrigins);
  if (env.NODE_ENV !== "production") {
    localOrigins.forEach((origin) => allowedOrigins.add(origin));
  }

  return {
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
  };
}
