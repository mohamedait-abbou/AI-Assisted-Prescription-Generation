import { useState } from 'react'
import { generatePrescription } from '../services/api'
import PrescriptionResult from '../components/PrescriptionResult'

const initialForm = {
  patientName: '',
  age: '',
  sex: 'F',
  allergies: '',
  conditions: '',
  diagnosis: '',
  symptoms: '',
  notes: ''
}

function splitList(value) {
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export default function NewPrescriptionPage() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [record, setRecord] = useState(null)

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setRecord(null)
    try {
      const payload = {
        patientName: form.patientName.trim(),
        age: form.age ? Number(form.age) : null,
        sex: form.sex,
        allergies: splitList(form.allergies),
        conditions: splitList(form.conditions),
        diagnosis: form.diagnosis.trim(),
        symptoms: splitList(form.symptoms),
        notes: form.notes.trim()
      }
      if (!payload.patientName || !payload.diagnosis) {
        throw new Error('Patient name and diagnosis are required.')
      }
      const result = await generatePrescription(payload)
      setRecord(result)
    } catch (err) {
      setError(err.message || 'Failed to generate prescription.')
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setForm(initialForm)
    setRecord(null)
    setError('')
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>New Prescription</h2>
          <p className="muted">Enter patient context and clinical details to generate an AI-assisted suggestion.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Patient & Clinical Input</h3>
            <p className="muted">Fields marked * are required.</p>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label className="field">
                <span>Patient name *</span>
                <input value={form.patientName} onChange={(e) => update('patientName', e.target.value)} placeholder="e.g. Sara Benali" required />
              </label>
              <label className="field">
                <span>Age</span>
                <input type="number" min="0" max="130" value={form.age} onChange={(e) => update('age', e.target.value)} placeholder="e.g. 45" />
              </label>
              <label className="field">
                <span>Sex</span>
                <select value={form.sex} onChange={(e) => update('sex', e.target.value)}>
                  <option value="F">Female</option>
                  <option value="M">Male</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="field">
                <span>Allergies (comma-separated)</span>
                <input value={form.allergies} onChange={(e) => update('allergies', e.target.value)} placeholder="e.g. penicillin, aspirin" />
              </label>
              <label className="field full">
                <span>Existing conditions (comma-separated)</span>
                <input value={form.conditions} onChange={(e) => update('conditions', e.target.value)} placeholder="e.g. hypertension, diabetes" />
              </label>
              <label className="field full">
                <span>Diagnosis *</span>
                <input value={form.diagnosis} onChange={(e) => update('diagnosis', e.target.value)} placeholder="e.g. Acute bacterial sinusitis" required />
              </label>
              <label className="field full">
                <span>Symptoms (comma-separated)</span>
                <input value={form.symptoms} onChange={(e) => update('symptoms', e.target.value)} placeholder="e.g. fever, facial pain, nasal congestion" />
              </label>
              <label className="field full">
                <span>Clinical notes (optional)</span>
                <textarea rows="4" value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Additional context for the AI / clinician review..." />
              </label>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={handleReset}>Reset</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Generating...' : 'Generate prescription'}
              </button>
            </div>
          </form>
        </div>

        <div className="stack">
          <div className="card info-card">
            <h3 className="card-title">How it works</h3>
            <ol className="steps">
              <li>Enter patient context (age, allergies, conditions).</li>
              <li>Provide diagnosis and symptoms.</li>
              <li>The system generates a prescription suggestion.</li>
              <li>A clinician reviews warnings and approves/edits.</li>
            </ol>
            <p className="muted small">This frontend calls <code>/api/prescriptions/generate</code> when a backend is available, and uses a local demo fallback otherwise.</p>
          </div>

          {record ? (
            <PrescriptionResult result={record.result} />
          ) : (
            <div className="card placeholder-card">
              <h3 className="card-title">Prescription result</h3>
              <p className="muted">The generated prescription will appear here after submission.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
