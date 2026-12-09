const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('prescription_history') || '[]')
  } catch {
    return []
  }
}

function saveToHistory(record) {
  const history = getHistory()
  history.unshift(record)
  localStorage.setItem('prescription_history', JSON.stringify(history.slice(0, 50)))
}

export async function generatePrescription(payload) {
  // Tries real backend first; falls back to local mock so the UI is demo-ready.
  try {
    const res = await fetch(`${API_BASE}/prescriptions/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error('API error')
    const data = await res.json()
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), payload, result: data }
    saveToHistory(record)
    return record
  } catch {
    const { mockGeneratePrescription } = await import('../data/mock')
    const result = mockGeneratePrescription(payload)
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), payload, result, mock: true }
    saveToHistory(record)
    return record
  }
}

export function fetchHistory() {
  return getHistory()
}

export function clearHistory() {
  localStorage.removeItem('prescription_history')
}
