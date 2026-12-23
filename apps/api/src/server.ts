import express from "express";
import cors from "cors";
import scanRoutes from "./routes/scan.js";
import historyRoutes from "./routes/history.js";
import authRoutes from "./routes/auth.js";
import { createCorsOptions } from "./lib/cors.js";

const app = express();

app.use(cors(createCorsOptions()));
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