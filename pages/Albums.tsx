/**
 * Página de Álbuns
 * Exibe coleções inteligentes e álbuns criados pelo usuário
 */
import React, { useEffect, useState } from 'react';
import { SMART_ALBUMS } from '../constants';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Album, listarAlbuns, criarAlbum } from '@/lib/api';

const Albums: React.FC = () => {
    // Estado para álbuns do usuário
    const [albuns, setAlbuns] = useState<Album[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [dialogoAberto, setDialogoAberto] = useState(false);
    const [novoTitulo, setNovoTitulo] = useState('');
    const [novaDescricao, setNovaDescricao] = useState('');
    const [criando, setCriando] = useState(false);

    // Carregar álbuns ao montar
    useEffect(() => {
        carregarAlbuns();
    }, []);

    const carregarAlbuns = async () => {
        setCarregando(true);
        const resposta = await listarAlbuns();
        if (resposta.sucesso && resposta.dados) {
            setAlbuns(resposta.dados.albuns);
        }
        setCarregando(false);
    };

    // Criar novo álbum
    const handleCriarAlbum = async () => {
        if (!novoTitulo.trim()) return;

        setCriando(true);
        const resposta = await criarAlbum(novoTitulo, novaDescricao);

        if (resposta.sucesso && resposta.dados) {
            setAlbuns([resposta.dados, ...albuns]);
            setNovoTitulo('');
            setNovaDescricao('');
            setDialogoAberto(false);
        }
        setCriando(false);
    };

    return (
        <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth">
            <div className="max-w-[1400px] mx-auto flex flex-col gap-8 pb-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight text-slate-900">Álbuns</h2>
                        <p className="text-slate-500 mt-1 text-base">Gerencie suas coleções e memórias</p>
                    </div>
                    <Dialog open={dialogoAberto} onOpenChange={setDialogoAberto}>
                        <DialogTrigger asChild>
                            <Button size="lg" className="rounded-lg shadow-lg gap-2">
                                <span className="material-symbols-outlined text-[20px]">add_circle</span>
                                Criar Novo Álbum
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Criar Novo Álbum</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="titulo">Título</Label>
                                    <Input
                                        id="titulo"
                                        placeholder="Nome do álbum"
                                        value={novoTitulo}
                                        onChange={(e) => setNovoTitulo(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="descricao">Descrição (opcional)</Label>
                                    <Input
                                        id="descricao"
                                        placeholder="Descrição do álbum"
                                        value={novaDescricao}
                                        onChange={(e) => setNovaDescricao(e.target.value)}
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setDialogoAberto(false)}>
                                    Cancelar
                                </Button>
                                <Button onClick={handleCriarAlbum} disabled={criando || !novoTitulo.trim()}>
                                    {criando ? 'Criando...' : 'Criar Álbum'}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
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
                                    <div
                                        className="h-full w-full bg-cover bg-center"
                                        style={{ backgroundImage: `url('${album.coverUrl}')` }}
                                    >
                                        {['favorites', 'recent'].includes(album.smartType || '') && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/5 transition-colors">
                                                <span className={`material-symbols-outlined text-white text-[48px] drop-shadow-lg scale-90 group-hover:scale-110 transition-transform`}>
                                                    {album.smartType === 'favorites' ? 'favorite' : 'schedule'}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h4 className="font-bold text-slate-900 text-lg">{album.title}</h4>
                                    <p className="text-sm text-slate-500 font-medium">{album.count} Itens</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="h-px bg-slate-200 w-full"></div>

                {/* User Albums */}
                <section>
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Meus Álbuns</h3>

                    {carregando ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="animate-pulse bg-slate-100 rounded-2xl h-64"></div>
                            ))}
                        </div>
                    ) : albuns.length === 0 ? (
                        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">photo_library</span>
                            <p className="text-slate-500 mb-4">Você ainda não tem álbuns</p>
                            <Button onClick={() => setDialogoAberto(true)}>
                                Criar primeiro álbum
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                            {albuns.map((album) => (
                                <div key={album.id} className="group flex flex-col bg-white rounded-2xl p-3 shadow-soft hover:shadow-soft-hover transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-1">
                                    <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                                        {album.coverUrl ? (
                                            <div
                                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                style={{ backgroundImage: `url('${album.coverUrl}')` }}
                                            ></div>
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                                                <span className="material-symbols-outlined text-6xl text-slate-300">photo_library</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-4 px-1 pb-1">
                                        <h4 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-primary transition-colors">{album.titulo}</h4>
                                        <p className="text-sm text-slate-500 mt-1 font-medium">{album.count} itens</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </div>
    );
};

export default Albums;
