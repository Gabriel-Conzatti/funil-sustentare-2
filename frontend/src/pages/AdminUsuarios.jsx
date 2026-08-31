import { useEffect, useState, useCallback } from 'react';
import { adminAPI } from '../services/api';
import Modal from '../components/Modal';
import { formatarDataHora, mensagemErro } from '../utils/constants';

const FORM_VAZIO = { nome: '', email: '', senha: '', role: 'vendedor' };

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [form, setForm] = useState(FORM_VAZIO);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const { data } = await adminAPI.listarUsuarios(1, 100);
      setUsuarios(data.usuarios || []);
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível carregar os usuários.'));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const abrirNovo = () => {
    setForm(FORM_VAZIO);
    setErro('');
    setModalAberto(true);
  };

  const criar = async (e) => {
    e.preventDefault();
    setSalvando(true);
    setErro('');
    try {
      await adminAPI.criarUsuario(form);
      setModalAberto(false);
      setAviso(`Usuário ${form.email} criado.`);
      await carregar();
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível criar o usuário.'));
    } finally {
      setSalvando(false);
    }
  };

  const alternarStatus = async (u) => {
    const novo = u.status === 'ativo' ? 'inativo' : 'ativo';
    try {
      await adminAPI.atualizarUsuario(u.id, { status: novo });
      setUsuarios((prev) => prev.map((x) => (x.id === u.id ? { ...x, status: novo } : x)));
    } catch (err) {
      setErro(mensagemErro(err));
    }
  };

  const resetarSenha = async (u) => {
    const nova = window.prompt(`Nova senha para ${u.email}:`);
    if (!nova) return;
    try {
      await adminAPI.resetarSenha(u.id, nova);
      setAviso(`Senha de ${u.email} redefinida.`);
    } catch (err) {
      setErro(mensagemErro(err));
    }
  };

  const remover = async (u) => {
    if (!window.confirm(`Excluir ${u.email}? Os leads vinculados também serão removidos.`)) return;
    try {
      await adminAPI.deletarUsuario(u.id);
      setUsuarios((prev) => prev.filter((x) => x.id !== u.id));
    } catch (err) {
      setErro(mensagemErro(err));
    }
  };

  const setCampo = (campo) => (e) =>
    setForm((f) => ({ ...f, [campo]: e.target.value }));

  return (
    <div className="pagina">
      <header className="pagina-header">
        <div>
          <h2>Usuários</h2>
          <p className="subtitulo">Criação de contas é interna, apenas pelo admin</p>
        </div>
        <button className="btn btn-primary" onClick={abrirNovo}>Novo usuário</button>
      </header>

      {aviso && <div className="alerta alerta-ok">{aviso}</div>}
      {erro && <div className="alerta alerta-erro">{erro}</div>}

      {carregando ? (
        <div className="vazio">Carregando...</div>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Papel</th>
                <th>Status</th>
                <th>Último acesso</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>
                    <span className="usuario-cor inline" style={{ background: u.cor || '#6c93f0' }} />
                    {u.nome}
                  </td>
                  <td>{u.email}</td>
                  <td><span className="tag">{u.role}</span></td>
                  <td>
                    <span className={`badge badge-${u.status}`}>{u.status}</span>
                  </td>
                  <td className="cel-secundaria">{formatarDataHora(u.ultimoAcesso)}</td>
                  <td className="acoes-linha">
                    <button className="btn-icone" onClick={() => alternarStatus(u)}>
                      {u.status === 'ativo' ? 'Desativar' : 'Ativar'}
                    </button>
                    <button className="btn-icone" onClick={() => resetarSenha(u)}>Resetar senha</button>
                    <button className="btn-icone perigo" onClick={() => remover(u)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal titulo="Novo usuário" aberto={modalAberto} aoFechar={() => setModalAberto(false)} largura={460}>
        <form onSubmit={criar} className="form-grid um">
          <label className="campo">
            <span>Nome *</span>
            <input value={form.nome} onChange={setCampo('nome')} required />
          </label>
          <label className="campo">
            <span>E-mail *</span>
            <input type="email" value={form.email} onChange={setCampo('email')} required />
          </label>
          <label className="campo">
            <span>Senha *</span>
            <input type="password" value={form.senha} onChange={setCampo('senha')} required />
            <small className="ajuda">Mín. 8 caracteres, com maiúscula, número e caractere especial.</small>
          </label>
          <label className="campo">
            <span>Papel *</span>
            <select value={form.role} onChange={setCampo('role')}>
              <option value="vendedor">Vendedor</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          {erro && <div className="alerta alerta-erro">{erro}</div>}

          <div className="form-acoes">
            <button type="button" className="btn btn-ghost" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" disabled={salvando}>
              {salvando ? 'Criando...' : 'Criar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
