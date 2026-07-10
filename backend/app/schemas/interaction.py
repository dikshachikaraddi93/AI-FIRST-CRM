from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class InteractionCreate(BaseModel):
    hcp_name: str
    interaction_type: str
    summary: str
    sentiment: Optional[str] = None
    follow_up: Optional[str] = None


class InteractionUpdate(BaseModel):
    hcp_name: Optional[str] = None
    interaction_type: Optional[str] = None
    summary: Optional[str] = None
    sentiment: Optional[str] = None
    follow_up: Optional[str] = None


class InteractionResponse(BaseModel):
    id: int
    hcp_name: str
    interaction_type: str
    summary: str
    sentiment: Optional[str] = None
    follow_up: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True