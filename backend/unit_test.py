from fastapi.testclient import TestClient
from unittest.mock import patch
from main import app
from dotenv import load_dotenv
import os
# Initialize the test client
load_dotenv()
client = TestClient(app)

# The API key we defined in main.py
VALID_HEADERS = {"X-API-Key": os.getenv("OPEN_AI_KEY")}
INVALID_HEADERS = {"X-API-Key": "wrong-password"}

# --- Pre-Made Example Data from the Assessment ---

# Reconciliation Example Input [cite: 21-47]
RECON_PAYLOAD = {
    "patient_context": {
        "age": 67,
        "conditions": ["Type 2 Diabetes", "Hypertension"],
        "recent_labs": {"eGFR": 45}
    },
    "sources": [
        {
            "system": "Hospital EHR",
            "medication": "Metformin 1000mg twice daily",
            "last_updated": "2024-10-15",
            "source_reliability": "high"
        },
        {
            "system": "Primary Care",
            "medication": "Metformin 500mg twice daily",
            "last_updated": "2025-01-20",
            "source_reliability": "high"
        },
        {
            "system": "Pharmacy",
            "medication": "Metformin 1000mg daily",
            "last_filled": "2025-01-25",
            "source_reliability": "medium"
        }
    ]
}

# Data Quality Example Input [cite: 65-73]
DATA_QUALITY_PAYLOAD = {
    "demographics": {"name": "John Doe", "dob": "1955-03-15", "gender": "M"},
    "medications": ["Metformin 500mg", "Lisinopril 10mg"],
    "allergies": [],
    "conditions": ["Type 2 Diabetes"],
    "vital_signs": {"blood_pressure": "340/180", "heart_rate": 72},
    "last_updated": "2024-06-15"
}

# --- The 5 Required Unit Tests ---

# Test 1: Security - Reject missing API key
def test_missing_api_key():
    response = client.post("/api/reconcile/medication", json=RECON_PAYLOAD)
    assert response.status_code == 403
    assert response.json()["detail"] == "Not authenticated"

# Test 2: Security - Reject invalid API key
def test_invalid_api_key():
    response = client.post("/api/reconcile/medication", headers=INVALID_HEADERS, json=RECON_PAYLOAD)
    assert response.status_code == 403
    assert response.json()["detail"] == "Could not validate API Key"

# Test 3: Input Validation - Reject bad data (Pydantic Test)
def test_pydantic_validation_error():
    # Sending a payload missing the required 'sources' array
    bad_payload = {"patient_context": {"age": 67}}
    response = client.post("/api/reconcile/medication", headers=VALID_HEADERS, json=bad_payload)
    assert response.status_code == 422 # 422 Unprocessable Entity means Pydantic caught the error!

# Test 4: Core Logic - Test Reconciliation Endpoint with Mocked AI
# We use @patch to mock the AI service so we don't spend actual OpenAI credits during automated testing!
@patch("main.reconcile_medications_ai")
def test_reconcile_medication_success(mock_ai):
    # Setup what the fake AI should return [cite: 50-60]
    mock_ai.return_value = {
        "reconciled_medication": "Metformin 500mg twice daily",
        "confidence_score": 0.88,
        "reasoning": "Primary care record is most recent clinical encounter...",
        "recommended_actions": ["Update Hospital EHR to 500mg twice daily"],
        "clinical_safety_check": "PASSED"
    }

    response = client.post("/api/reconcile/medication", headers=VALID_HEADERS, json=RECON_PAYLOAD)
    
    assert response.status_code == 200
    data = response.json()
    assert data["reconciled_medication"] == "Metformin 500mg twice daily"
    assert data["confidence_score"] == 0.88

# Test 5: Core Logic - Test Data Quality Endpoint with Mocked AI
@patch("main.validate_data_quality_ai")
def test_validate_data_quality_success(mock_ai):
    # Setup what the fake AI should return [cite: 76-102]
    mock_ai.return_value = {
        "overall_score": 62,
        "breakdown": {
            "completeness": 60,
            "accuracy": 50,
            "timeliness": 70,
            "clinical_plausibility": 40
        },
        "issues_detected": [
            {
                "field": "vital_signs.blood_pressure",
                "issue": "Blood pressure 340/180 is physiologically implausible",
                "severity": "high"
            }
        ]
    }

    response = client.post("/api/validate/data-quality", headers=VALID_HEADERS, json=DATA_QUALITY_PAYLOAD)
    
    assert response.status_code == 200
    data = response.json()
    assert data["overall_score"] == 62
    assert len(data["issues_detected"]) == 1
    assert data["issues_detected"][0]["severity"] == "high"
