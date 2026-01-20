/**
 * Hook para gerenciamento de upload de arquivos
 * Fornece funções para upload com progresso e gestão de fila
 */
import { useState, useCallback, useRef, useEffect } from 'react';
import { uploadArquivo, UploadResponse } from '@/lib/api';

export interface ArquivoUpload {
    id: string;
    arquivo: File;
    nome: string;
    tamanho: string;
    previewUrl?: string;
    progresso: number;
    status: 'pending' | 'uploading' | 'completed' | 'error';
    erro?: string;
    resposta?: UploadResponse;
}

export interface UseUploadReturn {
    /** Lista de arquivos na fila */
    arquivos: ArquivoUpload[];
    /** Indica se há uploads em andamento */
    enviando: boolean;
    /** Adiciona arquivos à fila de upload */
    adicionarArquivos: (files: FileList | File[]) => void;
    /** Remove arquivo da fila */
    removerArquivo: (id: string) => void;
    /** Inicia o upload de todos os arquivos pendentes */
    iniciarUpload: () => void;
    /** Limpa arquivos concluídos */
    limparConcluidos: () => void;
    /** Limpa todos os arquivos */
    limparTodos: () => void;
}

/**
 * Formata tamanho de arquivo para exibição
 */
function formatarTamanho(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Gera ID único para arquivo
 */
function gerarId(): string {
    return `upload_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Hook para gerenciamento de uploads
 */
export function useUpload(): UseUploadReturn {
    const [arquivos, setArquivos] = useState<ArquivoUpload[]>([]);
    const [enviando, setEnviando] = useState(false);

    // Ref para controlar se deve iniciar upload
    const deveIniciarUpload = useRef(false);
    // Ref para acessar arquivos atuais sem stale closure
    const arquivosRef = useRef<ArquivoUpload[]>([]);

    // Mantém ref sincronizado com estado
    useEffect(() => {
        arquivosRef.current = arquivos;
    }, [arquivos]);

    /**
     * Adiciona arquivos à fila de upload
     */
    const adicionarArquivos = useCallback((files: FileList | File[]) => {
        const novosArquivos: ArquivoUpload[] = Array.from(files).map((arquivo) => {
            const id = gerarId();
            let previewUrl: string | undefined;

            // Cria preview para imagens
            if (arquivo.type.startsWith('image/')) {
                previewUrl = URL.createObjectURL(arquivo);
            }

            return {
                id,
                arquivo,
                nome: arquivo.name,
                tamanho: formatarTamanho(arquivo.size),
                previewUrl,
                progresso: 0,
                status: 'pending' as const,
            };
        });

        setArquivos(prev => [...prev, ...novosArquivos]);
        // Marca para iniciar upload automaticamente
        deveIniciarUpload.current = true;
    }, []);

    /**
     * Remove arquivo da fila
     */
    const removerArquivo = useCallback((id: string) => {
        setArquivos(prev => {
            const arquivo = prev.find(a => a.id === id);
            if (arquivo?.previewUrl) {
                URL.revokeObjectURL(arquivo.previewUrl);
            }
            return prev.filter(a => a.id !== id);
        });
    }, []);

    /**
     * Atualiza progresso de um arquivo
     */
    const atualizarProgresso = useCallback((id: string, progresso: number) => {
        setArquivos(prev =>
            prev.map(a =>
                a.id === id ? { ...a, progresso, status: 'uploading' as const } : a
            )
        );
    }, []);

    /**
     * Marca arquivo como concluído
     */
    const marcarConcluido = useCallback((id: string, resposta: UploadResponse) => {
        setArquivos(prev =>
            prev.map(a =>
                a.id === id
                    ? { ...a, status: 'completed' as const, progresso: 100, resposta }
                    : a
            )
        );
    }, []);

    /**
     * Marca arquivo com erro
     */
    const marcarErro = useCallback((id: string, erro: string) => {
        setArquivos(prev =>
            prev.map(a =>
                a.id === id
                    ? { ...a, status: 'error' as const, erro }
                    : a
            )
        );
    }, []);

    /**
     * Processa upload de um arquivo
     */
    const processarUpload = useCallback(async (arquivo: ArquivoUpload) => {
        try {
            const resposta = await uploadArquivo(
                arquivo.arquivo,
                (progresso) => atualizarProgresso(arquivo.id, progresso)
            );

            if (resposta.sucesso && resposta.dados) {
                marcarConcluido(arquivo.id, resposta.dados);
            } else {
                marcarErro(arquivo.id, resposta.erro?.mensagem || 'Erro no upload');
            }
        } catch {
            marcarErro(arquivo.id, 'Erro de conexão');
        }
    }, [atualizarProgresso, marcarConcluido, marcarErro]);

    /**
     * Efeito para processar uploads pendentes
     */
    useEffect(() => {
        if (!deveIniciarUpload.current || enviando) return;

        const pendentes = arquivos.filter(a => a.status === 'pending');
        if (pendentes.length === 0) {
            deveIniciarUpload.current = false;
            return;
        }

        deveIniciarUpload.current = false;
        setEnviando(true);

        // Processa uploads sequencialmente
        const processarTodos = async () => {
            for (const arquivo of pendentes) {
                await processarUpload(arquivo);
            }
            setEnviando(false);
        };

        processarTodos();
    }, [arquivos, enviando, processarUpload]);

    /**
     * Inicia upload manualmente (força reprocessamento)
     */
    const iniciarUpload = useCallback(() => {
        deveIniciarUpload.current = true;
        // Força re-render para acionar useEffect
        setArquivos(prev => [...prev]);
    }, []);

    /**
     * Limpa arquivos concluídos
     */
    const limparConcluidos = useCallback(() => {
        setArquivos(prev => {
            prev.filter(a => a.status === 'completed').forEach(a => {
                if (a.previewUrl) URL.revokeObjectURL(a.previewUrl);
            });
            return prev.filter(a => a.status !== 'completed');
        });
    }, []);

    /**
     * Limpa todos os arquivos
     */
    const limparTodos = useCallback(() => {
        arquivosRef.current.forEach(a => {
            if (a.previewUrl) URL.revokeObjectURL(a.previewUrl);
        });
        setArquivos([]);
    }, []);

    return {
        arquivos,
        enviando,
        adicionarArquivos,
        removerArquivo,
        iniciarUpload,
        limparConcluidos,
        limparTodos,
    };
}
