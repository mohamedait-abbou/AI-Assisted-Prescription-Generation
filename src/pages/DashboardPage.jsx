import { Link } from 'react-router-dom'
import { fetchHistory } from '../services/api'
import { getSession } from '../services/auth'

export default function DashboardPage() {
  const session = getSession()
  const history = fetchHistory()
  const recent = history.slice(0, 3)

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Welcome, {session?.name || 'Doctor'}</h2>
          <p className="muted">Overview of your AI-assisted prescription workflow.</p>
        </div>
        <Link to="/new" className="btn btn-primary">Create new prescription</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Generated prescriptions</div>
          <div className="stat-value">{history.length}</div>
          <div className="stat-note">Saved locally in this demo</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Workflow</div>
          <div className="stat-value small">Input → AI → Review</div>
          <div className="stat-note">Doctor review required before use</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Safety mode</div>
          <div className="stat-value small">Warnings enabled</div>
          <div className="stat-note">Allergy/age checks shown in results</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header row space-between">
          <div>
            <h3 className="card-title">Recent prescriptions</h3>
            <p className="muted">Latest generated suggestions.</p>
          </div>
          <Link to="/history" className="btn btn-ghost">View all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty">
            <p>No prescriptions yet.</p>
            <Link to="/new" className="btn btn-secondary">Generate your first prescription</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Diagnosis</th>
                  <th>Items</th>
                  <th>Mode</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.id}>
                    <td>{new Date(r.createdAt).toLocaleString()}</td>
                    <td>{r.payload.patientName}</td>
                    <td>{r.payload.diagnosis}</td>
                    <td>{r.result.generated_prescription?.length || 0}</td>
                    <td><span className={`pill ${r.mock ? 'pill-warn' : 'pill-ok'}`}>{r.mock ? 'Demo' : 'API'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
