from sqlmodel import Session
from typing import Optional, Type
from types import TracebackType
from core.database import engine # O donde tengas tu engine de SQLModel
# Importamos los repositorios de cada módulo
from modules.Participantes.repository import ParticipanteRepository
# from modules.categoria.repository import CategoriaRepository # Ejemplo para otros módulos

class UnitOfWork:
    def __init__(self, session: Session):
        """
        Iniciamos el UoW con una sesión de SQLModel.
        """
        self.session = session
        # Inyectamos la misma sesión en todos los repositorios
        # Esto garantiza que todos operen bajo la misma transacción
        self.participantes = ParticipanteRepository(self.session)
        # self.categorias = CategoriaRepository(self.session)

    def __enter__(self):
        """Preparamos el context manager."""
        return self

    def __exit__(self, exc_type: Optional[Type[BaseException]], exc_val: Optional[BaseException], exc_tb: Optional[TracebackType]):
        """
        Al salir del bloque 'with', si no hubo excepciones, hacemos commit.
        Si algo falló, hacemos rollback automáticamente.
        """
        if exc_type:
            self.rollback()
        else:
            self.commit()

    def commit(self):
        """Confirma los cambios en la base de datos."""
        self.session.commit()

    def rollback(self):
        """Revierte los cambios en caso de error."""
        self.session.rollback()

    def refresh(self, obj):
        """
        Utilidad para refrescar un objeto con los datos de la DB 
        (ej: obtener el ID generado tras el commit).
        """
        self.session.refresh(obj)