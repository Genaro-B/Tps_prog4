import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { Participante, ParticipanteFormData } from '../types/Participante';
import Cookies from 'js-cookie';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';
const ENDPOINT = `${API_URL}/participantes`;

type ParticipantesAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Participante[] }
  | { type: 'LOAD_FAILURE'; payload: string }
  | { type: 'ADD_PARTICIPANTE'; payload: Participante }
  | { type: 'REMOVE_PARTICIPANTE'; payload: number }
  | { type: 'UPDATE_PARTICIPANTE'; payload: Participante }
  | { type: 'SET_EDITING_PARTICIPANTE'; payload: Participante | null };

interface ParticipantesContextValue {
  participantes: Participante[];
  loading: boolean;
  error: string | null;
  selectedParticipante: Participante | null;
  agregarParticipante: (data: ParticipanteFormData) => Promise<Participante | undefined>;
  editarParticipante: (id: number, data: ParticipanteFormData) => Promise<Participante | undefined>;
  eliminarParticipante: (id: number) => Promise<boolean>;
  recargarParticipantes: () => Promise<void>;
  seleccionarParticipante: (participante: Participante | null) => void;
}

const ParticipantesContext = createContext<ParticipantesContextValue | undefined>(undefined);

interface ParticipantesState {
  participantes: Participante[];
  loading: boolean;
  error: string | null;
  selectedParticipante: Participante | null;
}

const initialState: ParticipantesState = {
  participantes: [],
  loading: true,
  error: null,
  selectedParticipante: null,
};

const participantesReducer = (state: ParticipantesState, action: ParticipantesAction): ParticipantesState => {
  console.log('[participantesReducer] Action:', action.type, action);
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: null };
    case 'LOAD_SUCCESS':
      console.log('[LOAD_SUCCESS] Participantes cargados:', action.payload.length);
      return { ...state, loading: false, participantes: action.payload, error: null };
    case 'LOAD_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_PARTICIPANTE':
      return {
        ...state,
        loading: false,
        error: null,
        participantes: [...state.participantes, action.payload],
      };
    case 'REMOVE_PARTICIPANTE':
      return {
        ...state,
        loading: false,
        error: null,
        participantes: state.participantes.filter((participante) => participante.id !== action.payload),
      };
    case 'UPDATE_PARTICIPANTE':
      console.log('[UPDATE_PARTICIPANTE] Actualizando participante ID:', action.payload.id, action.payload);
      return {
        ...state,
        loading: false,
        error: null,
        participantes: state.participantes.map((participante) =>
          participante.id === action.payload.id ? action.payload : participante
        ),
      };
    case 'SET_EDITING_PARTICIPANTE':
      console.log('[SET_EDITING_PARTICIPANTE]', action.payload);
      return {
        ...state,
        selectedParticipante: action.payload,
      };
    default:
      return state;
  }
};

const normalizarValor = (valor: string): string => valor.toLowerCase();

const mapBackendToFrontend = (backend: any): Participante => ({
  id: backend.id,
  nombre: backend.nombre,
  email: backend.email,
  edad: backend.edad,
  pais: backend.pais,
  modalidad: normalizarValor(backend.modalidad),
  tecnologias: backend.tecnologias ?? [],
  nivel: normalizarValor(backend.experiencia ?? backend.nivel ?? 'principiante'),
  aceptaTerminos: backend.acepta_terminos ?? backend.aceptaTerminos ?? false,
});

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(participantesReducer, initialState);

  const recargarParticipantes = async () => {
    dispatch({ type: 'LOAD_START' });

    try {
      const token = Cookies.get('token');
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(ENDPOINT, { headers });
      if (!response.ok) {
        throw new Error('Error al cargar participantes');
      }
      const data = await response.json();
      const participantes = data.map(mapBackendToFrontend);
      dispatch({ type: 'LOAD_SUCCESS', payload: participantes });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'LOAD_FAILURE', payload: 'No se pudieron cargar los participantes desde el backend.' });
    }
  };

  const agregarParticipante = async (formData: ParticipanteFormData) => {
    dispatch({ type: 'LOAD_START' });

    const payload = {
      nombre: formData.nombre,
      email: formData.email,
      edad: formData.edad,
      pais: formData.pais,
      modalidad: formData.modalidad,
      tecnologias: formData.tecnologias,
      experiencia: formData.nivel,
      acepta_terminos: formData.aceptaTerminos,
    };

    try {
      const token = Cookies.get('token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('No se pudo crear el participante.');
      }

      const created = await response.json();
      const participante = mapBackendToFrontend(created);
      dispatch({ type: 'ADD_PARTICIPANTE', payload: participante });
      
      // Recargar participantes para asegurar sincronización con backend
      await recargarParticipantes();
      return participante;
    } catch (err) {
      console.error(err);
      dispatch({ type: 'LOAD_FAILURE', payload: 'No se pudo guardar el participante en el backend.' });
      return undefined;
    }
  };

  const editarParticipante = async (id: number, formData: ParticipanteFormData) => {
    dispatch({ type: 'LOAD_START' });

    const payload = {
      nombre: formData.nombre,
      email: formData.email,
      edad: formData.edad,
      pais: formData.pais,
      modalidad: formData.modalidad,
      tecnologias: formData.tecnologias,
      experiencia: formData.nivel,
      acepta_terminos: formData.aceptaTerminos,
    };

    try {
      console.log('[editarParticipante] Enviando PATCH a', `${ENDPOINT}/${id}`, payload);
      const token = Cookies.get('token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(`${ENDPOINT}/${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('No se pudo actualizar el participante.');
      }

      const updated = await response.json();
      console.log('[editarParticipante] Respuesta del backend:', updated);
      const participante = mapBackendToFrontend(updated);
      console.log('[editarParticipante] Participante mapeado:', participante);
      dispatch({ type: 'UPDATE_PARTICIPANTE', payload: participante });
      dispatch({ type: 'SET_EDITING_PARTICIPANTE', payload: null });
      console.log('[editarParticipante] Recargan do participantes...');
      
      // Recargar participantes para asegurar sincronización con backend
      await recargarParticipantes();
      console.log('[editarParticipante] Recargar completado');
      return participante;
    } catch (err) {
      console.error('[editarParticipante] Error:', err);
      dispatch({ type: 'LOAD_FAILURE', payload: 'No se pudo actualizar el participante en el backend.' });
      return undefined;
    }
  };

  const seleccionarParticipante = (participante: Participante | null) => {
    dispatch({ type: 'SET_EDITING_PARTICIPANTE', payload: participante });
  };

  const eliminarParticipante = async (id: number) => {
    dispatch({ type: 'LOAD_START' });

    try {
      const token = Cookies.get('token');
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(`${ENDPOINT}/${id}`, {
        method: 'DELETE',
        headers,
      });

      if (!response.ok) {
        throw new Error('No se pudo eliminar el participante');
      }

      dispatch({ type: 'REMOVE_PARTICIPANTE', payload: id });
      return true;
    } catch (err) {
      console.error(err);
      dispatch({ type: 'LOAD_FAILURE', payload: 'No se pudo eliminar el participante en el backend.' });
      return false;
    }
  };

  useEffect(() => {
    recargarParticipantes();
  }, []);

  return (
    <ParticipantesContext.Provider
      value={{
        participantes: state.participantes,
        loading: state.loading,
        error: state.error,
        selectedParticipante: state.selectedParticipante,
        agregarParticipante,
        editarParticipante,
        eliminarParticipante,
        recargarParticipantes,
        seleccionarParticipante,
      }}
    >
      {children}
    </ParticipantesContext.Provider>
  );
};

export const useParticipantes = () => {
  const context = useContext(ParticipantesContext);
  if (!context) {
    throw new Error('useParticipantes debe usarse dentro de ParticipantesProvider');
  }
  return context;
};
