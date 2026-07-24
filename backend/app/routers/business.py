from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.ai.gemma_client import generate_response
from app.ai.business_prompts import marketing_prompt, sales_analysis_prompt

router = APIRouter(prefix="/api/business", tags=["Business"])


class MarketingRequest(BaseModel):
    prompt: str = Field(..., min_length=1)


class SalesAnalysisRequest(BaseModel):
    prompt: str = Field(..., min_length=1)


@router.post("/marketing")
def marketing(data: MarketingRequest):

    final_prompt = marketing_prompt(data.prompt)

    response = generate_response(final_prompt)

    return {
        "success": True,
        "module": "Marketing Generator",
        "response": response
    }


@router.post("/sales-analysis")
def sales_analysis(data: SalesAnalysisRequest):
    if not data.prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt is required.")

    final_prompt = sales_analysis_prompt(data.prompt)

    try:
        response = generate_response(final_prompt)
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate sales analysis."
        )

    return {
        "success": True,
        "module": "Sales Analysis Generator",
        "response": response
    }