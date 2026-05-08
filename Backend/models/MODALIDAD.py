from enum import Enum

class Modalidad(str, Enum):
    PRESENCIAL = "Presencial"
    HIBRIDO = "Hibrido"
    VIRTUAL = "Virtual"