import React from 'react';
import { SMART_ALBUMS, USER_ALBUMS } from '../constants';

const Albums: React.FC = () => {
    return (
        <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth">
            <div className="max-w-[1400px] mx-auto flex flex-col gap-8 pb-10">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900">Álbuns</h2>
                        <p className="text-slate-500 mt-1 text-base">Gerencie suas coleções e memórias</p>
                    </div>
                    <button className="bg-primary hover:bg-sky-600 text-white px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/30 transition-all transform hover:scale-105 active:scale-95">
                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                        Criar Novo Álbum
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-semibold hover:border-primary hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                        Ordenar por Data
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-semibold hover:border-primary hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-[18px]">sort_by_alpha</span>
                        Ordenar por Nome
                    </button>
                    <div className="ml-auto flex bg-white border border-slate-200 rounded-lg p-1 gap-1 shadow-sm">
                        <button className="p-1.5 rounded-md bg-slate-100 text-primary shadow-sm">
                            <span className="material-symbols-outlined text-[20px]">grid_view</span>
                        </button>
                        <button className="p-1.5 rounded-md hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">view_list</span>
                        </button>
                    </div>
                </div>

                {/* Smart Collections */}
                <section>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">auto_awesome</span>
                        Coleções Inteligentes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SMART_ALBUMS.map((album) => (
                            <div key={album.id} className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                                <div className="h-44 relative bg-slate-50 overflow-hidden">
                                    {/* Smart Album Cover Logic */}
                                    {album.smartType === 'people' && album.previewImages ? (
                                        <div className="h-full w-full grid grid-cols-2 gap-0.5">
                                            {album.previewImages.map((img, i) => (
                                                 <div key={i} className="bg-cover bg-center" style={{ backgroundImage: `url('${img}')` }}></div>
                                            ))}
                                             <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors"></div>
                                        </div>
                                    ) : (
                                        <div 
                                            className="h-full w-full bg-cover bg-center" 
                                            style={{ backgroundImage: `url('${album.coverUrl}')` }}
                                        >
                                             {/* Overlays for specific smart types */}
                                             {album.smartType === 'places' && (
                                                 <>
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                                                        <span className="material-symbols-outlined text-white text-[20px] drop-shadow-md">location_on</span>
                                                        <span className="text-white text-xs font-bold drop-shadow-md bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">15 Locais</span>
                                                    </div>
                                                 </>
                                             )}
                                             {['favorites', 'recent'].includes(album.smartType || '') && (
                                                 <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/5 transition-colors">
                                                     <span className={`material-symbols-outlined text-white text-[48px] drop-shadow-lg scale-90 group-hover:scale-110 transition-transform`}>
                                                        {album.smartType === 'favorites' ? 'favorite' : 'schedule'}
                                                     </span>
                                                 </div>
                                             )}
                                        </div>
                                    )}
                                </div>
                                <div className="p-5">
                                    <h4 className="font-bold text-slate-900 text-lg">{album.title}</h4>
                                    <p className="text-sm text-slate-500 font-medium">
                                        {album.smartType === 'people' ? '42 Pessoas' : 
                                         album.smartType === 'places' ? 'Visualizar no Mapa' : 
                                         album.smartType === 'recent' ? 'Últimos 30 Dias' : 
                                         `${album.count} Itens`}
                                    </p>
                                </div>
                                {album.smartType === 'people' && (
                                    <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-md rounded-full p-2 text-primary shadow-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                                        <span className="material-symbols-outlined text-[20px]">face</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <div className="h-px bg-slate-200 w-full"></div>

                {/* User Albums */}
                <section>
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Meus Álbuns</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                        {USER_ALBUMS.map((album) => (
                             <div key={album.id} className="group flex flex-col bg-white rounded-2xl p-3 shadow-soft hover:shadow-soft-hover transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-1">
                                <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                                    <div 
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                                        style={{ backgroundImage: `url('${album.coverUrl}')` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-300">
                                        <button className="size-9 flex items-center justify-center bg-white/90 backdrop-blur-md rounded-full text-slate-700 hover:bg-primary hover:text-white transition-colors shadow-sm">
                                            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                                        </button>
                                        <button className="size-9 flex items-center justify-center bg-white/90 backdrop-blur-md rounded-full text-slate-700 hover:bg-primary hover:text-white transition-colors shadow-sm">
                                            <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-4 px-1 pb-1">
                                    <h4 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-primary transition-colors">{album.title}</h4>
                                    <p className="text-sm text-slate-500 mt-1 font-medium">{album.count} itens</p>
                                </div>
                             </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Albums;
