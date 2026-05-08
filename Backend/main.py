from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel
from modules.Participantes.router import router as participante_router
from core.database import engine

# Definición del Lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):
    # --- Lógica de Inicio (Startup) ---
    SQLModel.metadata.create_all(engine) # Creación de tablas
    
    yield  # Acá vive la app.
    
    # --- Lógica de Cierre (Shutdown) ---
    pass

# Inicialización de la App con lifespan
app = FastAPI(
    title="Sistema de Pedidos API",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(participante_router)

@app.get("/")
def read_root():
    return {"status": "online"} # Endpoint para probar si anda la app.