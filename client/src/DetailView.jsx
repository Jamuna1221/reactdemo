import { useEffect, useState } from "react";
import { fetchRecord, fetchInsight, takeAction } from "./api";

export default function DetailView({ id, onBack }) {
  const [record, setRecord] = useState(null);
  const [insight, setInsight] = useState(null);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [busy, setBusy] = useState(false);

  function load() {
    setError(null);
    Promise.all([fetchRecord(id), fetchInsight(id)])
      .then(([r, i]) => {
        setRecord(r);
        setInsight(i);
      })
      .catch((e) => setError(e.message));
  }

  useEffect(load, [id]);

  async function handleAction(action, override = false) {
    setBusy(true);
    setActionError(null);
    try {
      const updated = await takeAction(id, action, override);
      setRecord(updated);
    } catch (e) {
      setActionError(e.detail || e.message);
    } finally {
      setBusy(false);
    }
  }

  if (error) return <div className="state-message error">Couldn't load record: {error}</div>;
  if (!record || !insight) return <div className="state-message">Loading…</div>;

  return (
    <div>
      <button className="back-link" onClick={onBack}>← Back to queue</button>
      <h2>{record.id} — {record.customer}</h2>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Order details</h3>
          <p>Amount: ₹{record.amount.toLocaleString()}</p>
          <p>Credit limit: ₹{record.creditLimit.toLocaleString()}</p>
          <p>Days overdue: {record.daysOverdue}</p>
          <p>Payment history: {record.paymentHistory}</p>
          <p>Status: <strong>{record.status.replace("_", " ")}</strong></p>
        </div>

        <div className="detail-card insight-card">
          <h3>AI Insight {insight.usedLLM ? "(LLM)" : "(rule-based)"}</h3>
          <p className="risk-score">Risk score: {insight.riskScore}/100</p>
          <ul>
            {insight.drivers.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
          <p className="recommendation">{insight.recommendation}</p>
        </div>
      </div>

      {actionError && <div className="state-message error">{actionError}</div>}

      <div className="action-bar">
        <button disabled={busy} onClick={() => handleAction("released")}>Release</button>
        <button disabled={busy} onClick={() => handleAction("released", true)}>
          Release (override)
        </button>
        <button disabled={busy} onClick={() => handleAction("rejected")}>Reject</button>
        <button disabled={busy} onClick={() => handleAction("escalated")}>Escalate</button>
      </div>
    </div>
  );
}
