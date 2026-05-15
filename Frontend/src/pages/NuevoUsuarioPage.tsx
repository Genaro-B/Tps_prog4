import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

export default function NuevoUsuarioPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const token = Cookies.get('token');
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.detail ?? 'No se pudo crear el usuario.');
      }

      setSuccess(`Usuario "${username}" creado exitosamente con rol CONSULTA.`);
      setUsername('');
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear usuario.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h2 className="text-black font-extrabold text-2xl mb-2 text-center">
        Nuevo Usuario
      </h2>
      <p className="text-sm text-slate-500 text-center mb-6">
        El rol será asignado como <strong>CONSULTA</strong>
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Username */}
        <div className="flex flex-col">
          <label htmlFor="username" className="text-sm font-semibold text-slate-700 mb-1">
            Nombre de usuario
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-slate-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: nuevo_usuario"
            required
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label htmlFor="password" className="text-sm font-semibold text-slate-700 mb-1">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-slate-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Contraseña del nuevo usuario"
            required
            minLength={4}
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm text-center font-semibold bg-red-50 p-2 rounded-lg">{error}</p>
        )}

        {/* Success */}
        {success && (
          <div className="text-green-700 text-sm text-center font-semibold bg-green-50 p-2 rounded-lg">
            <p>{success}</p>
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="mt-2 text-blue-600 hover:text-blue-800 underline"
            >
              Volver al inicio
            </button>
          </div>
        )}

        {/* Botón */}
        <button
          type="submit"
          disabled={loading || !!success}
          className={`w-full py-2.5 rounded-lg font-bold text-white transition-colors ${
            loading || success
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Creando...' : 'Crear Usuario'}
        </button>
      </form>
    </section>
  );
}
