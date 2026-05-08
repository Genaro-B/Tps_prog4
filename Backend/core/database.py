import os
from dotenv import load_dotenv
from sqlmodel import create_engine, SQLModel, Session
from sqlalchemy.pool import QueuePool

# Cargamos variables de entorno (.env)
load_dotenv()

# Obtenemos la URL de la base de datos
DATABASE_URL = os.getenv("DATABASE_URL")

# Creamos el engine de SQLAlchemy/SQLModel
# Para PostgreSQL en producción/desarrollo serio, usamos QueuePool para gestionar conexiones
engine = create_engine(
    DATABASE_URL,
    echo=True,  # Habilitado para ver el SQL y debugging
    poolclass=QueuePool,
    pool_size=5,
    max_overflow=10
)

def init_db():
    """
    Crea las tablas en la base de datos.
    Nota: Una vez que uses Alembic, este método es opcional, 
    ya que Alembic manejará las migraciones.
    """
    import modules.Participantes.models  # Importante importar modelos para que SQLModel los vea
    SQLModel.metadata.create_all(engine)

def get_session():
    """
    Generador de sesiones para FastAPI (Dependency Injection).
    Asegura que cada request tenga su propia sesión y se cierre al finalizar.
    """
    with Session(engine) as session:
        yield session