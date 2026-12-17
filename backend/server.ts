import "dotenv/config";
import express from "express";
import { handleAnalyze, handleReconcile } from "./analyze.js";

const app = express();
app.set("trust proxy", 1); // correct client IP behind Render/Railway proxies
app.use(express.json({ limit: "150kb" }));

// Comma-separated list of frontend origins allowed to call this API
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/api/analyze", async (req, res) => {
  const { status, json } = await handleAnalyze(req.body, req.ip ?? "unknown");
  res.status(status).json(json);
});

app.post("/api/reconcile", async (req, res) => {
  const { status, json } = await handleReconcile(req.body, req.ip ?? "unknown");
  res.status(status).json(json);
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`BriefReady API running on port ${port}`));