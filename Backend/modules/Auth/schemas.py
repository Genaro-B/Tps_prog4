from pydantic import BaseModel


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str
    rol: str


class CreateUserRequest(BaseModel):
    username: str
    password: str


class UsuarioRead(BaseModel):
    id: int
    username: str
    rol: str

    class Config:
        from_attributes = True
