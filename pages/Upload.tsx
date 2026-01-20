/**
 * Página de Upload
 * Interface para enviar fotos e vídeos para a biblioteca
 */
import React, { useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useUpload, ArquivoUpload } from '@/hooks/useUpload';

const Upload: React.FC = () => {
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);
    const {
        arquivos,
        enviando,
        adicionarArquivos,
        removerArquivo,
        iniciarUpload,
        limparConcluidos
    } = useUpload();

    /**
     * Abre o seletor de arquivos
     */
    const handleBrowseClick = () => {
        inputRef.current?.click();
    };

    /**
     * Processa arquivos selecionados
     * O upload inicia automaticamente via useEffect no hook
     */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            adicionarArquivos(e.target.files);
        }
    };

    /**
     * Processa arquivos arrastados
     * O upload inicia automaticamente via useEffect no hook
     */
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files) {
            adicionarArquivos(e.dataTransfer.files);
        }
    }, [adicionarArquivos]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
    }, []);

    /**
     * Calcula estatísticas de upload
     */
    const pendentes = arquivos.filter(a => a.status === 'pending').length;
    const enviandoItems = arquivos.filter(a => a.status === 'uploading').length;
    const concluidos = arquivos.filter(a => a.status === 'completed').length;
    const comErro = arquivos.filter(a => a.status === 'error').length;

    return (
        <div className="fixed inset-0 bg-background-light z-50 flex flex-col">
            <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 flex-shrink-0 z-10 shadow-sm">
                <div className="flex items-center gap-4">
                    <h2 className="text-slate-900 text-xl font-bold tracking-tight">Upload de Mídia</h2>
                    {arquivos.length > 0 && (
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                            {concluidos}/{arquivos.length}
                        </span>
                    )}
                </div>
                <button onClick={() => navigate(-1)} className="flex items-center justify-center size-9 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </header>

            {/* Input oculto para seleção de arquivos */}
            <input
                ref={inputRef}
                type="file"
                multiple
                accept="image/*,video/*"
                className="hidden"
                onChange={handleFileChange}
            />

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
                                    <option value="">Sem álbum (Biblioteca)</option>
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

                    {/* Área de Drop */}
                    <div
                        className="relative group"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                    >
                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-16 px-4 hover:border-primary/50 hover:bg-slate-100 transition-all cursor-pointer">
                            <div className="size-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform ring-1 ring-slate-200">
                                <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Arraste e solte seus arquivos aqui</h3>
                            <p className="text-slate-500 text-sm mb-6 text-center max-w-sm">
                                Suporte para arquivos JPG, PNG, HEIC, MP4 e MOV. Tamanho máximo de arquivo 2GB.
                            </p>
                            <Button size="lg" className="rounded-lg shadow-lg gap-2" onClick={handleBrowseClick}>
                                <span className="material-symbols-outlined text-[20px]">add_photo_alternate</span>
                                Procurar Arquivos
                            </Button>
                        </div>
                    </div>

                    {/* Lista de Uploads */}
                    {arquivos.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900">
                                    {enviandoItems > 0 ? `Enviando (${concluidos}/${arquivos.length})` :
                                        concluidos === arquivos.length ? 'Upload Concluído!' :
                                            `${arquivos.length} arquivo(s) na fila`}
                                </h3>
                                {concluidos > 0 && (
                                    <Button variant="ghost" size="sm" onClick={limparConcluidos}>
                                        Limpar concluídos
                                    </Button>
                                )}
                            </div>

                            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-sm">
                                {arquivos.map((arquivo) => (
                                    <ArquivoItem
                                        key={arquivo.id}
                                        arquivo={arquivo}
                                        onRemover={() => removerArquivo(arquivo.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 bg-white p-4 flex justify-end gap-3 flex-shrink-0 z-10">
                <Button variant="ghost" onClick={() => navigate(-1)} className="text-slate-600">
                    {arquivos.length > 0 ? 'Cancelar' : 'Voltar'}
                </Button>
                <Button
                    size="lg"
                    className="rounded-lg shadow-md"
                    onClick={() => navigate('/')}
                    disabled={enviando}
                >
                    {enviando ? 'Enviando...' : 'Concluído'}
                </Button>
            </div>
        </div>
    );
};

/**
 * Componente para exibir um arquivo na lista de uploads
 */
const ArquivoItem: React.FC<{ arquivo: ArquivoUpload; onRemover: () => void }> = ({ arquivo, onRemover }) => {
    return (
        <div className={`p-4 flex items-center gap-4 ${arquivo.status === 'error' ? 'bg-red-50/50' :
            arquivo.status === 'pending' ? 'opacity-60' : ''
            }`}>
            {/* Thumbnail */}
            <div
                className={`size-12 rounded-lg ${arquivo.status === 'error' ? 'bg-white' : 'bg-slate-100 bg-cover bg-center'
                    } flex-shrink-0 border border-slate-100 flex items-center justify-center text-slate-400`}
                style={arquivo.previewUrl ? { backgroundImage: `url('${arquivo.previewUrl}')` } : {}}
            >
                {!arquivo.previewUrl && <span className="material-symbols-outlined text-2xl">image</span>}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium text-slate-900 truncate">{arquivo.nome}</p>
                    {arquivo.status === 'uploading' && (
                        <span className="text-xs font-medium text-primary">{arquivo.progresso}%</span>
                    )}
                    {arquivo.status === 'completed' && (
                        <span className="flex items-center gap-1 text-xs font-bold text-green-500">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Concluído
                        </span>
                    )}
                    {arquivo.status === 'error' && (
                        <span className="flex items-center gap-1 text-xs font-bold text-red-500">
                            <span className="material-symbols-outlined text-sm">error</span>
                            Falhou
                        </span>
                    )}
                    {arquivo.status === 'pending' && (
                        <span className="text-xs font-medium text-slate-400">Aguardando</span>
                    )}
                </div>

                {(arquivo.status === 'uploading' || arquivo.status === 'pending') && (
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-300 ${arquivo.status === 'uploading' ? 'bg-primary' : 'bg-slate-300'
                                }`}
                            style={{ width: `${arquivo.progresso}%` }}
                        />
                    </div>
                )}

                <div className="flex justify-between mt-1">
                    {arquivo.status === 'error' ? (
                        <span className="text-xs text-red-400">{arquivo.erro}</span>
                    ) : (
                        <span className="text-xs text-slate-400">{arquivo.tamanho}</span>
                    )}
                </div>
            </div>

            {/* Action Button */}
            <button
                onClick={onRemover}
                className={`size-8 flex items-center justify-center rounded-full transition-colors ${arquivo.status === 'error' ? 'hover:bg-red-100 text-red-400' : 'hover:bg-slate-100 text-slate-400 hover:text-red-500'
                    }`}
            >
                <span className="material-symbols-outlined text-xl">
                    {arquivo.status === 'uploading' || arquivo.status === 'pending' ? 'cancel' :
                        arquivo.status === 'completed' ? 'delete' : 'refresh'}
                </span>
            </button>
        </div>
    );
};

export default Upload;
