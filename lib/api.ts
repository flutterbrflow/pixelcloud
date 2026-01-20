/**
 * Cliente de API para comunicação com o backend PHP
 * Gerencia requisições HTTP e autenticação JWT
 */

/** URL base da API - Servidor NAS QNAP */
export const API_BASE_URL = 'http://nas2/pixelcloud/backend/api';

/**
 * Interface para resposta padrão da API
 */
interface ApiResponse<T> {
    sucesso: boolean;
    dados?: T;
    erro?: {
        codigo: string;
        mensagem: string;
    };
}

/**
 * Obtém o token JWT do localStorage
 */
function getToken(): string | null {
    return localStorage.getItem('pixelcloud_token');
}

/**
 * Salva o token JWT no localStorage
 * @param token - Token JWT
 */
export function setToken(token: string): void {
    localStorage.setItem('pixelcloud_token', token);
}

/**
 * Remove o token JWT do localStorage
 */
export function removeToken(): void {
    localStorage.removeItem('pixelcloud_token');
}

/**
 * Cliente HTTP para requisições à API
 * Adiciona automaticamente o token JWT se disponível
 */
async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const token = getToken();

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        // Enviar por ambos headers para compatibilidade com QNAP
        (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
        (headers as Record<string, string>)['X-Auth-Token'] = token;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                sucesso: false,
                erro: data.erro || {
                    codigo: 'UNKNOWN_ERROR',
                    mensagem: response.statusText,
                },
            };
        }

        return data as ApiResponse<T>;
    } catch (error) {
        return {
            sucesso: false,
            erro: {
                codigo: 'NETWORK_ERROR',
                mensagem: 'Erro de conexão com o servidor. Verifique sua internet.',
            },
        };
    }
}

// ============================================
// AUTENTICAÇÃO
// ============================================

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    avatarUrl?: string;
    tipoConta: 'free' | 'pro';
}

export interface LoginResponse {
    usuario: Usuario;
    token: string;
}

/**
 * Realiza login com email e senha
 */
export async function login(email: string, senha: string): Promise<ApiResponse<LoginResponse>> {
    return apiRequest<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, senha }),
    });
}

/**
 * Registra um novo usuário
 */
export async function registrar(
    nome: string,
    email: string,
    senha: string
): Promise<ApiResponse<LoginResponse>> {
    return apiRequest<LoginResponse>('/auth/registrar', {
        method: 'POST',
        body: JSON.stringify({ nome, email, senha }),
    });
}

// ============================================
// MÍDIAS
// ============================================

export interface Midia {
    id: string;
    url: string;
    thumbnailUrl: string;
    titulo: string;
    data: string;
    grupo: string;
    tipo: 'image' | 'video';
    duracao?: string;
    favorito: boolean;
    metadata?: {
        largura: number;
        altura: number;
        tamanho: string;
        camera?: string;
        lente?: string;
        iso?: string;
        abertura?: string;
        obturador?: string;
        localizacao?: string;
    };
}

export interface ListarMidiasResponse {
    midias: Midia[];
    total: number;
    pagina: number;
    totalPaginas: number;
}

export interface ListarMidiasParams {
    pagina?: number;
    limite?: number;
    tipo?: 'image' | 'video';
    favorito?: boolean;
    busca?: string;
}

/**
 * Lista mídias do usuário com filtros e paginação
 */
export async function listarMidias(
    params: ListarMidiasParams = {}
): Promise<ApiResponse<ListarMidiasResponse>> {
    const searchParams = new URLSearchParams();

    if (params.pagina) searchParams.set('pagina', String(params.pagina));
    if (params.limite) searchParams.set('limite', String(params.limite));
    if (params.tipo) searchParams.set('tipo', params.tipo);
    if (params.favorito !== undefined) searchParams.set('favorito', String(params.favorito));
    if (params.busca) searchParams.set('busca', params.busca);

    const query = searchParams.toString();
    return apiRequest<ListarMidiasResponse>(`/midias/listar.php${query ? `?${query}` : ''}`);
}

/**
 * Marca/desmarca uma mídia como favorita
 */
export async function toggleFavorito(midiaId: string): Promise<ApiResponse<{ favorito: boolean }>> {
    return apiRequest(`/midias/favoritar.php?id=${midiaId}`, {
        method: 'POST',
    });
}

/**
 * Busca uma mídia específica pelo ID
 */
export async function buscarMidia(midiaId: string): Promise<ApiResponse<Midia>> {
    return apiRequest<Midia>(`/midias/buscar.php?id=${midiaId}`);
}

// ============================================
// UPLOAD
// ============================================

export interface UploadResponse {
    id: string;
    nome: string;
    tamanho: string;
    url: string;
    thumbnailUrl: string;
    tipo: 'image' | 'video';
    status: 'completed';
}

/**
 * Faz upload de um arquivo de mídia
 * @param arquivo - Arquivo a ser enviado
 * @param onProgress - Callback para progresso do upload
 */
export function uploadArquivo(
    arquivo: File,
    onProgress?: (progress: number) => void
): Promise<ApiResponse<UploadResponse>> {
    return new Promise((resolve) => {
        const formData = new FormData();
        formData.append('arquivo', arquivo);

        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
            if (event.lengthComputable && onProgress) {
                const progress = Math.round((event.loaded / event.total) * 100);
                onProgress(progress);
            }
        });

        xhr.addEventListener('load', () => {
            try {
                const response = JSON.parse(xhr.responseText);
                resolve(response);
            } catch {
                resolve({
                    sucesso: false,
                    erro: {
                        codigo: 'PARSE_ERROR',
                        mensagem: 'Erro ao processar resposta do servidor',
                    },
                });
            }
        });

        xhr.addEventListener('error', () => {
            resolve({
                sucesso: false,
                erro: {
                    codigo: 'UPLOAD_ERROR',
                    mensagem: 'Erro no upload do arquivo',
                },
            });
        });

        const token = getToken();
        xhr.open('POST', `${API_BASE_URL}/upload/enviar.php`);
        if (token) {
            // Enviar por ambos headers para compatibilidade com QNAP
            xhr.setRequestHeader('Authorization', `Bearer ${token}`);
            xhr.setRequestHeader('X-Auth-Token', token);
        }
        xhr.send(formData);
    });
}

// ============================================
// ÁLBUNS
// ============================================

export interface Album {
    id: string;
    titulo: string;
    descricao?: string;
    coverUrl?: string;
    count: number;
    tipo: 'user' | 'smart';
    tipoInteligente?: 'people' | 'places' | 'favorites' | 'recent';
    criadoEm: string;
}

export interface ListarAlbunsResponse {
    albuns: Album[];
    total: number;
}

/**
 * Lista álbuns do usuário
 */
export async function listarAlbuns(): Promise<ApiResponse<ListarAlbunsResponse>> {
    return apiRequest<ListarAlbunsResponse>('/albuns/listar.php');
}

/**
 * Cria um novo álbum
 */
export async function criarAlbum(
    titulo: string,
    descricao?: string
): Promise<ApiResponse<Album>> {
    return apiRequest<Album>('/albuns/criar.php', {
        method: 'POST',
        body: JSON.stringify({ titulo, descricao }),
    });
}
