// frontend/src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Criar instância axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para tratar erros (especialmente token expirado)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const noLogin = url.includes('/auth/login');
    // Nao redireciona no proprio login para a tela poder exibir o erro
    if (error.response?.status === 401 && !noLogin) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ============================================================
// AUTH ENDPOINTS
// ============================================================

export const authAPI = {
  login: (email, senha) => api.post('/auth/login', { email, senha }),
  logout: () => api.post('/auth/logout'),
  obterPerfil: () => api.get('/auth/perfil'),
  alterarSenha: (senhaAtual, novaSenha) =>
    api.post('/auth/alterar-senha', { senhaAtual, novaSenha })
};

// ============================================================
// ADMIN ENDPOINTS
// ============================================================

export const adminAPI = {
  // Usuários
  listarUsuarios: (pagina = 1, limite = 20, filtros = {}) =>
    api.get('/admin/usuarios', { params: { pagina, limite, ...filtros } }),
  criarUsuario: (dados) => api.post('/admin/usuarios', dados),
  obterUsuario: (id) => api.get(`/admin/usuarios/${id}`),
  atualizarUsuario: (id, dados) => api.put(`/admin/usuarios/${id}`, dados),
  resetarSenha: (id, novaSenha) =>
    api.post(`/admin/usuarios/${id}/resetar-senha`, { novaSenha }),
  deletarUsuario: (id) => api.delete(`/admin/usuarios/${id}`),
  obterEstatisticas: () => api.get('/admin/estatisticas')
};

// ============================================================
// LEADS - AGENDAMENTOS
// ============================================================

export const agendamentosAPI = {
  listar: (pagina = 1, limite = 20, filtros = {}) =>
    api.get('/leads/agendamentos', { params: { pagina, limite, ...filtros } }),
  criar: (dados) => api.post('/leads/agendamentos', dados),
  obter: (id) => api.get(`/leads/agendamentos/${id}`),
  atualizar: (id, dados) => api.put(`/leads/agendamentos/${id}`, dados),
  deletar: (id) => api.delete(`/leads/agendamentos/${id}`)
};

// ============================================================
// LEADS - PROSPECÇÕES
// ============================================================

export const prospeccaosAPI = {
  listar: (pagina = 1, limite = 20, filtros = {}) =>
    api.get('/leads/prospeccoes', { params: { pagina, limite, ...filtros } }),
  criar: (dados) => api.post('/leads/prospeccoes', dados),
  obter: (id) => api.get(`/leads/prospeccoes/${id}`),
  atualizar: (id, dados) => api.put(`/leads/prospeccoes/${id}`, dados),
  deletar: (id) => api.delete(`/leads/prospeccoes/${id}`)
};

export default api;
