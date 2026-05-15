import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between md:rounded-xl mb-8">
      <div className="flex items-center gap-2">
        <span className="font-extrabold text-xl tracking-tight">Evento 2026</span>
        {isAuthenticated && user && (
          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-slate-600">
            <span className="text-sm text-slate-300">{user.username}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                user.rol === 'ADMIN'
                  ? 'bg-yellow-400 text-yellow-900'
                  : 'bg-blue-400 text-blue-900'
              }`}
            >
              {user.rol}
            </span>
          </div>
        )}
      </div>
      {/* Burger button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded hover:bg-slate-800 focus:outline-none"
        onClick={() => setOpen(!open)}
        aria-label="Abrir menú"
      >
        <span className={`block w-6 h-0.5 bg-white mb-1 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white mb-1 transition-all ${open ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>
      {/* Links */}
      <div className={`flex-col md:flex-row md:flex gap-4 md:gap-6 items-center absolute md:static top-16 left-0 w-full md:w-auto bg-slate-900 md:bg-transparent z-20 transition-all ${open ? 'flex' : 'hidden md:flex'}`}>
        <Link
          to="/home"
          className="block px-4 py-2 md:p-0 hover:text-blue-400"
          onClick={() => setOpen(false)}
        >
          Home
        </Link>
        {user?.rol === 'ADMIN' && (
          <>
            <Link
              to="/nuevo"
              className="block px-4 py-2 md:p-0 hover:text-blue-400"
              onClick={() => setOpen(false)}
            >
              Nuevo Participante
            </Link>
            <Link
              to="/nuevo-usuario"
              className="block px-4 py-2 md:p-0 hover:text-blue-400"
              onClick={() => setOpen(false)}
            >
              Nuevo Usuario
            </Link>
          </>
        )}
        {isAuthenticated && (
          <button
            onClick={() => {
              setOpen(false);
              handleLogout();
            }}
            className="block px-4 py-2 md:p-0 hover:text-red-400 text-left w-full md:w-auto"
          >
            Cerrar Sesión
          </button>
        )}
        {isAuthenticated && user && (
          <div className="md:hidden flex items-center gap-2 px-4 py-2 border-t border-slate-700">
            <span className="text-sm text-slate-300">{user.username}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                user.rol === 'ADMIN'
                  ? 'bg-yellow-400 text-yellow-900'
                  : 'bg-blue-400 text-blue-900'
              }`}
            >
              {user.rol}
            </span>
          </div>
        )}
      </div>
    </nav>
  );
};
