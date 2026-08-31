-- ============================================================
-- SUSTENTARE CRM - Database Schema
-- MySQL 5.7+
-- ============================================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS sustentare_crm;
USE sustentare_crm;

-- ============================================================
-- TABELA: usuarios (Users - Admin e Vendedor)
-- ============================================================
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'vendedor') NOT NULL DEFAULT 'vendedor',
  status ENUM('ativo', 'inativo', 'bloqueado') NOT NULL DEFAULT 'ativo',
  cor VARCHAR(7) DEFAULT '#6c93f0',
  ultimo_acesso DATETIME,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: vendedores (Sellers profile)
-- ============================================================
CREATE TABLE vendedores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL UNIQUE,
  meta_modelo ENUM('premio', 'vendas') NOT NULL DEFAULT 'premio',
  -- Modelo Prêmio
  meta_premio_1 DECIMAL(10, 2),
  bonus_premio_1 DECIMAL(10, 2),
  meta_premio_2 DECIMAL(10, 2),
  bonus_premio_2 DECIMAL(10, 2),
  meta_premio_3 DECIMAL(10, 2),
  bonus_pct DECIMAL(5, 2),
  premio_no_mes DECIMAL(10, 2) DEFAULT 0,
  -- Modelo Vendas
  meta_faixas JSON,
  vendas_no_mes INT DEFAULT 0,
  -- Rotina diária
  rotina_contatos_meta INT DEFAULT 8,
  rotina_janela_meta INT DEFAULT 3,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  INDEX idx_usuario_id (usuario_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: agendamentos (Appointments with known purchase windows)
-- ============================================================
CREATE TABLE agendamentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20),
  cidade VARCHAR(100),
  placa VARCHAR(20),
  modelo VARCHAR(100),
  origem VARCHAR(100) NOT NULL,
  produto VARCHAR(100) NOT NULL DEFAULT 'Automóvel',
  seguradora VARCHAR(100),
  vencimento DATE NOT NULL,
  janela_inicio DATE,
  janela_fim DATE,
  status ENUM('Pronto', 'Contato', 'Negociação', 'Ganho', 'Perdido', 'Reagendado') DEFAULT 'Pronto',
  sub_etapa ENUM('Contato', 'Necessidade', 'Orçamento') NULL,
  observacoes TEXT,
  ultimo_contato DATETIME,
  cpf VARCHAR(14),
  email VARCHAR(255),
  affinity BOOLEAN DEFAULT FALSE,
  reengajado BOOLEAN DEFAULT FALSE,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  INDEX idx_usuario_id (usuario_id),
  INDEX idx_status (status),
  INDEX idx_vencimento (vencimento),
  INDEX idx_origem (origem),
  INDEX idx_janela (janela_inicio, janela_fim)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: prospeccoes (Leads without known purchase windows)
-- ============================================================
CREATE TABLE prospeccoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20),
  cidade VARCHAR(100),
  grupo VARCHAR(100) NOT NULL,
  produto VARCHAR(100) NOT NULL,
  seguradora VARCHAR(100),
  status ENUM('Pronto', 'Contato', 'Negociação', 'Ganho', 'Perdido') DEFAULT 'Pronto',
  sub_etapa ENUM('Contato', 'Necessidade', 'Orçamento') NULL,
  observacoes TEXT,
  ultimo_contato DATETIME,
  cpf VARCHAR(14),
  email VARCHAR(255),
  affinity BOOLEAN DEFAULT FALSE,
  reengajado BOOLEAN DEFAULT FALSE,
  indicado_por VARCHAR(255),
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  INDEX idx_usuario_id (usuario_id),
  INDEX idx_status (status),
  INDEX idx_grupo (grupo),
  INDEX idx_produto (produto)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: configuracoes (Global Settings)
-- ============================================================
CREATE TABLE configuracoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chave VARCHAR(100) NOT NULL UNIQUE,
  valor JSON,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_chave (chave)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: logs_auditoria (Audit logs for security)
-- ============================================================
CREATE TABLE logs_auditoria (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  acao VARCHAR(100) NOT NULL,
  tabela VARCHAR(100),
  registro_id INT,
  valores_antigos JSON,
  valores_novos JSON,
  ip_address VARCHAR(45),
  user_agent TEXT,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_usuario_id (usuario_id),
  INDEX idx_acao (acao),
  INDEX idx_criado_em (criado_em),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- DADOS INICIAIS
-- ============================================================

-- Inserir configurações padrão
INSERT INTO configuracoes (chave, valor) VALUES
('cidades', '["Triunfo", "Lajeado", "Porto Alegre", "Montenegro", "Taquari", "Estrada", "Univates"]'),
('seguradoras', '["Porto Seguro", "Tokio Marine", "Azul Seguros", "HDI Seguros", "Allianz"]'),
('produtos', '["Automóvel", "Vida", "Vida em Grupo", "Residencial", "Empresarial", "Responsabilidade Civil", "Frota", "Energia Solar", "Equipamentos Agrícolas", "Consórcio", "Equipamentos em Geral"]'),
('motivos_perda', '["Preço", "Foi com concorrente", "Sem retorno", "Desistiu", "Não é o momento"]'),
('origens_agendamento', '["Placas", "Renovação Perdida", "Seguro Novo Perdido", "Oportunidade"]'),
('grupos_prospeccao', '["Indicações - Agosto", "Frota - Zona Sul", "Energia Solar - Campanha"]')
ON DUPLICATE KEY UPDATE valor = VALUES(valor);

-- ============================================================
-- TRIGGERS para atualizar atualizado_em (se não usar MySQL 8+)
-- ============================================================
DELIMITER $$

CREATE TRIGGER atualizar_usuarios BEFORE UPDATE ON usuarios
FOR EACH ROW
SET NEW.atualizado_em = CURRENT_TIMESTAMP$$

CREATE TRIGGER atualizar_vendedores BEFORE UPDATE ON vendedores
FOR EACH ROW
SET NEW.atualizado_em = CURRENT_TIMESTAMP$$

CREATE TRIGGER atualizar_agendamentos BEFORE UPDATE ON agendamentos
FOR EACH ROW
SET NEW.atualizado_em = CURRENT_TIMESTAMP$$

CREATE TRIGGER atualizar_prospeccoes BEFORE UPDATE ON prospeccoes
FOR EACH ROW
SET NEW.atualizado_em = CURRENT_TIMESTAMP$$

DELIMITER ;

-- ============================================================
-- Criar usuário de aplicação (não use root em produção)
-- ============================================================
-- EXECUTE COMO ROOT:
-- CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY 'senha_forte_aqui';
-- GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
-- FLUSH PRIVILEGES;
