from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine
from .database import Base
from .models import Project, Community
from .seed import seed_database
from .routes.projects import router as projects_router
from .routes.analysis import router as analysis_router

Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(title="ImpactSync API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173","http://127.0.0.1:5173",
        "http://localhost:5174","http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects_router)
app.include_router(analysis_router)


@app.get("/api/health")
def health():
    return {"status":"ok","service":"ImpactSync API"}
