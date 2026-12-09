export default function PrescriptionResult({ result }) {
  if (!result) return null
  const items = result.generated_prescription || []
  const warnings = result.warnings || []

  function handlePrint() {
    window.print()
  }

  return (
    <div className="card result-card">
      <div className="card-header row space-between">
        <div>
          <h3 className="card-title">Generated Prescription</h3>
          <p className="muted">Review carefully before clinical use.</p>
        </div>
        <button className="btn btn-secondary" onClick={handlePrint}>Print / Save PDF</button>
      </div>

      <div className="result-meta">
        <div><span className="label">Patient:</span> {result.patient?.name || '-'}</div>
        <div><span className="label">Age/Sex:</span> {result.patient?.age ?? '-'} / {result.patient?.sex || '-'}</div>
        <div><span className="label">Diagnosis:</span> {result.diagnosis || '-'}</div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Medication</th>
              <th>Dosage</th>
              <th>Frequency</th>
              <th>Duration</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td className="med-name">{item.medication}</td>
                <td>{item.dosage}</td>
                <td>{item.frequency}</td>
                <td>{item.duration}</td>
                <td>{item.notes}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan="5" className="muted">No prescription items generated.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {warnings.length > 0 && (
        <div className="warnings">
          <div className="warnings-title">Safety warnings</div>
          <ul>
            {warnings.map((w, i) => <li key={i}>{w}</li>)}
          </ul>
        </div>
      )}

      <p className="disclaimer">{result.disclaimer}</p>
    </div>
  )
}
