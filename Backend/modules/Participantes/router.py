from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from core.database import get_session
from .service import ParticipanteService
from .schemas import ParticipanteRead, ParticipanteCreate, ParticipanteUpdate
from modules.common.uow import UnitOfWork
from modules.Auth.utils import get_current_user, require_roles
from modules.Auth.models import UsuariosDB

router = APIRouter(prefix="/participantes", tags=["Participantes"])

# Dependencia para obtener el Unit of Work
def get_uow(session: Session = Depends(get_session)):
    return UnitOfWork(session)

@router.get("/", response_model=list[ParticipanteRead])
def read_participantes(
    skip: int = 0, 
    limit: int = 100, 
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN", "CONSULTA"]))
):
    """Obtiene todos los participantes activos con paginación."""
    service = ParticipanteService(uow)
    return service.get_all(skip=skip, limit=limit)

@router.get("/all", response_model=list[ParticipanteRead])
def read_all_participantes(
    skip: int = 0,
    limit: int = 100,
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN", "CONSULTA"]))
):
    """Obtiene todos los participantes, incluidos los borrados lógicamente."""
    service = ParticipanteService(uow)
    return service.get_all_including_deleted(skip=skip, limit=limit)

@router.get("/{participante_id}", response_model=ParticipanteRead)
def read_participante(
    participante_id: int, 
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN", "CONSULTA"]))
):
    """Obtiene un participante específico por ID."""
    service = ParticipanteService(uow)
    participante = service.get_by_id(participante_id)
    if not participante:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Participante no encontrado"
        )
    return participante

@router.post("/", response_model=ParticipanteRead, status_code=status.HTTP_201_CREATED)
def create_participante(
    data: ParticipanteCreate,
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN"]))
):
    """Crea un nuevo participante.""" 
    service = ParticipanteService(uow)
    # El service se encarga de validar si el email ya existe, etc.
    return service.create(data)

@router.patch("/{participante_id}", response_model=ParticipanteRead)
def update_participante(
    participante_id: int, 
    data: ParticipanteUpdate, 
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN"]))
):
    """Actualiza parcialmente un participante."""
    service = ParticipanteService(uow)
    participante = service.update(participante_id, data)
    if not participante:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Participante no encontrado o no pudo actualizarse"
        )
    return participante

@router.delete("/{participante_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_participante(
    participante_id: int, 
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN"]))
):
    """Eliminado lógico de un participante."""
    service = ParticipanteService(uow)
    success = service.soft_delete(participante_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Participante no encontrado"
        )
    return None # 204 No Content no devuelve cuerpo