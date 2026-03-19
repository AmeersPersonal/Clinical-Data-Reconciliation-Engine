
from functools import cache
import json
import hashlib
from fastapi import HTTPException
from openai import AsyncOpenAI, OpenAIError
from models import *
from dotenv import load_dotenv
import os

load_dotenv()
key = os.getenv("OPEN_AI_KEY")
client = AsyncOpenAI(api_key=key)
AI_CACHE = {}

def get_ai_cache_key(prefix:str, data:dict):
    data_str = json.dumps(data, sort_keys=True)
    hash_key = hashlib.sha256(data_str.encode()).hexdigest()
    return f"{prefix}_{hash_key}"

async def handle_reconciliation(request: RecordRequest) -> RecordResponse:
    cache_key = get_ai_cache_key("reconciliation", request.model_dump())
    if cache_key in AI_CACHE:
        return AI_CACHE[cache_key]
    
    prompt  = """You are an expert clinical pharmacist AI. Your task is to review conflicting medication 
    records from multiple EHR systems and determine the "most likely truth" for the patient.
    
    Rules:
    1. Consider the patient's age, conditions, and recent labs (e.g., eGFR impacting dosing).
    2. Weigh the reliability of the source (e.g., High vs Medium).
    3. Look at the last_updated or last_filled dates; newer is generally better, but clinical context overrides.
    4. Provide a confidence score (0.0 to 1.0).
    5. Provide a clear, human-readable reasoning explaining why you chose this medication and dose.
    """
    user_prompt = f"Patient Context:{request.patient_context.model_dump_json()} \n conflicting records: {json.dumps([s.model_dump() for s in request.sources])}"
    #gpt 40 mini for cost effectivness and speed
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": prompt},
                {"role": "user", "content": user_prompt}
            ],
            response_format=RecordResponse,
            max_tokens=1500,
            temperature=0.2
        )
        result = response.choices[0].message.parsed
        AI_CACHE[cache_key] = result
        print(f"Reconciliation Result: {result}")
        return result
    except OpenAIError as e:
        print(f"OpenAI API error: {e}")
        raise HTTPException(status_code=502, detail="AI service error")
    except Exception as e:
        print(f"Error during AI reconciliation: {e}")
        raise HTTPException(status_code=501, detail="AI reconciliation failed")

async def handle_data_quality(request: DataQualityRequest) -> DataQualityResponse:
    cache_key = get_ai_cache_key("data_quality", request.model_dump())
    if cache_key in AI_CACHE:
        return AI_CACHE[cache_key]
    
    prompt = """
    You are a clinical data quality AI engine. Analyze the provided patient record for issues.
    
    Score the record out of 100 overall, and provide a breakdown for:
    - Completeness: Are vital fields like allergies or DOB missing?
    - Accuracy/Clinical Plausibility: Are vital signs physiologically impossible? (e.g., BP of 340/180). Are there drug-disease mismatches?
    - Timeliness: Is the last_updated date older than 6 months?
    
    Flag specific issues and assign them a severity (low, medium, high).
    """
    user_prompt = f"Patient Record:{request.model_dump_json()}"
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": prompt},
                {"role": "user", "content": user_prompt}
            ],
            response_format=DataQualityResponse,
            max_tokens=1500,
            temperature=0.2
        )
        result = response.choices[0].message.parsed
        AI_CACHE[cache_key] = result
        print(f"Data Quality Result: {result}")
        return result
    except OpenAIError as e:
        print(f"OpenAI API error: {e}")
        raise HTTPException(status_code=502, detail="AI service error")
    except Exception as e:
        print(f"Error during AI reconciliation: {e}")
        raise HTTPException(status_code=501, detail="AI reconciliation failed "+resu)




