from pydantic import BaseModel, Field


class UserCreate(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=100
    )
    phone: str = Field(
        min_length=10,
        max_length=15
    )


class UserResponse(BaseModel):
    id: int
    name: str
    phone: str

    model_config = {
        "from_attributes": True
    }
