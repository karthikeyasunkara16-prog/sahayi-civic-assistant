import os
import uuid
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel
from typing import Optional

from engine import engine, SCHEMES

app = FastAPI(
    title="Sahayi Civic Assistant API",
    description="Voice-first civic assistant for scheme discovery, document checklists, and official roleplay rehearsals.",
    version="2.0.0"
)

# Full permissive CORS for local, docker, and remote environments
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    message: str

class ResetRequest(BaseModel):
    session_id: str

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "service": "sahayi-backend",
        "mode": os.getenv("MODE", "mock"),
        "schemes": list(SCHEMES.keys()),
        "gemini_api_configured": bool(os.getenv("GEMINI_API_KEY"))
    }

@app.get("/api/schemes")
def get_schemes():
    return {"schemes": SCHEMES}

@app.post("/api/chat")
def chat(payload: ChatRequest):
    session_id = payload.session_id or str(uuid.uuid4())
    if not payload.message or not payload.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    response = engine.process_message(session_id=session_id, user_text=payload.message)
    return response

@app.post("/api/reset")
def reset_session(payload: ResetRequest):
    sess = engine.reset_session(payload.session_id)
    return {
        "status": "reset_successful",
        "session": sess,
        "message": "Session reset to LISTEN mode"
    }

# Serve static frontend files
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

if os.path.exists(FRONTEND_DIR):
    app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/")
def serve_index():
    index_file = os.path.join(FRONTEND_DIR, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return JSONResponse(content={"error": "Frontend index.html not found"}, status_code=404)

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
