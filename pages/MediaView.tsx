/**
 * Página de Visualização de Mídia - Exibe uma foto/vídeo em tela cheia
 * Mostra detalhes, metadados e permite ações como favoritar, editar, excluir
 */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Midia, buscarMidia, toggleFavorito } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Formata a data para exibição
 */
function formatarData(dataStr: string): string {
    const data = new Date(dataStr);
    return data.toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

const MediaView: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [midia, setMidia] = useState<Midia | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    // Carregar mídia ao montar
    useEffect(() => {
        async function carregar() {
            if (!id) return;

            setCarregando(true);
            const resposta = await buscarMidia(id);

            if (resposta.sucesso && resposta.dados) {
                setMidia(resposta.dados);
            } else {
                setErro(resposta.erro?.mensagem || 'Erro ao carregar mídia');
            }
            setCarregando(false);
        }

        carregar();
    }, [id]);

    // Alternar favorito
    const handleToggleFavorito = async () => {
        if (!midia) return;

        const resposta = await toggleFavorito(midia.id);
        if (resposta.sucesso && resposta.dados) {
            setMidia({ ...midia, favorito: resposta.dados.favorito });
        }
    };

    // Loading state
    if (carregando) {
        return (
            <div className="fixed inset-0 bg-background-light z-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-slate-500">Carregando mídia...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (erro || !midia) {
        return (
            <div className="fixed inset-0 bg-background-light z-50 flex items-center justify-center">
                <div className="text-center">
                    <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">broken_image</span>
                    <p className="text-slate-500">{erro || 'Mídia não encontrada'}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                    >
                        Voltar à galeria
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-background-light z-50 flex h-full w-full overflow-hidden text-gray-900">
            {/* Main Canvas Area */}
            <div className="relative flex-1 flex flex-col h-full bg-background-light group/canvas overflow-hidden">
                {/* Top Bar */}
                <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-white/90 to-transparent transition-opacity duration-300">
                    <div className="flex items-center gap-4 text-gray-800">
                        <button onClick={() => navigate(-1)} className="flex items-center justify-center size-10 rounded-full hover:bg-black/5 transition">
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <div className="flex flex-col">
                            <h2 className="text-sm font-bold leading-tight tracking-wide text-gray-900">{midia.titulo}</h2>
                            <span className="text-xs text-gray-500">{formatarData(midia.data)}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleToggleFavorito}
                            className={`flex items-center justify-center size-10 rounded-full transition group ${midia.favorito
                                    ? 'bg-red-50 text-red-500'
                                    : 'bg-black/5 text-gray-700 hover:bg-primary/10 hover:text-primary'
                                }`}
                            title="Favoritar"
                        >
                            <span className={`material-symbols-outlined group-hover:filled ${midia.favorito ? 'fill-1' : ''}`}>favorite</span>
                        </button>
                        <button className="flex items-center justify-center size-10 rounded-full bg-black/5 text-gray-700 hover:bg-black/10 transition" title="Compartilhar">
                            <span className="material-symbols-outlined">ios_share</span>
                        </button>
                        <button className="flex items-center justify-center size-10 rounded-full bg-black/5 text-gray-700 hover:bg-red-50 hover:text-red-600 transition" title="Excluir">
                            <span className="material-symbols-outlined">delete</span>
                        </button>
                        <div className="w-px h-6 bg-gray-300 mx-2"></div>
                        <button onClick={() => navigate('/')} className="flex items-center justify-center size-10 rounded-full hover:bg-black/5 text-gray-700 transition" title="Fechar">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </header>

                {/* Image Display */}
                <div className="flex-1 flex items-center justify-center relative w-full h-full p-4 select-none">
                    <button className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-md border border-gray-100 hover:bg-white hover:text-primary hover:scale-110 backdrop-blur-sm transition-all duration-200 opacity-0 group-hover/canvas:opacity-100">
                        <span className="material-symbols-outlined text-3xl">chevron_left</span>
                    </button>
                    <div className="relative max-w-full max-h-full transition-transform duration-300">
                        {midia.tipo === 'video' ? (
                            <video
                                controls
                                className="max-h-[calc(100vh-140px)] max-w-full object-contain rounded-sm shadow-xl"
                                src={midia.url}
                            />
                        ) : (
                            <img
                                alt={midia.titulo}
                                className="max-h-[calc(100vh-140px)] max-w-full object-contain rounded-sm shadow-xl"
                                src={midia.url}
                            />
                        )}
                    </div>
                    <button className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-md border border-gray-100 hover:bg-white hover:text-primary hover:scale-110 backdrop-blur-sm transition-all duration-200 opacity-0 group-hover/canvas:opacity-100">
                        <span className="material-symbols-outlined text-3xl">chevron_right</span>
                    </button>
                </div>
            </div>

            {/* Sidebar Info */}
            <div className="w-80 shrink-0 bg-white border-l border-gray-200 flex flex-col z-20 shadow-xl overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                    <h3 className="text-gray-900 font-bold text-lg tracking-tight">Informações</h3>
                </div>

                <div className="p-5 space-y-8">
                    {/* Details */}
                    <div>
                        <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">Detalhes</h4>
                        <div className="grid grid-cols-[1fr_2fr] gap-y-4 text-sm">
                            <div className="text-gray-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">calendar_today</span>
                                Data
                            </div>
                            <div className="text-gray-900 text-right font-medium">{formatarData(midia.data)}</div>

                            {midia.metadata && (
                                <>
                                    <div className="text-gray-500 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">aspect_ratio</span>
                                        Tamanho
                                    </div>
                                    <div className="text-gray-900 text-right font-medium">
                                        {midia.metadata.largura} × {midia.metadata.altura}
                                    </div>
                                    <div className="text-gray-500 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">hard_drive</span>
                                        Arquivo
                                    </div>
                                    <div className="text-gray-900 text-right font-medium">{midia.metadata.tamanho}</div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Device - Se tiver metadados de câmera */}
                    {midia.metadata?.camera && (
                        <div className="border-t border-gray-200 pt-6">
                            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">Dispositivo</h4>
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="size-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 shadow-sm">
                                        <span className="material-symbols-outlined">photo_camera</span>
                                    </div>
                                    <div>
                                        <p className="text-gray-900 font-bold text-sm">{midia.metadata.camera}</p>
                                        {midia.metadata.lente && (
                                            <p className="text-gray-500 text-xs">{midia.metadata.lente}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {midia.metadata.iso && (
                                        <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                            <span className="text-gray-400 text-[10px] uppercase font-bold">ISO</span>
                                            <span className="text-gray-900 text-xs font-bold">{midia.metadata.iso}</span>
                                        </div>
                                    )}
                                    {midia.metadata.abertura && (
                                        <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                            <span className="text-gray-400 text-[10px] uppercase font-bold">Abertura</span>
                                            <span className="text-gray-900 text-xs font-bold">{midia.metadata.abertura}</span>
                                        </div>
                                    )}
                                    {midia.metadata.obturador && (
                                        <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                            <span className="text-gray-400 text-[10px] uppercase font-bold">Obturador</span>
                                            <span className="text-gray-900 text-xs font-bold">{midia.metadata.obturador}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Localização - Se tiver */}
                    {midia.metadata?.localizacao && (
                        <div className="border-t border-gray-200 pt-6 pb-6">
                            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">Localização</h4>
                            <div className="flex items-center gap-2 text-gray-700">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                                <span className="text-sm">{midia.metadata.localizacao}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MediaView;
