import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_UPLOADS } from '../constants';

const Upload: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 bg-background-light z-50 flex flex-col">
             <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 flex-shrink-0 z-10 shadow-sm">
                <div className="flex items-center gap-4">
                    <h2 className="text-slate-900 text-xl font-bold tracking-tight">Upload de Mídia</h2>
                </div>
                <button onClick={() => navigate(-1)} className="flex items-center justify-center size-9 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-8">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Importar Fotos e Vídeos</h1>
                        <p className="text-slate-500 text-base">Adicione conteúdo à sua biblioteca e organize-o instantaneamente.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-end">
                        <label className="flex flex-col w-full sm:w-1/2 lg:w-1/3 gap-2">
                            <span className="text-sm font-medium text-slate-700">Álbum de Destino</span>
                            <div className="relative">
                                <select className="w-full h-11 bg-white border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent px-3 pr-10 appearance-none outline-none cursor-pointer">
                                    <option disabled value="">Selecione um álbum...</option>
                                    <option value="summer-2024">Férias de Verão 2024</option>
                                    <option value="family">Reunião de Família</option>
                                    <option value="create-new">+ Criar Novo Álbum</option>
                                </select>
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                    <span className="material-symbols-outlined">expand_more</span>
                                </span>
                            </div>
                        </label>
                    </div>

                    <div className="relative group">
                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-16 px-4 hover:border-primary/50 hover:bg-slate-100 transition-all cursor-pointer">
                            <div className="size-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform ring-1 ring-slate-200">
                                <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Arraste e solte seus arquivos aqui</h3>
                            <p className="text-slate-500 text-sm mb-6 text-center max-w-sm">
                                Suporte para arquivos JPG, PNG, HEIC, MP4 e MOV. Tamanho máximo de arquivo 5GB.
                            </p>
                            <button className="bg-primary hover:bg-primary/90 text-white font-medium text-sm px-6 py-2.5 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">add_photo_alternate</span>
                                Procurar Arquivos
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900">Enviando (3/4)</h3>
                            <span className="text-sm text-slate-500">24.5 MB de 102 MB</span>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-sm">
                            {MOCK_UPLOADS.map((file) => (
                                <div key={file.id} className={`p-4 flex items-center gap-4 ${file.status === 'error' ? 'bg-red-50/50' : file.status === 'pending' ? 'opacity-60' : ''}`}>
                                    {/* Thumbnail */}
                                    <div className={`size-12 rounded-lg ${file.status === 'error' ? 'bg-white' : 'bg-slate-100 bg-cover bg-center'} flex-shrink-0 border border-slate-100 flex items-center justify-center text-slate-400`} style={file.status !== 'error' ? { backgroundImage: `url('${file.previewUrl}')` } : {}}>
                                         {file.status === 'error' && <span className="material-symbols-outlined text-2xl">movie</span>}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                                            {file.status === 'uploading' && <span className="text-xs font-medium text-primary">{file.progress}%</span>}
                                            {file.status === 'completed' && (
                                                <span className="flex items-center gap-1 text-xs font-bold text-green-500">
                                                    <span className="material-symbols-outlined text-sm">check_circle</span>
                                                    Concluído
                                                </span>
                                            )}
                                            {file.status === 'error' && (
                                                <span className="flex items-center gap-1 text-xs font-bold text-red-500">
                                                    <span className="material-symbols-outlined text-sm">error</span>
                                                    Falhou
                                                </span>
                                            )}
                                            {file.status === 'pending' && <span className="text-xs font-medium text-slate-400">Aguardando</span>}
                                        </div>

                                        {file.status === 'uploading' && (
                                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${file.progress}%` }}></div>
                                            </div>
                                        )}
                                        {file.status === 'pending' && (
                                             <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-slate-400 rounded-full" style={{ width: `0%` }}></div>
                                            </div>
                                        )}

                                        <div className="flex justify-between mt-1">
                                            {file.status === 'error' ? (
                                                <span className="text-xs text-red-400">{file.errorMessage}</span>
                                            ) : (
                                                <span className="text-xs text-slate-400">{file.size}</span>
                                            )}
                                            {file.status === 'uploading' && <span className="text-xs text-slate-400">Enviando...</span>}
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <button className={`size-8 flex items-center justify-center rounded-full transition-colors ${file.status === 'error' ? 'hover:bg-red-100 text-red-400' : 'hover:bg-slate-100 text-slate-400 hover:text-red-500'}`}>
                                        <span className="material-symbols-outlined text-xl">
                                            {file.status === 'uploading' || file.status === 'pending' ? 'cancel' : 
                                             file.status === 'completed' ? 'delete' : 'refresh'}
                                        </span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-200 bg-white p-4 flex justify-end gap-3 flex-shrink-0 z-10">
                <button onClick={() => navigate(-1)} className="px-5 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm transition-colors">
                    Cancelar Tudo
                </button>
                <button onClick={() => navigate(-1)} className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium text-sm shadow-md transition-colors">
                    Concluído
                </button>
            </div>
        </div>
    );
};

export default Upload;
