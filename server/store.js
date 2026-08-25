// In-memory "database" — swap seed.js per scenario, this file rarely needs to change.
import { orders as seedOrders } from "./data/seed.js";

// Clone so we can mutate freely without touching the original seed on restart logic.
let records = JSON.parse(JSON.stringify(seedOrders));

export function getAll() {
  return records;
}

export function getById(id) {
  return records.find((r) => r.id === id) || null;
}

export function update(id, changes) {
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  records[idx] = { ...records[idx], ...changes };
  return records[idx];
}

export function reset() {
  records = JSON.parse(JSON.stringify(seedOrders));
}
