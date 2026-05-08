

import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NuevoParticipantePage from './pages/NuevoParticipantePage';
import EditarParticipantePage from './pages/EditarParticipantePage';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <main id="root" className="p-4 md:p-8">
      <Navbar />
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/nuevo" element={<NuevoParticipantePage />} />
        <Route path="/editar/:id" element={<EditarParticipantePage />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
      <section id="spacer" className="h-20"></section>
    </main>
  );
}

export default App;