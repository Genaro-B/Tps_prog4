import { TarjetaParticipante } from "../components/TarjetaParticipante";
import { useParticipantes } from "../context/ParticipantesContext";
import { useFiltros } from "../context/FiltrosContext";

export const ListaParticipantes = ({ loading }: { loading: boolean }) => {
    const { participantes, eliminarParticipante, seleccionarParticipante } = useParticipantes();
    const { filtros } = useFiltros();

    // Aplicar filtros a los participantes
    const participantesFiltrados = participantes.filter((p) => {
        // Filtro por nombre (búsqueda case-insensitive)
        const coincideNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
        
        // Filtro por modalidad
        const coincideModalidad = filtros.modalidad === 'todas' || p.modalidad === filtros.modalidad;
        
        // Filtro por nivel
        const coincideNivel = filtros.nivel === 'todos' || p.nivel === filtros.nivel;
        
        return coincideNombre && coincideModalidad && coincideNivel;
    });

    if (loading) {
        return (
            <div className="w-full p-4 text-slate-100 bg-slate-800 rounded-xl">
                Cargando participantes...
            </div>
        );
    }

    return (
        <div className="w-full p-4">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">
                Participantes Registrados
            </h2>
            
            {/* Configuración de la Grilla Responsiva */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {participantesFiltrados.map((p) => (
                    <TarjetaParticipante
              key={p.id}
              participante={p}
              onEliminar={eliminarParticipante}
              onEditar={seleccionarParticipante}
            />
                ))}
            </div>

            {participantesFiltrados.length === 0 && participantes.length > 0 && (
                <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl">
                    <p className="text-slate-400">No hay usuarios que coincidan con la búsqueda.</p>
                </div>
            )}

            {participantes.length === 0 && (
                <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl">
                    <p className="text-slate-400">No hay participantes registrados todavía.</p>
                </div>
            )}
        </div>
    );
};