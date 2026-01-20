/**
 * Definições de tipos TypeScript para o PixelCloud
 * Todas as interfaces principais da aplicação
 */

/**
 * Representa um item de mídia (foto ou vídeo) na galeria
 */
export interface MediaItem {
  /** Identificador único da mídia */
  id: string;
  /** URL completa do arquivo de mídia */
  url: string;
  /** URL da miniatura para exibição em grade */
  thumbnailUrl: string;
  /** Título ou nome do arquivo */
  title: string;
  /** Data de criação no formato ISO 8601 */
  date: string;
  /** Grupo de agrupamento: "Hoje", "Ontem", "Janeiro de 2024", etc. */
  group: string;
  /** Tipo de mídia */
  type: 'image' | 'video';
  /** Duração do vídeo no formato "M:SS" (apenas para vídeos) */
  duration?: string;
  /** Indica se a mídia está marcada como favorita */
  isFavorite?: boolean;
  /** Metadados técnicos da mídia (EXIF para fotos) */
  metadata?: {
    /** Largura em pixels */
    width: number;
    /** Altura em pixels */
    height: number;
    /** Tamanho formatado: "24.2 MP" ou "8.4 MB" */
    size: string;
    /** Modelo da câmera: "Sony A7III" */
    camera?: string;
    /** Modelo da lente: "FE 35mm f/1.8" */
    lens?: string;
    /** Sensibilidade ISO: "100", "400" */
    iso?: string;
    /** Abertura: "f/1.8", "f/2.8" */
    aperture?: string;
    /** Velocidade do obturador: "1/200s" */
    shutter?: string;
    /** Localização geográfica */
    location?: string;
  };
}

/**
 * Representa um álbum de fotos (criado pelo usuário ou inteligente)
 */
export interface Album {
  /** Identificador único do álbum */
  id: string;
  /** Nome do álbum */
  title: string;
  /** Quantidade de mídias no álbum */
  count: number;
  /** URL da imagem de capa */
  coverUrl: string;
  /** Tipo do álbum: criado pelo usuário ou gerado automaticamente */
  type: 'user' | 'smart';
  /** Subtipo para álbuns inteligentes */
  smartType?: 'people' | 'places' | 'favorites' | 'recent';
  /** URLs de preview para colagens de álbuns inteligentes */
  previewImages?: string[];
}

/**
 * Representa um arquivo sendo enviado via upload
 */
export interface UploadFile {
  /** Identificador único do upload */
  id: string;
  /** Nome do arquivo original */
  name: string;
  /** Tamanho formatado: "4.2 MB" */
  size: string;
  /** URL de preview local (blob URL) */
  previewUrl: string;
  /** Estado atual do upload */
  status: 'uploading' | 'completed' | 'error' | 'pending';
  /** Percentual de progresso (0-100) */
  progress: number;
  /** Mensagem de erro (quando status = 'error') */
  errorMessage?: string;
}
