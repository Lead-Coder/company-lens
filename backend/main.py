"""Optional server-side, filing-grounded LLM endpoint for CompanyLens."""
import json
import os
from typing import Any

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="CompanyLens API", version="1.0.0")
origins = [x.strip() for x in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["GET", "POST"], allow_headers=["*"])


class AskRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    filing_data: Any


@app.get("/api/health")
def health():
    return {"status": "ok", "llm_configured": bool(os.getenv("OPENAI_API_KEY"))}


@app.post("/api/ask")
async def ask(body: AskRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="Set OPENAI_API_KEY on the server to enable generated answers.")
    base_url = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    context = json.dumps(body.filing_data, ensure_ascii=False, separators=(",", ":"))
    if len(context) > 60000:
        raise HTTPException(status_code=413, detail="Filing context exceeds 60,000 characters. Ask with a smaller filing dataset.")
    payload = {
        "model": model,
        "temperature": 0.1,
        "messages": [
            {"role": "system", "content": "Answer questions using only the supplied company filing JSON. Cite the relevant field paths and values when possible. If the data does not establish an answer, say that clearly. Do not infer missing figures, treat synthetic-looking data as verified, or provide legal, tax, investment, or audit conclusions."},
            {"role": "user", "content": f"FILING JSON:\n{context}\n\nQUESTION:\n{body.question}"},
        ],
    }
    try:
        async with httpx.AsyncClient(timeout=45) as client:
            response = await client.post(f"{base_url}/chat/completions", headers={"Authorization": f"Bearer {api_key}"}, json=payload)
        response.raise_for_status()
        data = response.json()
        answer = data["choices"][0]["message"]["content"]
        return {"answer": answer, "model": model, "grounded_in": "provided filing JSON"}
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail=f"LLM provider returned HTTP {exc.response.status_code}.") from exc
    except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError) as exc:
        raise HTTPException(status_code=502, detail="LLM provider request failed or returned an unexpected response.") from exc
