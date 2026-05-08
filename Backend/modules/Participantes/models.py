from typing import Optional, List
from sqlmodel import Field, SQLModel, Column
from models.base import TimestampModel, SoftDeleteModel
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy import Enum as SAEnum
from models.PAIS import Pais
from models.MODALIDAD import Modalidad
from models.TECNOLOGIA import Tecnologia
from models.EXPERIENCIA import Experiencia

class ParticipanteBase(TimestampModel, SoftDeleteModel):
    nombre: str = Field(index=True, max_length=100)
    email: str = Field(index=True, max_length=100, unique=True)
    edad: Optional[int] = None
    pais: Pais = Field(sa_column=Column(SAEnum(Pais)))
    modalidad: Modalidad = Field(sa_column=Column(SAEnum(Modalidad)))
    tecnologias: List[Tecnologia] = Field(default=[],sa_column=Column(ARRAY(SAEnum(Tecnologia))))
    experiencia: Experiencia = Field(sa_column=Column(SAEnum(Experiencia)))
    acepta_terminos: bool = Field(default=False)

class Participante(ParticipanteBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
