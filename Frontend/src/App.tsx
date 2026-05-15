

import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NuevoParticipantePage from './pages/NuevoParticipantePage';
import NuevoUsuarioPage from './pages/NuevoUsuarioPage';
import EditarParticipantePage from './pages/EditarParticipantePage';
import { Navbar } from './components/Navbar';
import { PrivateRoute } from './routes/PrivateRoute';

const ProtectedLayout = () => (
  <PrivateRoute>
    <>
      <Navbar />
      <Outlet />
    </>
  </PrivateRoute>
);

function App() {
  return (
    <main id="root" className="p-4 md:p-8">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route
            path="/nuevo"
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <NuevoParticipantePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/nuevo-usuario"
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <NuevoUsuarioPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/editar/:id"
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <EditarParticipantePage />
              </PrivateRoute>
            }
          />
        </Route>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <section id="spacer" className="h-20"></section>
    </main>
  );
}

export default App;