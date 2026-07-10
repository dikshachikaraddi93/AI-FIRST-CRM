from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine
from app.routers.interactions import router as interaction_router
from app.routers.chat import router as chat_router

app = FastAPI(
    title="AI First CRM HCP Module"
)

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interaction_router)
app.include_router(chat_router)


@app.get("/")
def root():
    return {
        "message": "AI CRM Backend Running"
    }