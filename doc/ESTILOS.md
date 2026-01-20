# Sistema de Design e Estilos

## Visão Geral

O PixelCloud utiliza um sistema de design moderno baseado em:
- **Tailwind CSS 4** para estilos utilitários
- **Variáveis CSS** para temas e cores consistentes
- **shadcn/ui** (estilo new-york) para componentes

## Configuração do Tailwind

### Arquivo: `tailwind.config.js`

```javascript
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Arquivo: `postcss.config.js`

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## Variáveis CSS

### Tema Claro (`:root`)

| Variável | Valor | Uso |
|----------|-------|-----|
| `--background` | oklch(1 0 0) | Fundo principal |
| `--foreground` | oklch(0.145 0 0) | Texto principal |
| `--primary` | oklch(0.205 0 0) | Cor de destaque |
| `--secondary` | oklch(0.97 0 0) | Fundo secundário |
| `--muted` | oklch(0.97 0 0) | Elementos desabilitados |
| `--accent` | oklch(0.97 0 0) | Destaques sutis |
| `--destructive` | oklch(0.577 0.245 27.325) | Ações destrutivas |
| `--border` | oklch(0.922 0 0) | Bordas |
| `--radius` | 0.625rem | Raio padrão de bordas |

### Tema Escuro (`.dark`)

As mesmas variáveis com valores ajustados para modo escuro:

| Variável | Valor |
|----------|-------|
| `--background` | oklch(0.145 0 0) |
| `--foreground` | oklch(0.985 0 0) |
| `--primary` | oklch(0.922 0 0) |
| `--secondary` | oklch(0.269 0 0) |

## Cores da Sidebar

| Variável | Uso |
|----------|-----|
| `--sidebar` | Fundo da barra lateral |
| `--sidebar-foreground` | Texto da sidebar |
| `--sidebar-primary` | Itens ativos |
| `--sidebar-accent` | Hover de itens |
| `--sidebar-border` | Bordas internas |

## Cores para Gráficos

Para visualizações de dados, há 5 cores predefinidas:

- `--chart-1` a `--chart-5`

## Sistema de Raios

| Token | Cálculo |
|-------|---------|
| `--radius-sm` | `var(--radius) - 4px` |
| `--radius-md` | `var(--radius) - 2px` |
| `--radius-lg` | `var(--radius)` |
| `--radius-xl` | `var(--radius) + 4px` |
| `--radius-2xl` | `var(--radius) + 8px` |
| `--radius-3xl` | `var(--radius) + 12px` |
| `--radius-4xl` | `var(--radius) + 16px` |

## Classes Utilitárias Comuns

### Layouts

```css
/* Container principal */
.flex .h-screen .w-full .bg-background-light

/* Card com sombra sutil */
.rounded-xl .shadow-subtle .hover:shadow-md

/* Grade responsiva de galeria */
.grid .grid-cols-2 .sm:grid-cols-3 .md:grid-cols-4 .lg:grid-cols-5 .xl:grid-cols-6 .gap-4
```

### Tipografia

```css
/* Títulos */
.text-xl .font-bold .text-slate-900

/* Texto secundário */
.text-sm .text-slate-500

/* Labels */
.text-xs .font-semibold .uppercase .tracking-wider
```

### Botões

```css
/* Botão primário */
.bg-primary .hover:bg-blue-600 .text-white .px-5 .py-2.5 .rounded-lg .font-semibold .shadow-lg .shadow-blue-500/20

/* Botão de ícone */
.w-8 .h-8 .rounded-full .bg-white/40 .backdrop-blur-md
```

## Ícones

O projeto usa **Material Symbols** via Google Fonts e **Lucide React**:

```html
<span class="material-symbols-outlined">nome_do_icone</span>
```

Ícones comuns:
- `photo_library` - Logo
- `image` - Fotos
- `movie` - Vídeos
- `favorite` - Favoritos
- `cloud_upload` - Upload
- `search` - Busca
- `grid_view` / `view_comfy` - Alternância de grade

## Animações

### Transições Padrão

```css
.transition-colors .duration-300
.transition-transform .duration-500
.transition-opacity
```

### Efeitos de Hover

```css
/* Zoom suave em imagens */
.group-hover:scale-105

/* Overlay escuro */
.group-hover:bg-black/10
```

### Animação de Pulso

```css
.animate-pulse
```
Usado para indicadores de status (ex: badge "Novas Coleções Inteligentes").

## Usando shadcn/ui

### Instalando novos componentes

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add dialog
```

### Configuração atual (`components.json`)

```json
{
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "index.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  }
}
```

### Função utilitária `cn`

```typescript
// lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Uso: combina classes condicionais de forma inteligente.
