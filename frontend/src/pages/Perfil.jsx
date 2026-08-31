import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { mensagemErro } from '../utils/constants';

export default function Perfil() {
  const { usuario } = useAuth();
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);

  const submeter = async (e) => {
    e.preventDefault();
    setErro('');
    setAviso('');
    setEnviando(true);
    try {
      await authAPI.alterarSenha(senhaAtual, novaSenha);
      setAviso('Senha alterada com sucesso.');
      setSenhaAtual('');
      setNovaSenha('');
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível alterar a senha.'));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="pagina">
      <header className="pagina-header">
        <div>
          <h2>Meu perfil</h2>
          <p className="subtitulo">Dados da conta e alteração de senha</p>
        </div>
      </header>

      <div className="cartao">
        <div className="perfil-info">
          <div><span className="rotulo">Nome</span>{usuario?.nome}</div>
          <div><span className="rotulo">E-mail</span>{usuario?.email}</div>
          <div><span className="rotulo">Papel</span>{usuario?.role}</div>
        </div>
      </div>

      <div className="cartao">
        <h3>Alterar senha</h3>
        {aviso && <div className="alerta alerta-ok">{aviso}</div>}
        {erro && <div className="alerta alerta-erro">{erro}</div>}
        <form onSubmit={submeter} className="form-grid um" style={{ maxWidth: 420 }}>
          <label className="campo">
            <span>Senha atual</span>
            <input
              type="password"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <label className="campo">
            <span>Nova senha</span>
            <input
              type="password"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              autoComplete="new-password"
              required
            />
            <small className="ajuda">Mín. 8 caracteres, com maiúscula, número e caractere especial.</small>
          </label>
          <div className="form-acoes">
            <button className="btn btn-primary" disabled={enviando}>
              {enviando ? 'Salvando...' : 'Alterar senha'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
