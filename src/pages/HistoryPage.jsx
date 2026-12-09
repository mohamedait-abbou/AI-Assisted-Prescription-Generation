import { useMemo, useState } from 'react'
import { clearHistory, fetchHistory } from '../services/api'
import PrescriptionResult from '../components/PrescriptionResult'

export default function HistoryPage() {
  const [items, setItems] = useState(() => fetchHistory())
  const [selectedId, setSelectedId] = useState(() => fetchHistory()[0]?.id || null)

  const selected = useMemo(() => items.find((i) => i.id === selectedId) || null, [items, selectedId])

  function handleClear() {
    if (!confirm('Clear local prescription history?')) return
    clearHistory()
    setItems([])
    setSelectedId(null)
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Prescription History</h2>
          <p className="muted">Previously generated prescriptions (local demo storage).</p>
        </div>
        {items.length > 0 && <button className="btn btn-ghost danger" onClick={handleClear}>Clear history</button>}
      </div>

      <div className="grid-2 history-grid">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Records</h3>
          </div>
          {items.length === 0 ? (
            <div className="empty"><p>No history yet.</p></div>
          ) : (
            <div className="history-list">
              {items.map((r) => (
                <button
                  key={r.id}
                  className={`history-item ${selectedId === r.id ? 'selected' : ''}`}
                  onClick={() => setSelectedId(r.id)}
                >
                  <div className="history-item-top">
                    <span className="history-name">{r.payload.patientName}</span>
                    <span className={`pill ${r.mock ? 'pill-warn' : 'pill-ok'}`}>{r.mock ? 'Demo' : 'API'}</span>
                  </div>
                  <div className="history-diagnosis">{r.payload.diagnosis}</div>
                  <div className="history-date">{new Date(r.createdAt).toLocaleString()}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {selected ? (
            <PrescriptionResult result={selected.result} />
          ) : (
            <div className="card placeholder-card">
              <h3 className="card-title">Details</h3>
              <p className="muted">Select a record to view the generated prescription.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
