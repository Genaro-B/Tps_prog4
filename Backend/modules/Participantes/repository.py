from sqlmodel import Session, col, select
from typing import List, Optional
from .models import Participante

class ParticipanteRepository:
    def __init__(self, session: Session):
        self.session = session

    def add(self, participante: Participante) -> Participante:
        """Agrega un participante a la sesión actual."""
        self.session.add(participante)
        return participante

    def get_by_id(self, participante_id: int) -> Optional[Participante]:
        """Busca un participante activo por su ID."""
        statement = select(Participante).where(
            Participante.id == participante_id, 
            col(Participante.deleted_at).is_(None)
        )
        return self.session.exec(statement).first()

    def get_all(self, skip: int = 0, limit: int = 100) -> List[Participante]:
        """Obtiene todos los participantes que no han sido borrados lógicamente."""
        statement = (
            select(Participante)
            .where(col(Participante.deleted_at).is_(None))
            .offset(skip)
            .limit(limit)
        )
        return self.session.exec(statement).all()

    def get_all_including_deleted(self, skip: int = 0, limit: int = 100) -> List[Participante]:
        """Obtiene todos los participantes, incluyendo los que tienen fecha de borrado."""
        statement = (
            select(Participante)
            .offset(skip)
            .limit(limit)
        )
        return self.session.exec(statement).all()
    
    def get_by_email(self, email: str) -> Optional[Participante]:
        """Utilidad extra: buscar por email es común en participantes."""
        statement = select(Participante).where(
            Participante.email == email,
            col(Participante.deleted_at).is_(None)
        )
        return self.session.exec(statement).first()