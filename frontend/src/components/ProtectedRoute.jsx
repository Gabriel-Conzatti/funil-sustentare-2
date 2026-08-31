import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, somenteAdmin = false }) {
  const { usuario, carregando, isAdmin } = useAuth();
  const location = useLocation();

  if (carregando) {
    return <div className="tela-carregando">Carregando...</div>;
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (somenteAdmin && !isAdmin) {
    return <Navigate to="/agendamentos" replace />;
  }

  return children;
}
