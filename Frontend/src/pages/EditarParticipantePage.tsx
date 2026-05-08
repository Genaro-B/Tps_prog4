import { Formulario } from '../features/Formulario';

export default function EditarParticipantePage() {
  // El Formulario ya maneja la edición según el participante seleccionado
  return (
    <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm" id="formulario">
      <h2 className='text-black font-extrabold'>Editar Participante</h2>
      <Formulario />
    </section>
  );
}
