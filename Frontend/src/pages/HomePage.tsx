import { ListaParticipantes } from '../features/ListaParticipantes';
import { FiltrosBusqueda } from '../features/FiltrosBusqueda';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-8">
      <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
        <FiltrosBusqueda />
      </section>
      {user?.rol === 'ADMIN' && (
        <div className="flex justify-end mb-4">
          <Link
            to="/nuevo"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Nuevo participante
          </Link>
        </div>
      )}
      <section id="listaParticipantes">
        <ListaParticipantes loading={false} />
      </section>
    </div>
  );
}
