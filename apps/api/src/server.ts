import express from "express";
import cors from "cors";
import scanRoutes from "./routes/scan.js";
import historyRoutes from "./routes/history.js";
import authRoutes from "./routes/auth.js"

const app = express();

const configuredOrigins = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (process.env.NODE_ENV !== "production") {
  configuredOrigins.push(
    "http://localhost:3000",
    "http://127.0.0.1:3000"
  );
}

const allowedOrigins = new Set(configuredOrigins);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
}));
app.use(express.json());
app.use("/scan", scanRoutes);
app.use("/history", historyRoutes);
app.use("/auth", authRoutes);

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "accesslens-api",
  });
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(
    `API running on port ${PORT}`
  );
});