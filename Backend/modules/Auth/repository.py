from sqlmodel import Session, select
from typing import List, Optional
from .models import UsuariosDB


class AuthRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_by_username(self, username: str) -> Optional[UsuariosDB]:
        """Busca un usuario por su username."""
        statement = select(UsuariosDB).where(UsuariosDB.username == username)
        return self.session.exec(statement).first()

    def add(self, usuario: UsuariosDB) -> UsuariosDB:
        """Agrega un usuario a la sesión actual."""
        self.session.add(usuario)
        return usuario

    def get_all(self) -> List[UsuariosDB]:
        """Obtiene todos los usuarios."""
        statement = select(UsuariosDB)
        return self.session.exec(statement).all()
