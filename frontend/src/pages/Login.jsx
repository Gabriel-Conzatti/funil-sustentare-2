import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mensagemErro } from '../utils/constants';

export default function Login() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Ja autenticado: nao mostra o login
  if (usuario) {
    return <Navigate to="/agendamentos" replace />;
  }

  const destino = location.state?.from?.pathname || '/agendamentos';

  const submeter = async (e) => {
    e.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await login(email.trim(), senha);
      navigate(destino, { replace: true });
    } catch (err) {
      setErro(mensagemErro(err, 'E-mail ou senha inválidos.'));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submeter}>
        <div className="login-brand">
          <span className="brand-mark grande">S</span>
          <h1>Sustentare CRM</h1>
          <p>Acesse com suas credenciais</p>
        </div>

        {erro && <div className="alerta alerta-erro">{erro}</div>}

        <label className="campo">
          <span>E-mail</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
            autoFocus
          />
        </label>

        <label className="campo">
          <span>Senha</span>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <button className="btn btn-primary btn-block" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
