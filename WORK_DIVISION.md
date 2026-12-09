# AI-Assisted Prescription Generation — Work Division (4 Members)

## Project Overview
This project aims to build an AI-assisted system that helps generate medical prescriptions based on patient symptoms, diagnosis, and clinical context, with safety checks and a clear review workflow for healthcare professionals.

---

## Team Work Division

### 1) Mohamed Ait Abbou — AI/NLP & Prescription Generation (My Part)
**Main responsibility:** Design and implement the core AI logic that generates prescription suggestions.

**Tasks:**
- Define the prescription generation pipeline (input: symptoms/diagnosis/patient context -> output: suggested prescription).
- Prepare and structure medical/prescription datasets (cleaning, formatting, labeling where needed).
- Build the prompt/rule-based + ML/NLP approach for generating medication suggestions.
- Implement constraints/safety rules (dosage format checks, contraindication/interaction placeholders, required fields validation).
- Create and test sample cases (input scenarios -> generated prescriptions).
- Document the AI module: how it works, inputs/outputs, and limitations.

**Deliverables:**
- `ai/` module (generation logic, prompts/rules/models)
- Sample dataset / test cases
- Documentation for the prescription generation component

---

### 2) Member 2 — Backend API & Database
**Main responsibility:** Build the server-side application and data storage.

**Tasks:**
- Design database schema (patients, consultations, diagnoses, prescriptions, medications).
- Develop REST API endpoints (auth, patient records, generate prescription, save/export prescription).
- Connect the AI module to the backend service.
- Handle validation, logging, and error handling.
- Write API documentation.

**Deliverables:**
- Backend service (API)
- Database schema/migrations
- API documentation (endpoints + examples)

---

### 3) Member 3 — Frontend / User Interface
**Main responsibility:** Build the user interface for doctors/users.

**Tasks:**
- Design UI screens (login, patient form, diagnosis/symptoms input, prescription result, history).
- Implement frontend pages and forms.
- Integrate frontend with backend APIs.
- Display generated prescriptions clearly (medication, dosage, duration, notes).
- Add basic UX validation and responsive layout.

**Deliverables:**
- Frontend application
- UI screens for the full prescription workflow
- Integration with backend endpoints

---

### 4) Member 4 — Testing, Evaluation & Documentation/Deployment
**Main responsibility:** Ensure quality, evaluate results, and prepare project delivery.

**Tasks:**
- Create test plan (unit tests, API tests, UI test scenarios).
- Evaluate AI outputs on sample medical cases (accuracy, completeness, safety checks).
- Prepare project documentation (report, README, installation guide, user guide).
- Handle deployment/demo setup (local/docker/demo environment).
- Collect feedback and track bugs/issues.

**Deliverables:**
- Test cases and test report
- Evaluation results for generated prescriptions
- Final documentation and demo/deployment setup

---

## Coordination / Integration Plan
- **Common workflow:** Frontend -> Backend API -> AI Module -> Backend -> Frontend
- **Shared format:** Agree on a JSON schema for prescription requests/responses.
- **Milestones:**
  1. Define requirements + data format
  2. Build individual modules
  3. Integrate modules end-to-end
  4. Test, evaluate, and finalize demo/report

## Suggested Prescription JSON (for team coordination)
```json
{
  "patient": {
    "age": 45,
    "sex": "F",
    "allergies": ["penicillin"],
    "conditions": ["hypertension"]
  },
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
  "warnings": ["Check penicillin allergy before prescribing"]
}
```
