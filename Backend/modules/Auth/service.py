from fastapi import HTTPException, status
from sqlmodel import Session

from modules.common.uow import UnitOfWork
from .models import UsuariosDB
from .schemas import LoginResponse, UsuarioRead
from .utils import create_access_token, hash_password, verify_password


class AuthService:
    def __init__(self, uow: UnitOfWork):
        self.uow = uow

    def authenticate(self, username: str, password: str) -> LoginResponse:
        """
        Autentica un usuario con username y password.
        Retorna un LoginResponse con el JWT.
        """
        with self.uow:
            # 1. Buscar usuario por username
            user = self.uow.auth.get_by_username(username)
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Usuario o contraseña incorrectos",
                    headers={"WWW-Authenticate": "Bearer"},
                )

            # 2. Verificar contraseña
            if not verify_password(password, user.password):
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Usuario o contraseña incorrectos",
                    headers={"WWW-Authenticate": "Bearer"},
                )

            # 3. Crear JWT
            access_token = create_access_token(
                data={
                    "user_id": user.id,
                    "username": user.username,
                    "rol": user.rol,
                }
            )

            # 4. Retornar respuesta
            return LoginResponse(
                access_token=access_token,
                username=user.username,
                rol=user.rol,
            )

    def register_user(self, username: str, password: str) -> UsuarioRead:
        """
        Crea un nuevo usuario con rol CONSULTA.
        Solo disponible para usuarios ADMIN.
        """
        with self.uow:
            # 1. Verificar que no exista
            existing = self.uow.auth.get_by_username(username)
            if existing:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="El nombre de usuario ya existe."
                )

            # 2. Crear usuario
            new_user = UsuariosDB(
                username=username,
                password=hash_password(password),
                rol="CONSULTA",
            )
            self.uow.auth.add(new_user)

        # 3. Retornar datos (sin password)
        return UsuarioRead(
            id=new_user.id,
            username=new_user.username,
            rol=new_user.rol,
        )

    def seed_default_users(self):
        """
        Crea usuarios por defecto si no existen.
        Se ejecuta al iniciar la aplicación.
        """
        with self.uow:
            admin = self.uow.auth.get_by_username("admin")
            if not admin:
                admin_user = UsuariosDB(
                    username="admin",
                    password=hash_password("admin123"),
                    rol="ADMIN",
                )
                self.uow.auth.add(admin_user)

            consulta = self.uow.auth.get_by_username("consulta")
            if not consulta:
                consulta_user = UsuariosDB(
                    username="consulta",
                    password=hash_password("consulta123"),
                    rol="CONSULTA",
                )
                self.uow.auth.add(consulta_user)
