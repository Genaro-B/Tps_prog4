from fastapi import APIRouter, Depends, status
from sqlmodel import Session

from core.database import get_session
from modules.common.uow import UnitOfWork
from .schemas import CreateUserRequest, LoginRequest, LoginResponse, UsuarioRead
from .service import AuthService
from .utils import get_current_user, require_roles
from .models import UsuariosDB

router = APIRouter(prefix="/auth", tags=["Auth"])


def get_uow(session: Session = Depends(get_session)):
    return UnitOfWork(session)


@router.post("/login", response_model=LoginResponse)
def login(data: LoginRequest, uow: UnitOfWork = Depends(get_uow)):
    """Autentica un usuario y retorna un token JWT."""
    service = AuthService(uow)
    return service.authenticate(data.username, data.password)


@router.get("/me", response_model=UsuarioRead)
def me(current_user: UsuariosDB = Depends(get_current_user)):
    """Retorna los datos del usuario autenticado."""
    return current_user


@router.post("/register", response_model=UsuarioRead, status_code=status.HTTP_201_CREATED)
def register(
    data: CreateUserRequest,
    uow: UnitOfWork = Depends(get_uow),
    _: UsuariosDB = Depends(require_roles(["ADMIN"])),
):
    """Crea un nuevo usuario con rol CONSULTA. Solo ADMIN."""
    service = AuthService(uow)
    return service.register_user(data.username, data.password)
