from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.business import router as business_router

app = FastAPI(
    title="OmniCore AI - Business API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(business_router)

@app.get("/")
def home():
    return {
        "message": "OmniCore AI Business Backend Running 🚀"
    }