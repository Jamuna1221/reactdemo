import { useState } from "react";
import QueueView from "./QueueView";
import DetailView from "./DetailView";
import "./index.css";

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>SAP O2C — Credit Release Cockpit</h1>
      </header>
      <main>
        {selectedId ? (
          <DetailView id={selectedId} onBack={() => setSelectedId(null)} />
        ) : (
          <QueueView onSelect={setSelectedId} />
        )}
      </main>
    </div>
  );
}
