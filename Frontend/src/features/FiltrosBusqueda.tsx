import { useFiltros } from '../context/FiltrosContext';

export const FiltrosBusqueda = () => {
    // Traemos tanto los filtros actuales como la función para actualizarlos
    const { filtros, actualizarFiltros } = useFiltros(); 

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        
        // Actualizamos el contexto global inmediatamente en cada cambio
        actualizarFiltros({ 
            ...filtros, 
            [name]: value 
        });
    };

    return (
        <div className="busqueda p-4">
            <h3 className='text-black font-extrabold mb-4'>Filtros de Búsqueda</h3>
            
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex flex-col">
                    <label htmlFor="nombre" className="text-sm font-semibold text-gray-700">Buscar por Nombre:</label>
                    <input 
                        type="text"
                        name="nombre" 
                        id="nombre"
                        value={filtros.nombre} // Conectado al contexto
                        onChange={handleChange} 
                        placeholder="Ej: Juan Pérez" 
                        className="border p-2 rounded" 
                    />
                </div>
                
                <div className="flex flex-col">
                    <label htmlFor="modalidad" className="text-sm font-semibold text-gray-700">Modalidad:</label>
                    <select 
                        name="modalidad" 
                        id="modalidad"
                        value={filtros.modalidad} // Conectado al contexto
                        onChange={handleChange} 
                        className="border p-2 rounded"
                    >
                        <option value="todas">Todas</option>
                        <option value="presencial">Presencial</option>
                        <option value="virtual">Virtual</option>
                        <option value="hibrido">Híbrido</option>
                    </select>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="nivel" className="text-sm font-semibold text-gray-700">Experiencia / Nivel:</label>
                    <select 
                        name="nivel" 
                        id="nivel"
                        value={filtros.nivel} // Conectado al contexto
                        onChange={handleChange} 
                        className="border p-2 rounded"
                    >
                        <option value="todos">Todos</option>
                        <option value="principiante">Principiante</option>
                        <option value="intermedio">Intermedio</option>
                        <option value="avanzado">Avanzado</option>
                    </select>
                </div>
            </div>
        </div>
    );
};