import { createContext, useContext, useReducer, type ReactNode } from 'react';

// Definimos la forma de nuestros datos
interface Filtros {
  nombre: string;
  modalidad: string;
  nivel: string;
}

type FiltrosAction =
  | { type: 'UPDATE_FILTROS'; payload: Partial<Filtros> }
  | { type: 'RESET_FILTROS' };

interface FiltrosContextType {
  filtros: Filtros;
  actualizarFiltros: (nuevosFiltros: Partial<Filtros>) => void;
  reiniciarFiltros: () => void;
}

const initialFiltros: Filtros = {
  nombre: '',
  modalidad: 'todas',
  nivel: 'todos',
};

const filtrosReducer = (state: Filtros, action: FiltrosAction): Filtros => {
  switch (action.type) {
    case 'UPDATE_FILTROS':
      return { ...state, ...action.payload };
    case 'RESET_FILTROS':
      return initialFiltros;
    default:
      return state;
  }
};

const FiltrosContext = createContext<FiltrosContextType | undefined>(undefined);

export const FiltrosProvider = ({ children }: { children: ReactNode }) => {
  const [filtros, dispatch] = useReducer(filtrosReducer, initialFiltros);

  const actualizarFiltros = (nuevosFiltros: Partial<Filtros>) => {
    dispatch({ type: 'UPDATE_FILTROS', payload: nuevosFiltros });
  };

  const reiniciarFiltros = () => {
    dispatch({ type: 'RESET_FILTROS' });
  };

  return (
    <FiltrosContext.Provider value={{ filtros, actualizarFiltros, reiniciarFiltros }}>
      {children}
    </FiltrosContext.Provider>
  );
};

// Hook personalizado para usar el contexto fácilmente
export const useFiltros = () => {
  const context = useContext(FiltrosContext);
  if (!context) throw new Error("useFiltros debe usarse dentro de un FiltrosProvider");
  return context;
};