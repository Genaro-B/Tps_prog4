import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Si ya está autenticado, redirigir a /home
  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const ok = await login(username, password);

    if (ok) {
      navigate('/home', { replace: true });
    } else {
      setError('Credenciales inválidas');
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mt-8">
      <h2 className="text-black font-extrabold text-2xl mb-6 text-center">
        Iniciar Sesión
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Username */}
        <div className="flex flex-col">
          <label htmlFor="username" className="text-sm font-semibold text-slate-700 mb-1">
            Usuario
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-slate-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ingresá tu usuario"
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
            placeholder="Ingresá tu contraseña"
            required
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm text-center font-semibold">{error}</p>
        )}

        {/* Botón */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2.5 rounded-lg font-bold text-white transition-colors ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Ingresando...' : 'Iniciar Sesión'}
        </button>
      </form>
    </section>
  );
}
