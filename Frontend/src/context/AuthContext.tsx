import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import Cookies from 'js-cookie';
import type { Usuario, LoginResponse } from '../types/Usuario';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

// --- Estado ---

interface AuthState {
  user: Usuario | null;
  isAuthenticated: boolean;
  loading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: true,
};

// --- Acciones ---

type AuthAction =
  | { type: 'AUTH_LOADING' }
  | { type: 'AUTH_SUCCESS'; payload: Usuario }
  | { type: 'AUTH_FAILURE' }
  | { type: 'LOGOUT' };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_LOADING':
      return { ...state, loading: true };
    case 'AUTH_SUCCESS':
      return { user: action.payload, isAuthenticated: true, loading: false };
    case 'AUTH_FAILURE':
      return { user: null, isAuthenticated: false, loading: false };
    case 'LOGOUT':
      return { user: null, isAuthenticated: false, loading: false };
    default:
      return state;
  }
};

// --- Context ---

interface AuthContextValue {
  user: Usuario | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// --- Provider ---

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (username: string, password: string): Promise<boolean> => {
    dispatch({ type: 'AUTH_LOADING' });

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        dispatch({ type: 'AUTH_FAILURE' });
        return false;
      }

      const data: LoginResponse = await response.json();
      Cookies.set('token', data.access_token);

      const usuario: Usuario = {
        id: 0,
        username: data.username,
        rol: data.rol,
      };

      dispatch({ type: 'AUTH_SUCCESS', payload: usuario });
      return true;
    } catch {
      dispatch({ type: 'AUTH_FAILURE' });
      return false;
    }
  };

  const logout = () => {
    Cookies.remove('token');
    dispatch({ type: 'LOGOUT' });
  };

  // Verificar sesión al montar
  useEffect(() => {
    const verificarSesion = async () => {
      const token = Cookies.get('token');
      if (!token) {
        dispatch({ type: 'AUTH_FAILURE' });
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          Cookies.remove('token');
          dispatch({ type: 'AUTH_FAILURE' });
          return;
        }

        const data: Usuario = await response.json();
        dispatch({ type: 'AUTH_SUCCESS', payload: data });
      } catch {
        Cookies.remove('token');
        dispatch({ type: 'AUTH_FAILURE' });
      }
    };

    verificarSesion();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// --- Hook personalizado ---

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};
