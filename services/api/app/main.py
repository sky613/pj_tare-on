from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="TareOn API", version="0.1.0")


class HealthResponse(BaseModel):
    status: Literal["ok"]


@app.get("/api/v1/health", tags=["health"])
def health() -> HealthResponse:
    return HealthResponse(status="ok")
