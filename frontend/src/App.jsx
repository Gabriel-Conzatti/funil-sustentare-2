import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import Login from './pages/Login';
import Agendamentos from './pages/Agendamentos';
import Prospeccoes from './pages/Prospeccoes';
import AdminUsuarios from './pages/AdminUsuarios';
import Perfil from './pages/Perfil';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/agendamentos"
        element={
          <ProtectedRoute>
            <AppLayout><Agendamentos /></AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/prospeccoes"
        element={
          <ProtectedRoute>
            <AppLayout><Prospeccoes /></AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/usuarios"
        element={
          <ProtectedRoute somenteAdmin>
            <AppLayout><AdminUsuarios /></AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <AppLayout><Perfil /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Navigate to="/agendamentos" replace />} />
      <Route path="*" element={<Navigate to="/agendamentos" replace />} />
    </Routes>
  );
}
