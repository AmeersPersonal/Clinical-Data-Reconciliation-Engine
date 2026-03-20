from unittest.mock import Base

from pydantic import BaseModel
from typing import Optional, List, Dict, Any

""" 
POST /api/reconcile/medication
● Input: Array of conflicting medication records from different sources 
● Output: Reconciled "most likely truth" with confidence score and reasoning 
"""
class PatientContext(BaseModel):
    age: Optional[int] = None
    conditions: List[str] = []
    recent_labs: Dict[str, Any] = {}

class Source(BaseModel):
    system: str
    medication: str
    last_filled: Optional[str] = None
    source_reliability: str

class RecordRequest(BaseModel):
    patient_context: PatientContext
    sources: List[Source] 

class RecordResponse(BaseModel):
    reconciled_medication: str
    confidence_score: float
    reasoning: str
    recommended_actions: List[str]
    clinical_safety_check: str

"""
POST /api/validate/data-quality 
● Input: Patient record with various fields 
● Output: Data quality score (0-100) with breakdown by dimension
"""

class Demographics(BaseModel):
    name: str
    dob:str
    gender: str
    
class VitalSigns(BaseModel):
    blood_pressure: Optional[str] = None
    heart_rate: Optional[int] = None

class DataQualityRequest(BaseModel):
    demographics: Demographics
    medications: List[str] = []
    allergies: List[str] = []
    conditions: List[str] = []
    vital_signs: VitalSigns
    last_updated: str

class Breakdown(BaseModel):
    completeness: int
    accuracy: int
    timeliness: int
    clinical_plausibility: int

class Issue(BaseModel):
    field:str
    issue:str
    severity:str

class DataQualityResponse(BaseModel):
    overall_score: int
    breakdown: Breakdown
    issues: List[Issue] 


