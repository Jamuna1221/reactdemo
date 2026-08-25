// SAP O2C — Credit-Blocked Sales Orders (example scenario)
// Swap this file's contents for whatever scenario you draw on the real day.
// Keep the same SHAPE (id, status, key business fields) so the rest of the app doesn't need to change.

export const orders = [
  {
    id: "SO-1001",
    customer: "Acme Retail Ltd",
    amount: 45000,
    creditLimit: 40000,
    daysOverdue: 0,
    paymentHistory: "reliable, 22-day avg payment",
    status: "credit_blocked", // credit_blocked | released | rejected
    createdAt: "2026-08-18",
  },
  {
    id: "SO-1002",
    customer: "Bright Textiles",
    amount: 12000,
    creditLimit: 20000,
    daysOverdue: 15,
    paymentHistory: "2 late payments in last 90 days",
    status: "credit_blocked",
    createdAt: "2026-08-19",
  },
  {
    id: "SO-1003",
    customer: "Coral Foods Pvt Ltd",
    amount: 78000,
    creditLimit: 50000,
    daysOverdue: 40,
    paymentHistory: "chronic late payer, 3 disputes open",
    status: "credit_blocked",
    createdAt: "2026-08-15",
  },
  {
    id: "SO-1004",
    customer: "Delta Motors",
    amount: 9000,
    creditLimit: 100000,
    daysOverdue: 0,
    paymentHistory: "excellent, always on time",
    status: "released",
    createdAt: "2026-08-20",
  },
];
