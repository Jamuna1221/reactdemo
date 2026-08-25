import { useEffect, useState } from "react";
import { fetchRecords } from "./api";

const statusColor = {
  credit_blocked: "#d9534f", // red
  released: "#5cb85c", // green
  rejected: "#777", // grey
  escalated: "#f0ad4e", // amber
};

export default function QueueView({ onSelect }) {
  const [records, setRecords] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecords()
      .then(setRecords)
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="state-message error">Couldn't load records: {error}</div>;
  if (!records) return <div className="state-message">Loading records…</div>;
  if (records.length === 0) return <div className="state-message">No records to show.</div>;

  return (
    <div>
      <h2>Credit-Blocked Orders Queue</h2>
      <table className="queue-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id} onClick={() => onSelect(r.id)} className="clickable-row">
              <td>{r.id}</td>
              <td>{r.customer}</td>
              <td>₹{r.amount.toLocaleString()}</td>
              <td>
                <span
                  className="status-badge"
                  style={{ backgroundColor: statusColor[r.status] || "#999" }}
                >
                  {r.status.replace("_", " ")}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
