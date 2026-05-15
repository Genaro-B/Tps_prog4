import { useEffect, useReducer } from 'react';
import { useParticipantes } from '../context/ParticipantesContext';
import type { ParticipanteFormData } from '../types/Participante';

const STORAGE_KEY = 'draft_participante';

const initialState: ParticipanteFormData = {
  nombre: '',
  email: '',
  edad: 0,
  pais: 'Argentina',
  modalidad: 'presencial',
  tecnologias: [],
  nivel: 'principiante',
  aceptaTerminos: false,
};

type FormAction =
  | { type: 'SET_FIELD'; field: keyof ParticipanteFormData; value: string | number | boolean }
  | { type: 'TOGGLE_TECNOLOGIA'; tecnologia: string }
  | { type: 'RESET' }
  | { type: 'SET_ALL'; payload: ParticipanteFormData };

const formReducer = (state: ParticipanteFormData, action: FormAction): ParticipanteFormData => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'TOGGLE_TECNOLOGIA':
      return state.tecnologias.includes(action.tecnologia)
        ? { ...state, tecnologias: state.tecnologias.filter((tech) => tech !== action.tecnologia) }
        : { ...state, tecnologias: [...state.tecnologias, action.tecnologia] };
    case 'RESET':
      return initialState;
    case 'SET_ALL':
      return action.payload;
    default:
      return state;
  }
};

export const Formulario = () => {
    const { agregarParticipante, editarParticipante, selectedParticipante, seleccionarParticipante } = useParticipantes();
    const [formData, dispatch] = useReducer(formReducer, initialState);

    // --- PERSISTENCIA: Cargar datos al montar el componente ---
    useEffect(() => {
        if (selectedParticipante) {
            dispatch({ type: 'SET_ALL', payload: selectedParticipante });
            // Scroll automático al formulario cuando se selecciona editar
            setTimeout(() => {
                const formularioSection = document.getElementById('formulario');
                if (formularioSection) {
                    formularioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
            return;
        }

        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData) as ParticipanteFormData;
                dispatch({ type: 'SET_ALL', payload: parsed });
            } catch {
                localStorage.removeItem(STORAGE_KEY);
            }
        }
    }, [selectedParticipante]);

    // --- PERSISTENCIA: Guardar datos cuando algo cambia ---
    useEffect(() => {localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));}, [formData]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const target = e.target as HTMLInputElement;
        
        if (type === 'checkbox') {
            if (name === 'tecnologia') {
                dispatch({ type: 'TOGGLE_TECNOLOGIA', tecnologia: value });
            } else {
                dispatch({ type: 'SET_FIELD', field: name as keyof ParticipanteFormData, value: target.checked });
            }
            return;
        }

        if (name === 'edad') {
            dispatch({ type: 'SET_FIELD', field: 'edad', value: Number(value) });
            return;
        }

        dispatch({ type: 'SET_FIELD', field: name as keyof ParticipanteFormData, value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // VALIDACIONES
        if (!formData.nombre || !formData.email || formData.edad <= 0) {
            alert('Por favor, completa todos los campos obligatorios.');
            return;
        }

        if (!formData.aceptaTerminos) {
            alert('Debes aceptar los términos y condiciones para registrarte.');
            return;
        }

        const participanteCreado = selectedParticipante
            ? await editarParticipante(selectedParticipante.id, formData)
            : await agregarParticipante(formData);

        if (!participanteCreado) {
            alert('No se pudo guardar el participante. Intenta nuevamente.');
            return;
        }

        dispatch({ type: 'RESET' });
        seleccionarParticipante(null);
        localStorage.removeItem(STORAGE_KEY);
        alert(selectedParticipante ? '¡Edición guardada!' : '¡Registro exitoso!');
        
        // Scroll automático a la lista de participantes después de guardar
        setTimeout(() => {
            const listaSection = document.getElementById('listaParticipantes');
            if (listaSection) {
                listaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 300);
    };

    return (
    <form className="p-4 bg-gray-100 rounded shadow space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold border-b pb-2">Registro</h2>
        
        {/* Nombre */}
        <div className="flex flex-col">
            <label htmlFor="nombre" className="text-sm font-semibold">Nombre:</label>
            <input 
                type="text" id="nombre" name="nombre" 
                className="border p-1 rounded"
                value={formData.nombre} 
                onChange={handleChange} 
            />
        </div>

        {/* Email */}
        <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-semibold">Email: </label>
            <input 
                type="email" id="email" name="email" 
                className="border p-1 rounded"
                value={formData.email} 
                onChange={handleChange} 
            />
        </div>

        {/* Edad */}
        <div className="flex flex-col">
            <label htmlFor="edad" className="text-sm font-semibold">Edad: </label>
            <input 
                type="number" id="edad" name="edad" 
                className="border p-1 rounded"
                value={formData.edad} 
                onChange={handleChange} 
            />
        </div>

        {/* País */}
        <div className="flex flex-col">
            <label htmlFor="pais" className="text-sm font-semibold">País: </label>
            <select name="pais" id="pais" className="border p-1 rounded" value={formData.pais} onChange={handleChange}>
                <option value="Argentina">Argentina</option>
                <option value="Chile">Chile</option>
                <option value="Uruguay">Uruguay</option>
                <option value="Mexico">México</option>
                <option value="Espana">España</option>
            </select>
        </div>

        {/* Modalidad */}
        <fieldset className="border p-2 rounded">
            <legend className="px-2 font-semibold">Modalidad de Asistencia</legend>
            <div className="flex gap-4">
                {['presencial', 'virtual', 'hibrido'].map((mod) => (
                <label key={mod} className="flex items-center gap-1">
                    <input type="radio" name="modalidad" value={mod} checked={formData.modalidad === mod} onChange={handleChange} /> 
                    {mod === 'hibrido' ? 'Híbrido' : mod.charAt(0).toUpperCase() + mod.slice(1)}
                </label>
                ))}
            </div>
        </fieldset>

        {/* Tecnologías */}
        <fieldset className="border p-2 rounded">
            <legend className="px-2 font-semibold">Tecnologías Conocidas</legend>
            <div className="grid grid-cols-2 gap-2">
                {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map((tech) => (
                    <label key={tech} className="flex items-center gap-2">
                        <input 
                            type="checkbox" name="tecnologia" value={tech} 
                            checked={formData.tecnologias.includes(tech)} 
                            onChange={handleChange} 
                        /> {tech}
                    </label>
                ))}
            </div>
        </fieldset>

        {/* Experiencia */}
        <div className="flex flex-col">
            <label htmlFor="experiencia" className="text-sm font-semibold">Nivel de Experiencia: </label>
            <select name="nivel" id="experiencia" className="border p-1 rounded" value={formData.nivel} onChange={handleChange}>
                <option value="principiante">Principiante</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
            </select>
        </div>

        {/* Checkbox de Términos */}
        <div className="flex items-center gap-2 mt-4 p-3 bg-white rounded-lg border border-slate-200">
            <input type="checkbox" id="terminos" name="aceptaTerminos" checked={formData.aceptaTerminos} onChange={handleChange} />
            <label htmlFor="terminos" className="text-sm text-slate-600"> Acepta los términos y condiciones </label>
        </div>
        
        <div className="flex flex-col gap-3">
          <button type='submit' disabled={!formData.aceptaTerminos} className={`w-full py-2 rounded font-bold text-white transition-colors ${ formData.aceptaTerminos ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}>
            <a href="#listaParticipantes">
                {selectedParticipante ? 'Enviar Edición' : 'Enviar Registro'}
            </a>
          </button>
          {selectedParticipante && (
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'RESET' });
                seleccionarParticipante(null);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancelar edición
            </button>
          )}
        </div>
    </form>
    )
}