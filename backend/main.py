from fastapi import FastAPI

app = FastAPI(title="InsightLens API")


@app.get("/")
def home():
    return {"message": "InsightLens backend chal raha hai", "status": "ok"}