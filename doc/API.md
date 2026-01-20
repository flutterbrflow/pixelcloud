# Documentação da API

## Visão Geral

Esta documentação descreve a estrutura de API planejada para o backend PHP do PixelCloud. O backend deve fornecer endpoints RESTful para autenticação, gerenciamento de mídias e álbuns.

## Configuração do Banco de Dados

### MariaDB/MySQL

```sql
-- Criação do banco de dados
CREATE DATABASE pixelcloud CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE pixelcloud;
```

### Tabelas Principais

#### Usuários
```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(500),
    tipo_conta ENUM('free', 'pro') DEFAULT 'free',
    armazenamento_usado BIGINT DEFAULT 0,        -- em bytes
    armazenamento_limite BIGINT DEFAULT 10737418240, -- 10GB padrão
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Mídias
```sql
CREATE TABLE midias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    titulo VARCHAR(255),
    url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    tipo ENUM('image', 'video') NOT NULL,
    duracao VARCHAR(10),                         -- para vídeos: "1:23"
    tamanho BIGINT NOT NULL,                     -- em bytes
    largura INT,
    altura INT,
    camera VARCHAR(100),
    lente VARCHAR(100),
    iso VARCHAR(20),
    abertura VARCHAR(20),
    obturador VARCHAR(20),
    localizacao VARCHAR(255),
    favorito BOOLEAN DEFAULT FALSE,
    deletado BOOLEAN DEFAULT FALSE,
    deletado_em TIMESTAMP NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
```

#### Álbuns
```sql
CREATE TABLE albuns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    capa_url VARCHAR(500),
    tipo ENUM('user', 'smart') DEFAULT 'user',
    tipo_inteligente ENUM('people', 'places', 'favorites', 'recent') NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
```

#### Mídias nos Álbuns
```sql
CREATE TABLE album_midias (
    album_id INT NOT NULL,
    midia_id INT NOT NULL,
    adicionado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (album_id, midia_id),
    FOREIGN KEY (album_id) REFERENCES albuns(id) ON DELETE CASCADE,
    FOREIGN KEY (midia_id) REFERENCES midias(id) ON DELETE CASCADE
);
```

---

## Endpoints da API

### Autenticação

#### POST `/api/auth/login`
Realiza login do usuário.

**Requisição:**
```json
{
    "email": "usuario@email.com",
    "senha": "senha123"
}
```

**Resposta (sucesso):**
```json
{
    "sucesso": true,
    "usuario": {
        "id": 1,
        "nome": "João Silva",
        "email": "usuario@email.com",
        "avatar_url": "...",
        "tipo_conta": "pro"
    },
    "token": "jwt_token_aqui"
}
```

#### POST `/api/auth/registrar`
Cria nova conta de usuário.

**Requisição:**
```json
{
    "nome": "João Silva",
    "email": "usuario@email.com",
    "senha": "senha123"
}
```

#### POST `/api/auth/logout`
Encerra a sessão do usuário.

---

### Mídias

#### GET `/api/midias`
Lista todas as mídias do usuário.

**Parâmetros de Query:**
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `pagina` | int | Número da página (padrão: 1) |
| `limite` | int | Itens por página (padrão: 50) |
| `tipo` | string | Filtrar por tipo: "image" ou "video" |
| `favorito` | bool | Apenas favoritos |
| `busca` | string | Busca por título/localização |

**Resposta:**
```json
{
    "sucesso": true,
    "midias": [
        {
            "id": "1",
            "url": "...",
            "thumbnailUrl": "...",
            "titulo": "Montanha Nevada",
            "data": "2024-01-15T10:00:00",
            "grupo": "Hoje",
            "tipo": "image",
            "favorito": false,
            "metadata": {
                "largura": 6000,
                "altura": 4000,
                "tamanho": "24.2 MP",
                "camera": "Sony A7III"
            }
        }
    ],
    "total": 150,
    "pagina": 1,
    "totalPaginas": 3
}
```

#### GET `/api/midias/:id`
Retorna detalhes de uma mídia específica.

#### POST `/api/midias`
Faz upload de nova mídia.

**Requisição:** `multipart/form-data`
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `arquivo` | file | Arquivo de mídia |
| `titulo` | string | Título (opcional) |

#### PUT `/api/midias/:id`
Atualiza informações da mídia.

#### DELETE `/api/midias/:id`
Move mídia para lixeira.

#### POST `/api/midias/:id/favoritar`
Alterna status de favorito.

---

### Álbuns

#### GET `/api/albuns`
Lista todos os álbuns do usuário.

**Resposta:**
```json
{
    "sucesso": true,
    "inteligentes": [
        {
            "id": "s1",
            "titulo": "Pessoas e Pets",
            "contagem": 42,
            "tipo": "smart",
            "tipoInteligente": "people"
        }
    ],
    "usuario": [
        {
            "id": "u1",
            "titulo": "Férias de Verão 2024",
            "contagem": 145,
            "capaUrl": "..."
        }
    ]
}
```

#### POST `/api/albuns`
Cria novo álbum.

**Requisição:**
```json
{
    "titulo": "Viagem para Paris",
    "midias": [1, 2, 3]
}
```

#### PUT `/api/albuns/:id`
Atualiza álbum.

#### DELETE `/api/albuns/:id`
Remove álbum (não deleta as mídias).

#### POST `/api/albuns/:id/midias`
Adiciona mídias ao álbum.

#### DELETE `/api/albuns/:id/midias/:midiaId`
Remove mídia do álbum.

---

### Upload

#### POST `/api/upload`
Endpoint para upload de arquivos.

**Requisição:** `multipart/form-data`

**Limites:**
- Tamanho máximo: 50MB por arquivo
- Formatos aceitos: jpg, jpeg, png, gif, webp, mp4, mov, avi

**Resposta (progresso via WebSocket):**
```json
{
    "id": "f1",
    "nome": "foto.jpg",
    "status": "uploading",
    "progresso": 45
}
```

---

### Armazenamento

#### GET `/api/armazenamento`
Retorna uso de armazenamento do usuário.

**Resposta:**
```json
{
    "usado": 7516192768,
    "limite": 10737418240,
    "percentual": 70,
    "usadoFormatado": "7.0 GB",
    "limiteFormatado": "10 GB"
}
```

---

## Autenticação JWT

Todos os endpoints (exceto login/registro) requerem header de autenticação:

```
Authorization: Bearer <token_jwt>
```

## Códigos de Resposta

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 400 | Requisição inválida |
| 401 | Não autorizado |
| 403 | Acesso negado |
| 404 | Não encontrado |
| 413 | Arquivo muito grande |
| 500 | Erro interno do servidor |

## Estrutura de Erros

```json
{
    "sucesso": false,
    "erro": {
        "codigo": "AUTH_INVALID_CREDENTIALS",
        "mensagem": "Email ou senha inválidos"
    }
}
```
