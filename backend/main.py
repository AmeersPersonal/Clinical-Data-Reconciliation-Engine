from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.security.api_key import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware
import ai_handler
from models import (
    RecordRequest, RecordResponse,
    DataQualityRequest, DataQualityResponse
)
from ai_handler import *
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

API_KEY = os.getenv("KEY")
api_key_header = APIKeyHeader(name="X-API-Key", auto_error=True)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_api_key(api_key_header: str = Security(api_key_header)):
    if api_key_header != API_KEY:
        raise HTTPException(status_code=403, detail="Could not validate API Key")
    return api_key_header


@app.post("/api/reconcile/medication", response_model=RecordResponse)
async def reconcile_medication(request: RecordRequest, api_key: str = Depends(get_api_key)):
    try:
        handler = ai_handler()
        result = handler.handle_reconciliation(request)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/validate/data-quality", response_model=DataQualityResponse)
async def validate_data_quality(request: DataQualityRequest, api_key: str = Depends(get_api_key)):
    try:
        handler = ai_handler()
        result = handler.handle_data_quality(request)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

  