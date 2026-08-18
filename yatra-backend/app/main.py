from fastapi import FastAPI

from app.core.config import settings
from app.routers import users

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION
)

app.include_router(users.router)


@app.get("/")
def read_root():
    return {"message": f"Welcome to {settings.APP_NAME}"}
