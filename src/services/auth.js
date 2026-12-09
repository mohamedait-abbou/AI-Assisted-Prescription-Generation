const KEY = 'ai_prescription_session'

export function login({ email, password }) {
  // Demo-only auth for frontend delivery. Replace with backend auth API.
  if (!email || !password) {
    throw new Error('Email and password are required.')
  }
  const session = {
    email,
    name: email.split('@')[0] || 'Doctor',
    signedInAt: new Date().toISOString()
  }
  localStorage.setItem(KEY, JSON.stringify(session))
  return session
}

export function logout() {
  localStorage.removeItem(KEY)
}

export function getSession() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
