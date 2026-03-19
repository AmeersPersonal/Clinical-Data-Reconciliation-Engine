export const dummyReconRequest = {
  context: {
    age: 67,
    condition: ["Type 2 Diabetes", "Hypertension"], 
    recent_labs: { eGFR: 45 }
  },
  sources: [
    {
      system: "Hospital EHR",
      medication: "Metformin 1000mg twice daily",
      last_updated: "2024-10-15",
      source_reliability: "high"
    },
    {
      system: "Primary Care",
      medication: "Metformin 500mg twice daily",
      last_updated: "2025-01-20",
      source_reliability: "high"
    },
    {
      system: "Pharmacy",
      medication: "Metformin 1000mg daily",
      last_updated: "2025-01-25",
      source_reliability: "medium"
    }
  ]
};

// Example 2: The Data Quality Payload
export const dummyDQRequest = {
  demographics: {
    age: "69", 
    dob: "1955-03-15",
    gender: "M"
  },
  medications: ["Metformin 500mg", "Lisinopril 10mg"],
  allergies: [],
  conditions: ["Type 2 Diabetes"],
  vital_signs: {
    blood_pressure: "340/180", 
    heart_rate: 72
  },
  last_updated: "2024-06-15" 
};