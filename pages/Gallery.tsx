/**
 * Página de Galeria - Exibe todas as mídias organizadas por data
 * Página principal da aplicação após o login
 */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA } from '../constants';
import { MediaItem } from '../types';
import { useMidias } from '@/hooks/useMidias';
import { Midia } from '@/lib/api';

/**
 * Converte dados da API para o formato MediaItem usado no frontend
 */
function converterParaMediaItem(midia: Midia): MediaItem {
    return {
        id: midia.id,
        thumbnailUrl: midia.thumbnailUrl,
        url: midia.url,
        title: midia.titulo,
        date: midia.data,
        group: midia.grupo,
        type: midia.tipo,
        duration: midia.duracao,
        isFavorite: midia.favorito,
        metadata: midia.metadata ? {
            width: midia.metadata.largura,
            height: midia.metadata.altura,
            size: midia.metadata.tamanho,
            camera: midia.metadata.camera,
            lens: midia.metadata.lente,
            iso: midia.metadata.iso,
            aperture: midia.metadata.abertura,
            shutter: midia.metadata.obturador,
            location: midia.metadata.localizacao,
        } : undefined,
    };
}

/**
 * Gallery - Galeria principal de fotos e vídeos
 * Agrupa mídias por período (Hoje, Ontem, mês/ano)
 */
const Gallery: React.FC = () => {
    const navigate = useNavigate();
    const { midias, midiasAgrupadas, carregando, erro, toggleFavorito } = useMidias();

    // Estado para itens selecionados
    const [itensSelecionados, setItensSelecionados] = useState<Set<string>>(new Set());

    /**
     * Usa dados da API se disponíveis, senão usa mock
     * Isso permite que o app funcione mesmo sem backend
     */
    const usandoApi = midias.length > 0;

    const groupedItems = usandoApi
        ? Object.keys(midiasAgrupadas).reduce((acc, grupo) => {
            acc[grupo] = midiasAgrupadas[grupo].map(converterParaMediaItem);
            return acc;
        }, {} as Record<string, MediaItem[]>)
        : MOCK_MEDIA.reduce((acc, item) => {
            if (!acc[item.group]) {
                acc[item.group] = [];
            }
            acc[item.group].push(item);
            return acc;
        }, {} as Record<string, MediaItem[]>);

    /**
     * Manipula o clique em um item da galeria
     * Navega para a visualização detalhada da mídia
     */
    const handleItemClick = (id: string) => {
        navigate(`/view/${id}`);
    };

    /**
     * Manipula o clique no botão de favorito
     */
    const handleFavoriteClick = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation(); // Evita navegação
        if (usandoApi) {
            await toggleFavorito(id);
        }
    };

    /**
     * Alterna seleção de um item
     */
    const handleSelectionClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setItensSelecionados(prev => {
            const novo = new Set(prev);
            if (novo.has(id)) {
                novo.delete(id);
            } else {
                novo.add(id);
            }
            return novo;
        });
    };

    // Mostra loading ou erro se necessário
    if (carregando && midias.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-slate-500">Carregando fotos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
            {/* Mensagem se usando dados mock */}
            {!usandoApi && !carregando && (
                <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
                    <strong>Modo demonstração:</strong> Exibindo dados de exemplo. Configure o backend para ver suas fotos reais.
                </div>
            )}

            {Object.keys(groupedItems).map((groupName, index) => {
                const isSelected = itensSelecionados.size > 0;
                const displayDate = groupName === "Hoje" ? "Seg, 24 de out" : groupName === "Ontem" ? "Dom, 23 de out" : "";

                return (
                    <div key={index} className="mb-10">
                        <div className="flex items-end gap-3 mb-5 sticky top-0 z-10 pt-2 pb-2 bg-background-light/95 backdrop-blur-sm w-full">
                            <h2 className="text-xl font-bold text-slate-900">{groupName}</h2>
                            {displayDate && <span className="text-sm font-medium text-slate-500 mb-1">{displayDate}</span>}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                            {groupedItems[groupName].map((item) => {
                                const itemSelecionado = itensSelecionados.has(item.id);

                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => handleItemClick(item.id)}
                                        className={`group relative aspect-square rounded-xl overflow-hidden bg-slate-200 cursor-pointer shadow-subtle hover:shadow-md transition-shadow ${itemSelecionado ? 'ring-2 ring-primary' : ''}`}
                                    >
                                        <img
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            src={item.thumbnailUrl}
                                        />
                                        {/* Overlays */}
                                        <div className={`absolute inset-0 ${itemSelecionado ? 'bg-black/20' : 'bg-black/0 group-hover:bg-black/10'} transition-colors duration-300`}></div>

                                        {/* Selection Checkmark */}
                                        <div className="absolute top-2 left-2">
                                            <button
                                                onClick={(e) => handleSelectionClick(e, item.id)}
                                                className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${itemSelecionado
                                                        ? 'bg-primary text-white'
                                                        : 'border-2 border-white/70 hover:bg-primary hover:border-primary bg-white/10 opacity-0 group-hover:opacity-100'
                                                    }`}
                                            >
                                                {itemSelecionado && <span className="material-symbols-outlined text-sm">check</span>}
                                            </button>
                                        </div>

                                        {/* Favorite Button */}
                                        <div className={`absolute top-2 right-2 transition-opacity ${item.isFavorite ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                            <button
                                                onClick={(e) => handleFavoriteClick(e, item.id)}
                                                className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-red-500 transition-colors"
                                            >
                                                <span className={`material-symbols-outlined text-lg ${item.isFavorite ? 'fill-1 text-red-500' : ''}`}>favorite</span>
                                            </button>
                                        </div>

                                        {/* Video Duration */}
                                        {item.type === 'video' && (
                                            <div className="absolute bottom-2 right-2">
                                                <span className="text-[10px] font-bold text-white bg-black/40 backdrop-blur-md px-1.5 py-0.5 rounded-md flex items-center gap-1 border border-white/10">
                                                    <span className="material-symbols-outlined text-[12px]">play_circle</span> {item.duration}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
            <div className="h-20"></div>
        </div>
    );
};

export default Gallery;
