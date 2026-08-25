import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import * as store from "./store.js";
import { getInsight } from "./ai.js";
import { checkLimit, checkMandatoryFields, checkNoDuplicateAction } from "./validation.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Health check — confirm the server + deploy pipeline works before building on top of it.
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

// List all records — powers the queue/list screen.
app.get("/api/records", (req, res) => {
  res.json(store.getAll());
});

// Get one record — powers the detail/decision screen.
app.get("/api/records/:id", (req, res) => {
  const record = store.getById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });
  res.json(record);
});

// Get the AI/rule-based insight for one record.
app.get("/api/records/:id/insight", async (req, res) => {
  const record = store.getById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });
  const insight = await getInsight(record);
  res.json(insight);
});

// Take an action on a record (release / reject / escalate) — with real validation.
app.post("/api/records/:id/action", (req, res) => {
  const record = store.getById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });
  const { action } = req.body; // "released" | "rejected" | "escalated"

  const mandatoryCheck = checkMandatoryFields(req.body, ["action"]);
  if (!mandatoryCheck.valid) return res.status(400).json({ error: mandatoryCheck.reason });

  const dupCheck = checkNoDuplicateAction(record, action);
  if (!dupCheck.valid) return res.status(400).json({ error: dupCheck.reason });

  // Example business rule: block release if over limit, UNLESS an override flag is sent.
  if (action === "released" && !req.body.override) {
    const limitCheck = checkLimit(record, "amount", "creditLimit", "Order amount");
    if (!limitCheck.valid) return res.status(400).json({ error: limitCheck.reason });
  }

  const updated = store.update(record.id, { status: action });
  res.json(updated);
});

// Reset seed data — handy for re-running your demo cleanly.
app.post("/api/reset", (req, res) => {
  store.reset();
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
