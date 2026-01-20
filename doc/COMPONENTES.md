# Documentação de Componentes

## Componentes de Layout

### Header
**Arquivo**: `components/Header.tsx`

Cabeçalho principal da aplicação, exibido em todas as páginas exceto Login e MediaView.

**Funcionalidades**:
- Campo de busca para fotos, lugares e datas
- Alternância entre visualizações de grade
- Botão de upload com navegação para `/upload`
- Avatar do usuário logado

**Props**: Nenhuma (usa contexto global)

**Dependências**:
- `react-router-dom` - Link para navegação
- `constants.ts` - Dados do usuário atual

---

### Sidebar
**Arquivo**: `components/Sidebar.tsx`

Barra lateral de navegação com menu principal.

**Seções**:
1. **Biblioteca**
   - Todas as Fotos (rota `/`)
   - Vídeos
   - Favoritos
   - Recentes

2. **Explorar**
   - Pessoas
   - Lugares
   - Álbuns (rota `/albums`)

3. **Ações**
   - Lixeira
   - Sair (redireciona para `/login`)

4. **Armazenamento**
   - Indicador visual de uso (barra de progresso)
   - Texto: "7,5 GB de 10 GB usados"

**Props**: Nenhuma

**Estado Ativo**: Usa `useLocation()` para destacar item selecionado

---

## Páginas

### Gallery
**Arquivo**: `pages/Gallery.tsx`

Página principal exibindo todas as mídias organizadas por data.

**Características**:
- Grade responsiva (2-6 colunas)
- Agrupamento por período (Hoje, Ontem, mês/ano)
- Indicador de favorito com hover
- Badge de duração para vídeos
- Seleção visual com checkbox
- Navegação para MediaView ao clicar

**Tipos Usados**: `MediaItem`

---

### Albums
**Arquivo**: `pages/Albums.tsx`

Gerenciamento de álbuns inteligentes e personalizados.

**Seções**:
1. **Álbuns Inteligentes**: Criados automaticamente por IA
   - Pessoas e Pets
   - Lugares
   - Favoritos
   - Adicionados Recentemente

2. **Meus Álbuns**: Criados pelo usuário

**Tipos Usados**: `Album`

---

### Upload
**Arquivo**: `pages/Upload.tsx`

Interface de envio de mídias com drag-and-drop.

**Funcionalidades**:
- Área de arrastar e soltar arquivos
- Botão para selecionar do computador
- Lista de arquivos com progresso individual
- Estados: uploading, completed, error, pending
- Botões de ação: Cancelar e Concluir Upload

**Tipos Usados**: `UploadFile`

---

### MediaView
**Arquivo**: `pages/MediaView.tsx`

Visualização em tela cheia de uma mídia individual.

**Funcionalidades**:
- Exibição ampliada da imagem/vídeo
- Navegação entre mídias (anterior/próximo)
- Painel de metadados (dimensões, câmera, lente, ISO, etc.)
- Ações: favoritar, compartilhar, baixar, deletar
- Botão de voltar para galeria

---

### Login
**Arquivo**: `pages/Login.tsx`

Tela de autenticação e registro.

**Modos**:
1. **Login**: Acesso com e-mail/senha
2. **Registro**: Criação de nova conta

**Funcionalidades**:
- Login social (Google, Apple)
- Opção "Lembrar de mim"
- Link "Esqueceu a senha?"
- Alternância entre login e registro
- Banner promocional na lateral direita

---

## Tipos TypeScript

### MediaItem
```typescript
interface MediaItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  title: string;
  date: string;           // ISO string
  group: string;          // "Hoje", "Ontem", etc.
  type: 'image' | 'video';
  duration?: string;      // Para vídeos
  isFavorite?: boolean;
  metadata?: {
    width: number;
    height: number;
    size: string;
    camera?: string;
    lens?: string;
    iso?: string;
    aperture?: string;
    shutter?: string;
    location?: string;
  };
}
```

### Album
```typescript
interface Album {
  id: string;
  title: string;
  count: number;
  coverUrl: string;
  type: 'user' | 'smart';
  smartType?: 'people' | 'places' | 'favorites' | 'recent';
  previewImages?: string[];  // Para colagens de álbuns inteligentes
}
```

### UploadFile
```typescript
interface UploadFile {
  id: string;
  name: string;
  size: string;
  previewUrl: string;
  status: 'uploading' | 'completed' | 'error' | 'pending';
  progress: number;
  errorMessage?: string;
}
```

---

## Componentes shadcn a Implementar

Para padronizar a interface, recomenda-se adicionar os seguintes componentes do shadcn:

| Componente | Uso |
|-----------|-----|
| Button | Botões consistentes |
| Input | Campos de formulário |
| Dialog | Modais (criar álbum, confirmar ações) |
| DropdownMenu | Menus de contexto |
| Toast | Notificações |
| Progress | Barras de progresso |
| Avatar | Exibição de foto de perfil |
| Card | Cards de álbuns e mídias |
| Checkbox | Seleção de itens |
