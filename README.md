# PixelCloud

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## 📸 Sobre o Projeto

**PixelCloud** é uma plataforma moderna de armazenamento e organização de fotos e vídeos pessoais, inspirada no Google Photos. Com organização automática por data, álbuns inteligentes e uma interface elegante e responsiva.

## 🚀 Tecnologias

- **Frontend:**
  - React 19
  - TypeScript
  - Vite
  - Tailwind CSS 4
  - shadcn/ui

- **Backend:**
  - PHP 8.2+
  - MariaDB/MySQL
  - JWT para autenticação

## 📁 Estrutura do Projeto

```
pixelcloud/
├── components/          # Componentes reutilizáveis da interface
│   ├── ui/              # Componentes shadcn/ui
│   ├── Header.tsx       # Cabeçalho com busca e navegação
│   └── Sidebar.tsx      # Menu lateral
├── pages/               # Páginas da aplicação
│   ├── Gallery.tsx      # Galeria principal de mídias
│   ├── MediaView.tsx    # Visualização de mídia em tela cheia
│   ├── Albums.tsx       # Gerenciamento de álbuns
│   ├── Upload.tsx       # Upload de arquivos
│   └── Login.tsx        # Autenticação
├── backend/             # API PHP
│   ├── api/             # Endpoints da API
│   │   ├── auth/        # Autenticação (login, registrar, logout)
│   │   ├── midias/      # CRUD de mídias
│   │   ├── albuns/      # CRUD de álbuns
│   │   └── upload/      # Upload de arquivos
│   ├── config/          # Configurações (banco de dados)
│   ├── middleware/      # Autenticação JWT
│   ├── migrations/      # Scripts SQL
│   └── utils/           # Utilitários (respostas JSON, CORS)
├── contexts/            # Contextos React (autenticação)
├── hooks/               # Hooks customizados
├── lib/                 # Utilitários e cliente API
├── doc/                 # Documentação do projeto
└── dist/                # Build de produção
```

## 🛠️ Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- PHP 8.2+ (para backend)
- MariaDB/MySQL (para banco de dados)
- Servidor Apache com mod_rewrite

### Instalação do Frontend

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/pixelcloud.git
cd pixelcloud
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse: [http://localhost:5173](http://localhost:5173)

### Configuração do Backend

1. Configure o banco de dados em `backend/config/database.php`:
   - Host, usuário, senha e nome do banco

2. Execute a migração inicial:
```bash
mysql -u usuario -p nome_do_banco < backend/migrations/001_schema_inicial.sql
```

3. Configure o Apache para apontar para a pasta do projeto

4. Faça o build de produção:
```bash
npm run build
```

5. Copie as pastas `dist/` e `backend/` para o servidor

## 📚 Documentação

A documentação completa está disponível na pasta `/doc`:

- [Arquitetura](./doc/ARQUITETURA.md) - Visão geral da estrutura do projeto
- [Componentes](./doc/COMPONENTES.md) - Documentação dos componentes e páginas
- [Estilos](./doc/ESTILOS.md) - Sistema de design e Tailwind CSS
- [API](./doc/API.md) - Endpoints do backend PHP

## ✨ Funcionalidades

### Implementadas
- ✅ Galeria de fotos organizada por data
- ✅ Visualização de mídia em tela cheia com metadados
- ✅ Sistema de álbuns (inteligentes e personalizados)
- ✅ Upload de arquivos com arrastar e soltar
- ✅ Autenticação com JWT
- ✅ Sistema de favoritos
- ✅ Design responsivo
- ✅ Backend PHP com MariaDB

### Planejadas
- ⏳ Busca por IA
- ⏳ Reconhecimento facial
- ⏳ Geolocalização de fotos
- ⏳ Compartilhamento de álbuns
- ⏳ Tema escuro

## 🎨 Design

O projeto utiliza:
- **shadcn/ui** com estilo "new-york"
- **Tailwind CSS 4** com variáveis CSS customizadas
- **Material Symbols** e **Lucide React** para ícones

## 📝 Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build
```

## 🔧 Configuração para QNAP NAS

O PixelCloud foi desenvolvido para rodar em servidores QNAP NAS. Algumas configurações especiais foram implementadas:

- **Header X-Auth-Token**: Alternativa ao Authorization para contornar bloqueio do Apache/CGI
- **Endpoints com extensão .php**: URLs explícitas para compatibilidade

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua funcionalidade (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças em pt-BR (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">
Desenvolvido com ❤️
</div>
