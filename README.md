# Frontend — AI-Assisted Prescription Generation (Member 3)

This is the frontend application for the AI-Assisted Prescription Generation project. It provides the user interface for clinicians to enter patient/clinical data, generate an AI-assisted prescription suggestion, review warnings, and view history.

## Features
- Login screen (demo frontend auth)
- Dashboard with workflow summary and recent prescriptions
- New prescription form (patient info, diagnosis, symptoms, notes)
- Prescription result view (medication, dosage, frequency, duration, notes)
- Safety warnings and clinical disclaimer
- Prescription history page (local demo storage)
- Print / Save as PDF via browser print
- API integration ready (`/api/prescriptions/generate`) with local mock fallback

## Tech Stack
- React + Vite
- React Router
- Plain CSS (responsive)

## Project Structure
```text
frontend/
  src/
    components/   # Layout and reusable UI components
    pages/        # Login, Dashboard, New Prescription, History
    services/     # API/auth/local storage services
    data/         # Mock prescription generator (fallback)
    styles/       # App styles
```

## Setup
```bash
cd frontend
npm install
npm run dev
```

App runs on: `http://localhost:5173`

## Backend Integration
The frontend tries to call:

- `POST ${VITE_API_BASE_URL}/prescriptions/generate`

Default: `http://localhost:8000/api`

Create a `.env` file from `.env.example` to configure:

```bash
cp .env.example .env
```

### Expected request payload (example)
```json
{
  "patientName": "Sara Benali",
  "age": 45,
  "sex": "F",
  "allergies": ["penicillin"],
  "conditions": ["hypertension"],
  "diagnosis": "Acute bacterial sinusitis",
  "symptoms": ["facial pain", "nasal congestion", "fever"],
  "notes": "..."
}
```

### Expected response payload (example)
```json
{
  "patient": { "name": "Sara Benali", "age": 45, "sex": "F", "allergies": ["penicillin"], "conditions": ["hypertension"] },
  "diagnosis": "Acute bacterial sinusitis",
  "symptoms": ["facial pain", "nasal congestion", "fever"],
  "generated_prescription": [
    {
      "medication": "Amoxicillin-clavulanate",
      "dosage": "875/125 mg",
      "frequency": "every 12 hours",
      "duration": "7 days",
      "notes": "Take with food"
    }
  ],
  "warnings": ["Check penicillin allergy before prescribing"],
  "disclaimer": "AI-assisted suggestion. Clinician review required."
}
```

## Notes
- This UI is for clinical decision support only.
- A licensed clinician must review and approve any generated prescription.
- Demo mode stores history in browser `localStorage` when backend is not connected.
