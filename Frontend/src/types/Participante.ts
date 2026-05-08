export interface ParticipanteFormData {
    nombre: string;
    email: string;
    edad: number;
    pais: string;
    modalidad: string;
    tecnologias: string[];
    nivel: string;
    aceptaTerminos: boolean;
}

export interface Participante extends ParticipanteFormData {
    id: number;
}