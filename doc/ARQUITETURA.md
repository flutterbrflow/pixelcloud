# Arquitetura do PixelCloud

## Visão Geral

O **PixelCloud** é uma aplicação web de gerenciamento de fotos e vídeos pessoais, inspirada no Google Photos. A aplicação é construída com tecnologias modernas de frontend e planejada para integrar com um backend PHP com banco de dados MariaDB/MySQL.

## Stack Tecnológica

### Frontend
| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| React | 19.2.3 | Biblioteca de UI |
| Vite | 6.2.0 | Bundler e servidor de desenvolvimento |
| TypeScript | 5.8.2 | Tipagem estática |
| Tailwind CSS | 4.1.18 | Framework de estilos utilitários |
| shadcn/ui | - | Biblioteca de componentes (estilo new-york) |
| React Router DOM | 7.12.0 | Roteamento SPA |
| Lucide React | 0.562.0 | Ícones |

### Backend (Planejado)
| Tecnologia | Descrição |
|-----------|-----------|
| PHP | Servidor de API |
| MariaDB/MySQL | Banco de dados relacional |

## Estrutura de Diretórios

```
pixelcloud/
├── components/           # Componentes reutilizáveis da UI
│   ├── Header.tsx       # Cabeçalho com busca e upload
│   ├── Sidebar.tsx      # Navegação lateral
│   └── ui/              # Componentes shadcn (a serem adicionados)
├── pages/               # Páginas da aplicação
│   ├── Gallery.tsx      # Galeria principal de fotos
│   ├── Albums.tsx       # Gerenciamento de álbuns
│   ├── Upload.tsx       # Envio de mídias
│   ├── MediaView.tsx    # Visualização detalhada
│   └── Login.tsx        # Autenticação
├── lib/                 # Utilitários
│   └── utils.ts         # Funções auxiliares (cn para classes)
├── doc/                 # Documentação do projeto
├── App.tsx              # Componente raiz e rotas
├── constants.ts         # Dados mock e constantes
├── types.ts             # Definições de tipos TypeScript
├── index.css            # Estilos globais e variáveis CSS
└── index.tsx            # Ponto de entrada
```

## Arquitetura de Componentes

```mermaid
graph TD
    A[App.tsx] --> B[HashRouter]
    B --> C[Login - /login]
    B --> D[MainLayout]
    D --> E[Sidebar]
    D --> F[Header]
    D --> G[Gallery - /]
    D --> H[Albums - /albums]
    D --> I[Upload - /upload]
    D --> J[MediaView - /view/:id]
```

## Fluxo de Dados

### Estado Atual (Mock)
Atualmente, os dados são simulados através de constantes em `constants.ts`:
- `MOCK_MEDIA`: Lista de mídias (fotos/vídeos)
- `SMART_ALBUMS`: Álbuns inteligentes automáticos
- `USER_ALBUMS`: Álbuns criados pelo usuário
- `MOCK_UPLOADS`: Simulação de uploads
- `CURRENT_USER`: Dados do usuário logado

### Fluxo Planejado com Backend
```mermaid
sequenceDiagram
    Frontend->>+API PHP: Requisição HTTP
    API PHP->>+MariaDB: Consulta SQL
    MariaDB-->>-API PHP: Dados
    API PHP-->>-Frontend: Resposta JSON
```

## Sistema de Rotas

| Rota | Componente | Descrição |
|------|------------|-----------|
| `/login` | Login | Tela de autenticação |
| `/` | Gallery | Galeria principal |
| `/albums` | Albums | Lista de álbuns |
| `/upload` | Upload | Envio de mídias |
| `/view/:id` | MediaView | Visualização de mídia |

## Sistema de Design

O projeto utiliza **variáveis CSS** para consistência visual:

- **Cores primárias**: Definidas via `--primary`, `--primary-foreground`
- **Cores de fundo**: `--background`, `--card`, `--sidebar`
- **Bordas e raios**: `--border`, `--radius`
- **Suporte a tema escuro**: Variáveis alternativas na classe `.dark`

Consulte [ESTILOS.md](./ESTILOS.md) para detalhes completos.

## Próximos Passos

1. **Autenticação**: Implementar sistema de login/registro com backend
2. **API REST**: Criar endpoints PHP para CRUD de mídias
3. **Upload Real**: Integrar upload de arquivos com storage
4. **Sincronização**: Conectar frontend aos dados reais do banco
