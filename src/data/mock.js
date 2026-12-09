export function mockGeneratePrescription(payload) {
  const diagnosis = (payload.diagnosis || '').toLowerCase()
  const allergies = (payload.allergies || []).map((a) => a.toLowerCase())
  const meds = []
  const warnings = []

  if (diagnosis.includes('sinus')) {
    if (allergies.includes('penicillin')) {
      meds.push({
        medication: 'Doxycycline',
        dosage: '100 mg',
        frequency: 'every 12 hours',
        duration: '7 days',
        notes: 'Alternative selected due to penicillin allergy.'
      })
      warnings.push('Penicillin allergy detected: penicillin-based antibiotics avoided.')
    } else {
      meds.push({
        medication: 'Amoxicillin-clavulanate',
        dosage: '875/125 mg',
        frequency: 'every 12 hours',
        duration: '7 days',
        notes: 'Take with food.'
      })
    }
    meds.push({
      medication: 'Saline nasal spray',
      dosage: '2 sprays per nostril',
      frequency: '3 times daily',
      duration: '10 days',
      notes: 'Supportive symptomatic care.'
    })
  } else if (diagnosis.includes('hypertension') || diagnosis.includes('blood pressure')) {
    meds.push({
      medication: 'Amlodipine',
      dosage: '5 mg',
      frequency: 'once daily',
      duration: '30 days',
      notes: 'Monitor blood pressure and adjust as clinically indicated.'
    })
    warnings.push('This is a demo suggestion. Confirm dose based on patient profile and guidelines.')
  } else if (diagnosis.includes('flu') || diagnosis.includes('cold') || diagnosis.includes('fever')) {
    meds.push({
      medication: 'Paracetamol',
      dosage: '500 mg',
      frequency: 'every 6-8 hours as needed',
      duration: '3-5 days',
      notes: 'Do not exceed maximum daily dose.'
    })
    meds.push({
      medication: 'Oral hydration',
      dosage: 'As tolerated',
      frequency: 'throughout the day',
      duration: 'until recovery',
      notes: 'Rest and monitor symptoms.'
    })
  } else {
    meds.push({
      medication: 'Clinical review recommended',
      dosage: '-',
      frequency: '-',
      duration: '-',
      notes: 'No rule matched in demo mode. Connect backend/AI module for full generation.'
    })
    warnings.push('Demo fallback used. Provide a known diagnosis or connect the AI backend.')
  }

  if ((payload.age || 0) >= 65) {
    warnings.push('Elderly patient: review renal/hepatic dosing and polypharmacy risk.')
  }
  if ((payload.conditions || []).map((c) => c.toLowerCase()).includes('pregnancy')) {
    warnings.push('Pregnancy noted: verify medication safety category before prescribing.')
  }

  return {
    patient: {
      name: payload.patientName,
      age: payload.age,
      sex: payload.sex,
      allergies: payload.allergies || [],
      conditions: payload.conditions || []
    },
    diagnosis: payload.diagnosis,
    symptoms: payload.symptoms || [],
    generated_prescription: meds,
    warnings,
    disclaimer: 'AI-assisted suggestion for clinical support only. A licensed clinician must review and approve before use.'
  }
}
