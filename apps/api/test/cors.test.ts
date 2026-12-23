import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import cors from "cors";
import express from "express";
import { createCorsOptions } from "../src/lib/cors.js";

async function withCorsServer(
  env: NodeJS.ProcessEnv,
  run: (url: string) => Promise<void>
) {
  const app = express();
  app.use(cors(createCorsOptions(env)));
  app.get("/", (_req, res) => res.sendStatus(204));
  app.use(
    (
      error: Error,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => res.status(500).send(error.message)
  );

  const server = app.listen(0);
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");

  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    server.close();
    await once(server, "close");
  }
}

test("allows configured production origins with credential headers", async () => {
  await withCorsServer(
    {
      NODE_ENV: "production",
      CORS_ORIGINS:
        " https://accesslens.example,https://www.accesslens.example ",
    },
    async (url) => {
      const response = await fetch(url, {
        method: "OPTIONS",
        headers: {
          Origin: "https://accesslens.example",
          "Access-Control-Request-Method": "POST",
          "Access-Control-Request-Headers": "content-type",
        },
      });

      assert.equal(response.status, 204);
      assert.equal(
        response.headers.get("access-control-allow-origin"),
        "https://accesslens.example"
      );
      assert.equal(
        response.headers.get("access-control-allow-credentials"),
        "true"
      );
      assert.equal(
        response.headers.get("access-control-allow-headers"),
        "content-type"
      );
    }
  );
});

test("rejects unconfigured production origins", async () => {
  await withCorsServer(
    { NODE_ENV: "production", CORS_ORIGINS: "https://accesslens.example" },
    async (url) => {
      const response = await fetch(url, {
        headers: { Origin: "https://attacker.example" },
      });

      assert.equal(response.status, 500);
      assert.equal(response.headers.get("access-control-allow-origin"), null);
      assert.equal(await response.text(), "Origin is not allowed by CORS");
    }
  );
});

test("allows localhost origins outside production", async () => {
  await withCorsServer({ NODE_ENV: "development" }, async (url) => {
    const response = await fetch(url, {
      headers: { Origin: "http://localhost:3000" },
    });

    assert.equal(response.status, 204);
    assert.equal(
      response.headers.get("access-control-allow-origin"),
      "http://localhost:3000"
    );
    assert.equal(
      response.headers.get("access-control-allow-credentials"),
      "true"
    );
  });
});

test("requires an explicit allowlist in production", () => {
  assert.throws(
    () => createCorsOptions({ NODE_ENV: "production", CORS_ORIGINS: "" }),
    /CORS_ORIGINS must contain the exact production frontend origin/
  );
});

test("rejects wildcard and non-origin allowlist entries", () => {
  assert.throws(
    () =>
      createCorsOptions({
        NODE_ENV: "production",
        CORS_ORIGINS: "https://accesslens.example, *",
      }),
    /exact HTTP\(S\) origins without paths, wildcards, or trailing slashes/
  );
});
