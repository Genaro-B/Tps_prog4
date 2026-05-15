import jwt
import bcrypt
from datetime import datetime, timedelta, timezone
from typing import List, Optional

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlmodel import Session

from core.database import get_session
from .models import UsuariosDB
from .repository import AuthRepository

# --- Configuración JWT ---
SECRET_KEY = "clave-secreta-super-segura-cambiame-en-produccion"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# --- Esquema OAuth2 para recibir el token en el header ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def hash_password(password: str) -> str:
    """Hashea una contraseña con bcrypt."""
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica una contraseña contra su hash."""
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def create_access_token(data: dict) -> str:
    """
    Crea un JWT con expiración.
    El dict 'data' debe contener al menos 'sub' (username).
    """
    payload = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload.update({"exp": expire})
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return token


def verify_token(token: str) -> dict:
    """
    Verifica y decodifica un JWT.
    Retorna el payload si es válido, lanza 401 si no.
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token expirado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido",
            headers={"WWW-Authenticate": "Bearer"},
        )


def get_current_user(
    token: str = Depends(oauth2_scheme),
    session: Session = Depends(get_session),
) -> UsuariosDB:
    """
    Dependencia de FastAPI que extrae el usuario actual a partir del JWT.
    Se usa como: current_user: UsuariosDB = Depends(get_current_user)
    """
    payload = verify_token(token)
    username: Optional[str] = payload.get("username")
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido: no contiene username",
            headers={"WWW-Authenticate": "Bearer"},
        )

    repo = AuthRepository(session)
    user = repo.get_by_username(username)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user


def require_roles(roles: List[str]):
    """
    Fábrica de dependencias que valida que el usuario autenticado
    tenga uno de los roles especificados.

    Uso:
        @router.get("/algo")
        def endpoint(current_user: UsuariosDB = Depends(require_roles(["ADMIN"]))):
            ...
    """
    def role_dependency(current_user: UsuariosDB = Depends(get_current_user)) -> UsuariosDB:
        if current_user.rol not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Acceso denegado. Se requiere uno de estos roles: {', '.join(roles)}",
            )
        return current_user

    return role_dependency
