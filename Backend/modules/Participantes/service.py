from typing import List, Optional
from fastapi import HTTPException, status
from modules.common.uow import UnitOfWork
from .models import Participante
from .schemas import ParticipanteCreate, ParticipanteUpdate
from datetime import datetime, timezone

class ParticipanteService:
    def __init__(self, uow: UnitOfWork):
        self.uow = uow

    def get_all(self, skip: int = 0, limit: int = 100) -> List[Participante]:
        """Consulta todos los participantes a través del repositorio."""
        return self.uow.participantes.get_all(skip=skip, limit=limit)

    def get_all_including_deleted(self, skip: int = 0, limit: int = 100) -> List[Participante]:
        """Consulta todos los participantes, incluidos los borrados lógicamente."""
        return self.uow.participantes.get_all_including_deleted(skip=skip, limit=limit)

    def get_by_id(self, participante_id: int) -> Optional[Participante]:
        """Obtiene un participante por su ID."""
        return self.uow.participantes.get_by_id(participante_id)

    def create(self, data: ParticipanteCreate) -> Participante:
        """
        Registra un participante con lógica de validación.
        """
        with self.uow:
            # 1. Validación de negocio
            existing = self.uow.participantes.get_by_email(data.email)
            if existing:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="El email ya se encuentra registrado."
                )

            # 2. Mapeo
            db_participante = Participante(**data.model_dump())
            
            # 3. Persistencia
            self.uow.participantes.add(db_participante)

        # Al salir del 'with', se hace el commit automáticamente y el objeto queda persistente
        return db_participante

    def update(self, participante_id: int, data: ParticipanteUpdate) -> Optional[Participante]:
        """
        Actualiza parcialmente los datos del participante.
        """
        with self.uow:
            db_participante = self.uow.participantes.get_by_id(participante_id)
            if not db_participante:
                return None

            # Actualizamos solo los campos que vienen en el request
            update_data = data.model_dump(exclude_unset=True)
            for key, value in update_data.items():
                setattr(db_participante, key, value)
        
        # Al salir del with, se hace commit automáticamente
        return db_participante

    def soft_delete(self, participante_id: int) -> bool:
        """
        Marca un participante como eliminado (Soft Delete).
        """
        with self.uow:
            db_participante = self.uow.participantes.get_by_id(participante_id)
            if not db_participante:
                return False
            
            # Seteamos la fecha de borrado (esto lo excluye de get_all y get_by_id)
            db_participante.deleted_at = datetime.now(timezone.utc)
            return True