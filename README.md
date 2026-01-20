# PixelCloud

<div align="center">

<img width="1200" height="475" alt="PixelCloud Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![PHP](https://img.shields.io/badge/PHP-8.2+-777BB4?style=flat-square&logo=php)](https://www.php.net/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/Licença-MIT-green?style=flat-square)](LICENSE)

**Plataforma moderna de armazenamento e organização de fotos e vídeos pessoais**

[Funcionalidades](#-funcionalidades) •
[Instalação](#%EF%B8%8F-como-executar) •
[Documentação](#-documentação) •
[Contribuindo](#-contribuindo)

</div>

---

## 📸 Sobre o Projeto

**PixelCloud** é uma plataforma inspirada no Google Photos para armazenamento e organização de fotos e vídeos pessoais. Desenvolvido para rodar em servidores próprios (como QNAP NAS), proporciona total controle sobre seus dados com:

- 📅 Organização automática por data
- 📁 Álbuns inteligentes e personalizados
- ⭐ Sistema de favoritos
- 📤 Upload com arrastar e soltar
- 🔐 Autenticação segura com JWT
- 📱 Interface responsiva e moderna

## 🚀 Tecnologias

<div align="center">

| Frontend | Backend | Banco de Dados |
|:--------:|:-------:|:--------------:|
| React 19 | PHP 8.2+ | MariaDB/MySQL |
| TypeScript | JWT Auth | PDO |
| Vite | Apache | |
| Tailwind CSS 4 | | |
| shadcn/ui | | |

</div>

## ✨ Funcionalidades

### Implementadas
- ✅ **Galeria de Fotos** - Organizada automaticamente por data
- ✅ **Visualização em Tela Cheia** - Com metadados e informações EXIF
- ✅ **Sistema de Álbuns** - Coleções inteligentes e personalizadas
- ✅ **Upload de Arquivos** - Arrastar e soltar com barra de progresso
- ✅ **Autenticação JWT** - Login seguro com tokens
- ✅ **Sistema de Favoritos** - Marque suas fotos preferidas
- ✅ **Design Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Backend PHP Completo** - API RESTful com MariaDB

### Planejadas
- ⏳ Busca por IA
- ⏳ Reconhecimento facial
- ⏳ Geolocalização de fotos
- ⏳ Compartilhamento de álbuns
- ⏳ Tema escuro

## 📁 Estrutura do Projeto

```
pixelcloud/
├── 📂 components/       # Componentes reutilizáveis
│   ├── ui/              # Componentes shadcn/ui
│   ├── Header.tsx       # Cabeçalho com busca
│   └── Sidebar.tsx      # Menu lateral
├── 📂 pages/            # Páginas da aplicação
│   ├── Gallery.tsx      # Galeria principal
│   ├── MediaView.tsx    # Visualização em tela cheia
│   ├── Albums.tsx       # Gerenciamento de álbuns
│   ├── Upload.tsx       # Upload de arquivos
│   └── Login.tsx        # Autenticação
├── 📂 backend/          # API PHP
│   ├── api/auth/        # Autenticação
│   ├── api/midias/      # CRUD de mídias
│   ├── api/albuns/      # CRUD de álbuns
│   ├── api/upload/      # Upload de arquivos
│   ├── config/          # Configurações
│   ├── middleware/      # Auth JWT
│   └── migrations/      # Scripts SQL
├── 📂 contexts/         # Contextos React
├── 📂 hooks/            # Hooks customizados
├── 📂 lib/              # Cliente API
└── 📂 doc/              # Documentação
```

## 🛠️ Como Executar

### Pré-requisitos

- Node.js 18+
- PHP 8.2+
- MariaDB/MySQL
- Apache com mod_rewrite

### 1. Clone e Instale

```bash
# Clone o repositório
git clone https://github.com/flutterbrflow/pixelcloud.git
cd pixelcloud

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev
```

### 2. Configure o Backend

```bash
# Configure o banco de dados em backend/config/database.php

# Execute a migração
mysql -u usuario -p nome_banco < backend/migrations/001_inicial.sql
```

### 3. Build de Produção

```bash
# Gere o build
npm run build

# Copie dist/ e backend/ para o servidor
```

## 📚 Documentação

| Documento | Descrição |
|-----------|-----------|
| [📐 Arquitetura](./doc/ARQUITETURA.md) | Visão geral da estrutura |
| [🧩 Componentes](./doc/COMPONENTES.md) | Documentação dos componentes |
| [🎨 Estilos](./doc/ESTILOS.md) | Sistema de design |
| [🔌 API](./doc/API.md) | Endpoints do backend |

## 🔧 Configuração para QNAP NAS

O PixelCloud foi desenvolvido para rodar em servidores QNAP NAS. Configurações especiais implementadas:

- **Header X-Auth-Token**: Alternativa ao Authorization para contornar bloqueio do Apache/CGI
- **Endpoints com extensão .php**: URLs explícitas para compatibilidade

## 📝 Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit em pt-BR: `git commit -m 'Adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

**Desenvolvido com ❤️**

⭐ Se este projeto foi útil, considere dar uma estrela!

</div>
