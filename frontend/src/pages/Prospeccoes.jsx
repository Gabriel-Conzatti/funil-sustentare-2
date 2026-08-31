import { useEffect, useState, useCallback } from 'react';
import { prospeccaosAPI } from '../services/api';
import Modal from '../components/Modal';
import {
  STATUS_PROSPECCAO,
  PRODUTOS,
  COR_STATUS,
  mensagemErro
} from '../utils/constants';

const FORM_VAZIO = {
  nome: '',
  telefone: '',
  cidade: '',
  grupo: '',
  produto: PRODUTOS[0],
  seguradora: '',
  indicadoPor: '',
  cpf: '',
  email: '',
  observacoes: ''
};

export default function Prospeccoes() {
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [form, setForm] = useState(FORM_VAZIO);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const filtros = filtroStatus ? { status: filtroStatus } : {};
      const { data } = await prospeccaosAPI.listar(1, 100, filtros);
      setItens(data.prospeccoes || []);
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível carregar as prospecções.'));
    } finally {
      setCarregando(false);
    }
  }, [filtroStatus]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const abrirNovo = () => {
    setForm(FORM_VAZIO);
    setErro('');
    setModalAberto(true);
  };

  const salvar = async (e) => {
    e.preventDefault();
    setSalvando(true);
    setErro('');
    try {
      await prospeccaosAPI.criar(form);
      setModalAberto(false);
      await carregar();
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível salvar a prospecção.'));
    } finally {
      setSalvando(false);
    }
  };

  const mudarStatus = async (id, status) => {
    try {
      await prospeccaosAPI.atualizar(id, { status });
      setItens((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    } catch (err) {
      setErro(mensagemErro(err));
    }
  };

  const remover = async (id) => {
    if (!window.confirm('Excluir esta prospecção?')) return;
    try {
      await prospeccaosAPI.deletar(id);
      setItens((prev) => prev.filter((i) => i.id !== id));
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
          <h2>Prospecções</h2>
          <p className="subtitulo">Leads abertos, sem data de vencimento</p>
        </div>
        <button className="btn btn-primary" onClick={abrirNovo}>Nova prospecção</button>
      </header>

      <div className="barra-filtros">
        <select value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)}>
          <option value="">Todos os status</option>
          {STATUS_PROSPECCAO.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <span className="contador">{itens.length} registro(s)</span>
      </div>

      {erro && <div className="alerta alerta-erro">{erro}</div>}

      {carregando ? (
        <div className="vazio">Carregando...</div>
      ) : itens.length === 0 ? (
        <div className="vazio">Nenhuma prospecção encontrada.</div>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Cidade</th>
                <th>Grupo</th>
                <th>Produto</th>
                <th>Indicado por</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {itens.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="cel-principal">{p.nome}</div>
                    <div className="cel-secundaria">{p.telefone || '—'}</div>
                  </td>
                  <td>{p.cidade || '—'}</td>
                  <td>{p.grupo}</td>
                  <td>{p.produto}</td>
                  <td className="cel-secundaria">{p.indicadoPor || '—'}</td>
                  <td>
                    <select
                      className="select-status"
                      value={p.status}
                      style={{ borderColor: COR_STATUS[p.status] }}
                      onChange={(e) => mudarStatus(p.id, e.target.value)}
                    >
                      {STATUS_PROSPECCAO.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="btn-icone" onClick={() => remover(p.id)} title="Excluir">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal titulo="Nova prospecção" aberto={modalAberto} aoFechar={() => setModalAberto(false)}>
        <form onSubmit={salvar} className="form-grid">
          <label className="campo col-2">
            <span>Nome *</span>
            <input value={form.nome} onChange={setCampo('nome')} required />
          </label>
          <label className="campo">
            <span>Telefone</span>
            <input value={form.telefone} onChange={setCampo('telefone')} />
          </label>
          <label className="campo">
            <span>Cidade</span>
            <input value={form.cidade} onChange={setCampo('cidade')} />
          </label>
          <label className="campo">
            <span>Grupo *</span>
            <input value={form.grupo} onChange={setCampo('grupo')} required />
          </label>
          <label className="campo">
            <span>Produto *</span>
            <select value={form.produto} onChange={setCampo('produto')}>
              {PRODUTOS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
          <label className="campo">
            <span>Seguradora</span>
            <input value={form.seguradora} onChange={setCampo('seguradora')} />
          </label>
          <label className="campo">
            <span>Indicado por</span>
            <input value={form.indicadoPor} onChange={setCampo('indicadoPor')} />
          </label>
          <label className="campo">
            <span>CPF</span>
            <input value={form.cpf} onChange={setCampo('cpf')} />
          </label>
          <label className="campo">
            <span>E-mail</span>
            <input type="email" value={form.email} onChange={setCampo('email')} />
          </label>
          <label className="campo col-2">
            <span>Observações</span>
            <textarea rows={3} value={form.observacoes} onChange={setCampo('observacoes')} />
          </label>

          {erro && <div className="alerta alerta-erro col-2">{erro}</div>}

          <div className="form-acoes col-2">
            <button type="button" className="btn btn-ghost" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" disabled={salvando}>
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
