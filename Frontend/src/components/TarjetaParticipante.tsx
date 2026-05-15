import type { Participante } from "../types/Participante";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface TarjetaProps {
  participante: Participante;
  onEliminar?: (id: number) => void;
  onEditar?: (participante: Participante) => void;
}

export const TarjetaParticipante = ({ participante, onEliminar, onEditar }: TarjetaProps) => {
  const { id, nombre, email, pais, modalidad, tecnologias, nivel } = participante;
  const navigate = useNavigate();
  const { user } = useAuth();

  // Esquema de colores según el nivel
  const obtenerColorNivel = (nivel: string) => {
    switch (nivel.toLowerCase()) {
      case 'principiante':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'intermedio':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'avanzado':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          {/* Nombre en Bold H3 */}
          <h3 className="text-xl font-bold text-slate-900">{nombre}</h3>
          <p className="text-sm text-slate-500 font-medium">{pais}</p>
        </div>
        {/* Nivel con esquema de colores */}
        <span className={`text-xs px-2 py-1 rounded-full font-bold border ${obtenerColorNivel(nivel)}`}>
          {nivel}
        </span>
      </div>

      <div className="space-y-1 mb-4">
        <p className="text-sm text-slate-600 italic">
          <span className="font-semibold not-italic">Modalidad:</span> {modalidad}
        </p>
        <p className="text-sm text-slate-600">{email}</p>
      </div>

      {/* Tecnologías separadas por guiones */}
      <div className="pt-3 border-t border-slate-100">
        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Tecnologías</p>
        <p className="text-sm text-slate-700 font-medium">
          {tecnologias.join(' - ')}
        </p>
      </div>

      {(user?.rol === 'ADMIN' && (onEliminar || onEditar)) && (
        <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-3">
          {user?.rol === 'ADMIN' && onEditar && (
            <button
              type="button"
              onClick={() => {
                onEditar(participante);
                navigate(`/editar/${id}`);
              }}
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Editar
            </button>
          )}
          {user?.rol === 'ADMIN' && onEliminar && (
            <button type="button"
              onClick={() => {
                if (window.confirm(`¿Eliminar a ${nombre} de la lista?`)) {
                  onEliminar(id);
                }
              }}
              className="w-full rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
};