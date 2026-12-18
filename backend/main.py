from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import agent, ask, query, upload
# Create the FastAPI application.
app = FastAPI(title="InsightLens API")

# Allow the frontend (localhost:3000) to talk to this backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect each route file to the app.
app.include_router(upload.router)  # POST /upload - CSV upload
app.include_router(query.router)   # POST /query  - raw SQL
app.include_router(ask.router)     # POST /ask    - Hinglish question
app.include_router(agent.router)  # POST /agent

# Health check: open http://127.0.0.1:8000 to see this message.
@app.get("/")
def home():
    return {"message": "InsightLens backend running", "status": "ok"}