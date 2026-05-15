from typing import Optional
from sqlmodel import Field, SQLModel


class UsuariosDB(SQLModel, table=True):
    __tablename__ = "usuarios_db"

    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(max_length=50, unique=True, index=True)
    password: str = Field(max_length=255)  # hasheado con bcrypt
    rol: str = Field(max_length=20)  # "ADMIN" o "CONSULTA"
