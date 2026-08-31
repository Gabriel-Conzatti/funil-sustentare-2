import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppLayout({ children }) {
  const { usuario, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const sair = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">S</span>
          <span className="brand-text">Sustentare</span>
        </div>

        <nav className="nav">
          <NavLink to="/agendamentos" className="nav-item">Agendamentos</NavLink>
          <NavLink to="/prospeccoes" className="nav-item">Prospecções</NavLink>
          {isAdmin && (
            <NavLink to="/admin/usuarios" className="nav-item">Usuários</NavLink>
          )}
          <NavLink to="/perfil" className="nav-item">Meu perfil</NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="usuario-box">
            <span className="usuario-cor" style={{ background: usuario?.cor || '#6c93f0' }} />
            <div>
              <div className="usuario-nome">{usuario?.nome}</div>
              <div className="usuario-role">{usuario?.role}</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-block" onClick={sair}>Sair</button>
        </div>
      </aside>

      <main className="conteudo">{children}</main>
    </div>
  );
}
