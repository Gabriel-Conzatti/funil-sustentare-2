import { useEffect, useState, useCallback } from 'react';
import { agendamentosAPI } from '../services/api';
import Modal from '../components/Modal';
import {
  STATUS_AGENDAMENTO,
  ORIGENS,
  PRODUTOS,
  COR_STATUS,
  formatarData,
  mensagemErro
} from '../utils/constants';

const FORM_VAZIO = {
  nome: '',
  telefone: '',
  cidade: '',
  placa: '',
  modelo: '',
  origem: ORIGENS[0],
  produto: PRODUTOS[0],
  seguradora: '',
  vencimento: '',
  cpf: '',
  email: '',
  observacoes: ''
};

export default function Agendamentos() {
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
      const { data } = await agendamentosAPI.listar(1, 100, filtros);
      setItens(data.agendamentos || []);
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível carregar os agendamentos.'));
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
      await agendamentosAPI.criar(form);
      setModalAberto(false);
      await carregar();
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível salvar o agendamento.'));
    } finally {
      setSalvando(false);
    }
  };

  const mudarStatus = async (id, status) => {
    try {
      await agendamentosAPI.atualizar(id, { status });
      setItens((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    } catch (err) {
      setErro(mensagemErro(err));
    }
  };

  const remover = async (id) => {
    if (!window.confirm('Excluir este agendamento?')) return;
    try {
      await agendamentosAPI.deletar(id);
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
          <h2>Agendamentos</h2>
          <p className="subtitulo">Leads com vencimento e janela de compra</p>
        </div>
        <button className="btn btn-primary" onClick={abrirNovo}>Novo agendamento</button>
      </header>

      <div className="barra-filtros">
        <select value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)}>
          <option value="">Todos os status</option>
          {STATUS_AGENDAMENTO.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <span className="contador">{itens.length} registro(s)</span>
      </div>

      {erro && <div className="alerta alerta-erro">{erro}</div>}

      {carregando ? (
        <div className="vazio">Carregando...</div>
      ) : itens.length === 0 ? (
        <div className="vazio">Nenhum agendamento encontrado.</div>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Cidade</th>
                <th>Origem</th>
                <th>Produto</th>
                <th>Vencimento</th>
                <th>Janela</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {itens.map((a) => (
                <tr key={a.id}>
                  <td>
                    <div className="cel-principal">{a.nome}</div>
                    <div className="cel-secundaria">{a.telefone || '—'}</div>
                  </td>
                  <td>{a.cidade || '—'}</td>
                  <td>{a.origem}</td>
                  <td>{a.produto}</td>
                  <td>{formatarData(a.vencimento)}</td>
                  <td className="cel-secundaria">
                    {formatarData(a.janelaInicio)} – {formatarData(a.janelaFim)}
                  </td>
                  <td>
                    <select
                      className="select-status"
                      value={a.status}
                      style={{ borderColor: COR_STATUS[a.status] }}
                      onChange={(e) => mudarStatus(a.id, e.target.value)}
                    >
                      {STATUS_AGENDAMENTO.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="btn-icone" onClick={() => remover(a.id)} title="Excluir">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal titulo="Novo agendamento" aberto={modalAberto} aoFechar={() => setModalAberto(false)}>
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
            <span>Placa</span>
            <input value={form.placa} onChange={setCampo('placa')} />
          </label>
          <label className="campo">
            <span>Modelo</span>
            <input value={form.modelo} onChange={setCampo('modelo')} />
          </label>
          <label className="campo">
            <span>Origem *</span>
            <select value={form.origem} onChange={setCampo('origem')}>
              {ORIGENS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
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
            <span>Vencimento *</span>
            <input type="date" value={form.vencimento} onChange={setCampo('vencimento')} required />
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
