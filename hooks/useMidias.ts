/**
 * Hook para gerenciamento de mídias
 * Fornece funções para listar, favoritar e buscar mídias
 */
import { useState, useCallback, useEffect } from 'react';
import {
    Midia,
    listarMidias,
    ListarMidiasParams,
    toggleFavorito as apiToggleFavorito
} from '@/lib/api';

export interface UseMidiasOptions {
    /** Carregar mídias automaticamente ao montar */
    carregarAoMontar?: boolean;
    /** Parâmetros iniciais de busca */
    parametrosIniciais?: ListarMidiasParams;
}

export interface UseMidiasReturn {
    /** Lista de mídias */
    midias: Midia[];
    /** Mídias agrupadas por período */
    midiasAgrupadas: Record<string, Midia[]>;
    /** Indica se está carregando */
    carregando: boolean;
    /** Mensagem de erro */
    erro: string | null;
    /** Total de mídias */
    total: number;
    /** Página atual */
    pagina: number;
    /** Total de páginas */
    totalPaginas: number;
    /** Função para carregar mídias */
    carregar: (params?: ListarMidiasParams) => Promise<void>;
    /** Função para carregar próxima página */
    carregarMais: () => Promise<void>;
    /** Função para alternar favorito */
    toggleFavorito: (midiaId: string) => Promise<void>;
    /** Função para buscar mídias */
    buscar: (termo: string) => Promise<void>;
    /** Função para filtrar por tipo */
    filtrarPorTipo: (tipo: 'image' | 'video' | null) => Promise<void>;
}

/**
 * Hook para gerenciamento de mídias
 */
export function useMidias(options: UseMidiasOptions = {}): UseMidiasReturn {
    const { carregarAoMontar = true, parametrosIniciais = {} } = options;

    const [midias, setMidias] = useState<Midia[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);
    const [total, setTotal] = useState(0);
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [parametrosAtuais, setParametrosAtuais] = useState<ListarMidiasParams>(parametrosIniciais);

    /**
     * Agrupa mídias por período (grupo)
     */
    const midiasAgrupadas = midias.reduce((acc, midia) => {
        if (!acc[midia.grupo]) {
            acc[midia.grupo] = [];
        }
        acc[midia.grupo].push(midia);
        return acc;
    }, {} as Record<string, Midia[]>);

    /**
     * Carrega mídias da API
     */
    const carregar = useCallback(async (params: ListarMidiasParams = {}) => {
        setCarregando(true);
        setErro(null);

        const novosParams = { ...parametrosAtuais, ...params };
        setParametrosAtuais(novosParams);

        try {
            const resposta = await listarMidias(novosParams);

            if (resposta.sucesso && resposta.dados) {
                setMidias(resposta.dados.midias);
                setTotal(resposta.dados.total);
                setPagina(resposta.dados.pagina);
                setTotalPaginas(resposta.dados.totalPaginas);
            } else {
                setErro(resposta.erro?.mensagem || 'Erro ao carregar mídias');
            }
        } catch {
            setErro('Erro de conexão');
        } finally {
            setCarregando(false);
        }
    }, [parametrosAtuais]);

    /**
     * Carrega mais mídias (próxima página)
     */
    const carregarMais = useCallback(async () => {
        if (pagina >= totalPaginas || carregando) return;

        setCarregando(true);

        try {
            const resposta = await listarMidias({
                ...parametrosAtuais,
                pagina: pagina + 1
            });

            if (resposta.sucesso && resposta.dados) {
                setMidias(prev => [...prev, ...resposta.dados!.midias]);
                setPagina(resposta.dados.pagina);
            }
        } catch {
            setErro('Erro ao carregar mais mídias');
        } finally {
            setCarregando(false);
        }
    }, [pagina, totalPaginas, carregando, parametrosAtuais]);

    /**
     * Alterna favorito de uma mídia
     */
    const toggleFavorito = useCallback(async (midiaId: string) => {
        try {
            const resposta = await apiToggleFavorito(midiaId);

            if (resposta.sucesso && resposta.dados) {
                setMidias(prev =>
                    prev.map(m =>
                        m.id === midiaId
                            ? { ...m, favorito: resposta.dados!.favorito }
                            : m
                    )
                );
            }
        } catch {
            setErro('Erro ao atualizar favorito');
        }
    }, []);

    /**
     * Busca mídias por termo
     */
    const buscar = useCallback(async (termo: string) => {
        await carregar({ busca: termo, pagina: 1 });
    }, [carregar]);

    /**
     * Filtra mídias por tipo
     */
    const filtrarPorTipo = useCallback(async (tipo: 'image' | 'video' | null) => {
        await carregar({ tipo: tipo || undefined, pagina: 1 });
    }, [carregar]);

    // Carrega mídias ao montar, se configurado
    useEffect(() => {
        if (carregarAoMontar) {
            carregar();
        }
    }, [carregarAoMontar]); // eslint-disable-line react-hooks/exhaustive-deps

    return {
        midias,
        midiasAgrupadas,
        carregando,
        erro,
        total,
        pagina,
        totalPaginas,
        carregar,
        carregarMais,
        toggleFavorito,
        buscar,
        filtrarPorTipo,
    };
}
