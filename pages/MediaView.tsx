import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MOCK_MEDIA } from '../constants';

const MediaView: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const item = MOCK_MEDIA.find(i => i.id === id) || MOCK_MEDIA.find(i => i.id === "8"); // Fallback to specific item for demo

    if (!item) return <div>Media not found</div>;

    const thumbnails = [
        MOCK_MEDIA[3], MOCK_MEDIA[4], item, MOCK_MEDIA[0], MOCK_MEDIA[2], MOCK_MEDIA[5]
    ].filter(Boolean);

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
                            <h2 className="text-sm font-bold leading-tight tracking-wide text-gray-900">IMG_20230521_Kyoto.jpg</h2>
                            <span className="text-xs text-gray-500">21 de Maio, 2023 • 14:30</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center justify-center size-10 rounded-full bg-black/5 text-gray-700 hover:bg-primary/10 hover:text-primary transition group" title="Favoritar">
                            <span className="material-symbols-outlined group-hover:filled">favorite</span>
                        </button>
                        <button className="flex items-center justify-center size-10 rounded-full bg-black/5 text-gray-700 hover:bg-black/10 transition" title="Editar">
                            <span className="material-symbols-outlined">edit</span>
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
                <div className="flex-1 flex items-center justify-center relative w-full h-full p-4 pb-28 select-none">
                    <button className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-md border border-gray-100 hover:bg-white hover:text-primary hover:scale-110 backdrop-blur-sm transition-all duration-200 opacity-0 group-hover/canvas:opacity-100">
                        <span className="material-symbols-outlined text-3xl">chevron_left</span>
                    </button>
                    <div className="relative max-w-full max-h-full transition-transform duration-300">
                        <img 
                            alt={item.title}
                            className="max-h-[calc(100vh-140px)] max-w-full object-contain rounded-sm shadow-xl" 
                            src={item.url} 
                        />
                    </div>
                    <button className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-md border border-gray-100 hover:bg-white hover:text-primary hover:scale-110 backdrop-blur-sm transition-all duration-200 opacity-0 group-hover/canvas:opacity-100">
                        <span className="material-symbols-outlined text-3xl">chevron_right</span>
                    </button>
                </div>

                {/* Filmstrip */}
                <div className="absolute bottom-0 left-0 right-0 z-30 h-24 bg-gradient-to-t from-background-light via-background-light/90 to-transparent flex items-center justify-center gap-3 px-10 pb-4 pt-8 overflow-x-auto no-scrollbar">
                    {thumbnails.map((thumb) => {
                         if (!thumb) return null;
                         const isCurrent = thumb.id === item.id;
                         return (
                            <div key={thumb.id} className={`relative shrink-0 cursor-pointer rounded-lg overflow-hidden transition-all duration-200 ${isCurrent ? 'h-16 w-24 shadow-lg ring-2 ring-primary ring-offset-2 ring-offset-background-light z-10 scale-105' : 'h-14 w-20 opacity-60 hover:opacity-100 hover:scale-105 border border-transparent hover:border-primary shadow-sm'}`}>
                                <div 
                                    className="w-full h-full bg-cover bg-center" 
                                    style={{ backgroundImage: `url('${thumb.thumbnailUrl}')` }}
                                ></div>
                            </div>
                         )
                    })}
                </div>
            </div>

            {/* Sidebar Info */}
            <div className="w-80 shrink-0 bg-white border-l border-gray-200 flex flex-col z-20 shadow-xl overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                    <h3 className="text-gray-900 font-bold text-lg tracking-tight">Informações</h3>
                    <button className="text-gray-400 hover:text-gray-700 transition">
                        <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                </div>
                
                <div className="p-5 space-y-8">
                    {/* Tags */}
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700 border border-gray-200 hover:border-primary/50 cursor-pointer transition">Natureza</span>
                            <span className="px-2.5 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700 border border-gray-200 hover:border-primary/50 cursor-pointer transition">Paisagem</span>
                            <span className="px-2.5 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700 border border-gray-200 hover:border-primary/50 cursor-pointer transition">Kyoto</span>
                            <button className="px-2 py-1 rounded-full bg-transparent text-xs font-medium text-gray-500 border border-dashed border-gray-300 hover:text-primary hover:border-primary transition flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">add</span> Add Tag
                            </button>
                        </div>
                        <textarea className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none h-20" placeholder="Adicionar descrição..."></textarea>
                    </div>

                    {/* Details */}
                    <div>
                        <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">Detalhes</h4>
                        <div className="grid grid-cols-[1fr_2fr] gap-y-4 text-sm">
                            <div className="text-gray-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">calendar_today</span>
                                Data
                            </div>
                            <div className="text-gray-900 text-right font-medium">21 de Maio, 2023, 14:30</div>
                            <div className="text-gray-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">aspect_ratio</span>
                                Tamanho
                            </div>
                            <div className="text-gray-900 text-right font-medium">6000 × 4000 <span className="text-gray-400 ml-1 font-normal">(24.2 MP)</span></div>
                            <div className="text-gray-500 flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">hard_drive</span>
                                Arquivo
                            </div>
                            <div className="text-gray-900 text-right font-medium">8.4 MB <span className="text-gray-400 ml-1 font-normal">JPG</span></div>
                        </div>
                    </div>

                    {/* Device */}
                    <div className="border-t border-gray-200 pt-6">
                        <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">Dispositivo</h4>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="size-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 shadow-sm">
                                    <span className="material-symbols-outlined">photo_camera</span>
                                </div>
                                <div>
                                    <p className="text-gray-900 font-bold text-sm">Sony A7III</p>
                                    <p className="text-gray-500 text-xs">FE 35mm f/1.8</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                    <span className="text-gray-400 text-[10px] uppercase font-bold">ISO</span>
                                    <span className="text-gray-900 text-xs font-bold">100</span>
                                </div>
                                <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                    <span className="text-gray-400 text-[10px] uppercase font-bold">Abertura</span>
                                    <span className="text-gray-900 text-xs font-bold">f/1.8</span>
                                </div>
                                <div className="flex flex-col items-center p-2 rounded bg-white border border-gray-100 shadow-sm">
                                    <span className="text-gray-400 text-[10px] uppercase font-bold">Obturador</span>
                                    <span className="text-gray-900 text-xs font-bold">1/200s</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="border-t border-gray-200 pt-6 pb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Localização</h4>
                            <button className="text-primary text-xs hover:underline font-medium">Editar</button>
                        </div>
                        <div className="w-full h-40 rounded-xl overflow-hidden relative group cursor-pointer border border-gray-200 shadow-sm">
                            <div 
                                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition duration-500 opacity-60" 
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCAYqRjQtc8C0REcuj-D66ajGDAKV92ddZlZvxnDWWbK6LFdFjmMWWOQ4-YLyyEKY6YxK0PBTnIDaAMqPrdN2f-t0f0dF9-jZOlEjcJRFmEnNF94mUg0-NmcnGNS5KPbYnZ20bbso2n0c1wqk5NBaetG46Qgx-LKH57PTQyvqQU7ef4SNed-tkL5ox--NLPLGUTTGrffIj9WKNNpEHsUynT7rDRm2dG3Ax0SktL9kE9uM3hXsFeUneZCWZRblFxjX6XZhHK-Sgvr9_X')" }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative">
                                    <span className="material-symbols-outlined text-red-500 text-4xl drop-shadow-lg animate-bounce">location_on</span>
                                    <div className="w-8 h-2 bg-black/30 rounded-[100%] absolute bottom-1 left-1 blur-[2px]"></div>
                                </div>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3">
                                <p className="text-white font-bold text-sm truncate drop-shadow-md">Floresta de Bambu de Arashiyama</p>
                                <p className="text-white/80 text-xs truncate drop-shadow-md">Kyoto, Japão</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MediaView;
