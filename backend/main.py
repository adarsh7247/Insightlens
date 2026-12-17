from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import query, upload

app = FastAPI(title="InsightLens API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(query.router)


@app.get("/")
def home():
    return {"message": "InsightLens backend chal raha hai", "status": "ok"}