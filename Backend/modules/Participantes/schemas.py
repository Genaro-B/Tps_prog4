from typing import Optional, List, Any
from pydantic import EmailStr, validator
from .models import ParticipanteBase, Pais, Modalidad, Tecnologia, Experiencia


def _normalize_enum(value: Any, enum_class):
    if value is None:
        return None
    if isinstance(value, enum_class):
        return value
    if isinstance(value, str):
        normalized = value.strip().lower()
        for member in enum_class:
            if member.value.lower() == normalized:
                return member
    return value


def _normalize_enum_list(values: Any, enum_class):
    if values is None:
        return None
    if isinstance(values, list):
        return [_normalize_enum(value, enum_class) for value in values]
    return values

# --- ESQUEMAS DE ENTRADA (Validación) ---

class ParticipanteCreate(ParticipanteBase):
    """
    Schema para crear un participante. 
    Hereda todos los campos de ParticipanteBase.
    """
    # Forzamos validación de email más estricta con EmailStr (necesitas: pip install pydantic[email])
    email: EmailStr 

    @validator("pais", pre=True)
    def normalize_pais(cls, v):
        return _normalize_enum(v, Pais)

    @validator("modalidad", pre=True)
    def normalize_modalidad(cls, v):
        return _normalize_enum(v, Modalidad)

    @validator("tecnologias", pre=True)
    def normalize_tecnologias(cls, v):
        return _normalize_enum_list(v, Tecnologia)

    @validator("experiencia", pre=True)
    def normalize_experiencia(cls, v):
        return _normalize_enum(v, Experiencia)
    
    @validator("acepta_terminos")
    def debe_aceptar_terminos(cls, v):
        if v is not True:
            raise ValueError("Es obligatorio aceptar los términos y condiciones.")
        return v

class ParticipanteUpdate(ParticipanteBase):
    """
    Schema para actualizaciones parciales (PATCH).
    Ponemos todos los campos como Optional para que el usuario 
    pueda mandar solo lo que quiere cambiar.
    """
    nombre: Optional[str] = None
    email: Optional[EmailStr] = None
    pais: Optional[Pais] = None
    modalidad: Optional[Modalidad] = None
    tecnologias: Optional[List[Tecnologia]] = None
    experiencia: Optional[Experiencia] = None
    acepta_terminos: Optional[bool] = None

    @validator("pais", pre=True)
    def normalize_pais(cls, v):
        return _normalize_enum(v, Pais)

    @validator("modalidad", pre=True)
    def normalize_modalidad(cls, v):
        return _normalize_enum(v, Modalidad)

    @validator("tecnologias", pre=True)
    def normalize_tecnologias(cls, v):
        return _normalize_enum_list(v, Tecnologia)

    @validator("experiencia", pre=True)
    def normalize_experiencia(cls, v):
        return _normalize_enum(v, Experiencia)

# --- ESQUEMAS DE SALIDA (Respuesta de la API) ---

class ParticipanteRead(ParticipanteBase):
    """
    Schema para devolver los datos. 
    Incluimos el ID y los campos de auditoría.
    """
    id: int
    # created_at y updated_at vienen de TimestampModel (vía ParticipanteBase)
    
    class Config:
        # Esto permite que Pydantic lea los datos aunque vengan 
        # como objetos de SQLAlchemy y no diccionarios.
        from_attributes = True