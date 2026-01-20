-- Migração inicial do banco de dados PixelCloud
-- Executar este script no MariaDB/MySQL do NAS QNAP

-- Criar banco de dados (se não existir)
CREATE DATABASE IF NOT EXISTS pixelcloud 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE pixelcloud;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL COMMENT 'Nome completo do usuário',
    email VARCHAR(255) UNIQUE NOT NULL COMMENT 'Email único para login',
    senha_hash VARCHAR(255) NOT NULL COMMENT 'Hash bcrypt da senha',
    avatar_url VARCHAR(500) COMMENT 'URL da foto de perfil',
    tipo_conta ENUM('free', 'pro') DEFAULT 'free' COMMENT 'Tipo da conta',
    armazenamento_usado BIGINT DEFAULT 0 COMMENT 'Armazenamento usado em bytes',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Última atualização',
    INDEX idx_email (email)
) ENGINE=InnoDB COMMENT='Tabela de usuários do sistema';

-- Tabela de mídias (fotos e vídeos)
CREATE TABLE IF NOT EXISTS midias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL COMMENT 'ID do usuário proprietário',
    titulo VARCHAR(255) COMMENT 'Título ou nome do arquivo',
    nome_arquivo VARCHAR(255) NOT NULL COMMENT 'Nome original do arquivo',
    url VARCHAR(500) NOT NULL COMMENT 'URL do arquivo no storage',
    thumbnail_url VARCHAR(500) COMMENT 'URL da miniatura',
    tipo ENUM('image', 'video') NOT NULL COMMENT 'Tipo de mídia',
    mime_type VARCHAR(100) NOT NULL COMMENT 'Tipo MIME do arquivo',
    tamanho BIGINT NOT NULL COMMENT 'Tamanho em bytes',
    duracao VARCHAR(10) COMMENT 'Duração do vídeo (MM:SS)',
    largura INT COMMENT 'Largura em pixels',
    altura INT COMMENT 'Altura em pixels',
    camera VARCHAR(100) COMMENT 'Modelo da câmera (EXIF)',
    lente VARCHAR(100) COMMENT 'Modelo da lente (EXIF)',
    iso VARCHAR(20) COMMENT 'ISO (EXIF)',
    abertura VARCHAR(20) COMMENT 'Abertura (EXIF)',
    obturador VARCHAR(20) COMMENT 'Velocidade do obturador (EXIF)',
    localizacao VARCHAR(255) COMMENT 'Localização geográfica',
    latitude DECIMAL(10, 8) COMMENT 'Latitude GPS',
    longitude DECIMAL(11, 8) COMMENT 'Longitude GPS',
    favorito BOOLEAN DEFAULT FALSE COMMENT 'Marcado como favorito',
    deletado BOOLEAN DEFAULT FALSE COMMENT 'Movido para lixeira',
    deletado_em TIMESTAMP NULL COMMENT 'Data de exclusão',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de upload',
    data_captura TIMESTAMP NULL COMMENT 'Data de captura da foto/vídeo',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario (usuario_id),
    INDEX idx_tipo (tipo),
    INDEX idx_favorito (favorito),
    INDEX idx_deletado (deletado),
    INDEX idx_data_captura (data_captura)
) ENGINE=InnoDB COMMENT='Tabela de mídias (fotos e vídeos)';

-- Tabela de álbuns
CREATE TABLE IF NOT EXISTS albuns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL COMMENT 'ID do usuário proprietário',
    titulo VARCHAR(255) NOT NULL COMMENT 'Nome do álbum',
    descricao TEXT COMMENT 'Descrição do álbum',
    capa_midia_id INT COMMENT 'ID da mídia de capa',
    tipo ENUM('user', 'smart') DEFAULT 'user' COMMENT 'Tipo do álbum',
    tipo_inteligente ENUM('people', 'places', 'favorites', 'recent') NULL COMMENT 'Subtipo para álbuns inteligentes',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Última atualização',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (capa_midia_id) REFERENCES midias(id) ON DELETE SET NULL,
    INDEX idx_usuario (usuario_id),
    INDEX idx_tipo (tipo)
) ENGINE=InnoDB COMMENT='Tabela de álbuns de fotos';

-- Tabela de associação entre álbuns e mídias
CREATE TABLE IF NOT EXISTS album_midias (
    album_id INT NOT NULL COMMENT 'ID do álbum',
    midia_id INT NOT NULL COMMENT 'ID da mídia',
    ordem INT DEFAULT 0 COMMENT 'Ordem de exibição no álbum',
    adicionado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de adição',
    PRIMARY KEY (album_id, midia_id),
    FOREIGN KEY (album_id) REFERENCES albuns(id) ON DELETE CASCADE,
    FOREIGN KEY (midia_id) REFERENCES midias(id) ON DELETE CASCADE
) ENGINE=InnoDB COMMENT='Associação entre álbuns e mídias';

-- Tabela de sessões (opcional, para controle de tokens)
CREATE TABLE IF NOT EXISTS sessoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL COMMENT 'ID do usuário',
    token_hash VARCHAR(255) NOT NULL COMMENT 'Hash do token JWT',
    ip_address VARCHAR(45) COMMENT 'Endereço IP',
    user_agent VARCHAR(500) COMMENT 'User Agent do navegador',
    expira_em TIMESTAMP NOT NULL COMMENT 'Data de expiração',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario (usuario_id),
    INDEX idx_expira (expira_em)
) ENGINE=InnoDB COMMENT='Tabela de sessões ativas';

-- Criar usuário de teste (opcional, remover em produção)
-- Senha: teste123
INSERT INTO usuarios (nome, email, senha_hash, tipo_conta) VALUES 
('Usuário Teste', 'teste@pixelcloud.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'pro')
ON DUPLICATE KEY UPDATE nome = nome;
