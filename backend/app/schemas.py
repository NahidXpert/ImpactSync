from datetime import date
from pydantic import BaseModel, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    organization: str = Field(min_length=2, max_length=120)
    description: str = Field(min_length=5)
    category: str
    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)
    radius_km: float = Field(gt=0, le=500)
    beneficiary_group: str
    resource_type: str
    resource_quantity: int = Field(gt=0)
    start_date: date
    end_date: date
    status: str = "Active"

    def validate_dates(self):
        if self.end_date < self.start_date:
            raise ValueError("end_date must be on or after start_date")


class ProjectUpdate(ProjectCreate):
    pass
