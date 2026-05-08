import { Formulario } from '../features/Formulario';

export default function NuevoParticipantePage() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm" id="formulario">
      <h2 className='text-black font-extrabold'>Formulario de Registro</h2>
      <Formulario />
    </section>
  );
}
