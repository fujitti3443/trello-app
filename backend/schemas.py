from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime
from models import StatusEnum


class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    due_date: Optional[date] = None
    status: Optional[StatusEnum] = StatusEnum.todo


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[date] = None
    status: Optional[StatusEnum] = None


class TaskResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    due_date: Optional[date]
    status: StatusEnum
    created_at: datetime

    class Config:
        from_attributes = True
