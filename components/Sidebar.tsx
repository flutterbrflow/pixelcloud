/**
 * Componente de navegação lateral (Sidebar)
 * Exibe menu de navegação, categorias e indicador de armazenamento
 */
import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Sidebar - Barra lateral de navegação
 * Contém links para todas as seções principais da aplicação
 */
const Sidebar: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout, usuario } = useAuth();

    /**
     * Executa logout e redireciona para login
     */
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    /**
     * Verifica se uma rota está ativa
     * @param path - Caminho a ser verificado
     * @returns true se a rota atual corresponde ao caminho
     */
    const isActive = (path: string) => location.pathname === path;

    return (
        <aside className="w-64 flex flex-col h-full bg-surface-light border-r border-slate-200 shrink-0 z-20">
            {/* Logo e nome da aplicação */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                    <span className="material-symbols-outlined text-xl">photo_library</span>
                </div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">PixelCloud</h1>
            </div>

            {/* Menu de navegação */}
            <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-6">
                {/* Seção: Biblioteca */}
                <div className="flex flex-col gap-1">
                    <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Biblioteca</h3>
                    <Link to="/" className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${isActive('/') ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}>
                        <span className={`material-symbols-outlined ${isActive('/') ? 'fill-1' : ''}`}>image</span>
                        Todas as Fotos
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">movie</span>
                        Vídeos
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">favorite</span>
                        Favoritos
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">schedule</span>
                        Recentes
                    </a>
                </div>

                {/* Seção: Explorar */}
                <div className="flex flex-col gap-1">
                    <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Explorar</h3>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">person</span>
                        Pessoas
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">location_on</span>
                        Lugares
                    </a>
                    <Link to="/albums" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/albums') ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>
                        <span className={`material-symbols-outlined ${isActive('/albums') ? 'fill-1' : ''}`}>folder_open</span>
                        Álbuns
                    </Link>
                </div>

                {/* Seção: Ações */}
                <div className="flex flex-col gap-1 mt-auto">
                    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">delete</span>
                        Lixeira
                    </a>
                    <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-colors w-full text-left mt-2">
                        <span className="material-symbols-outlined">logout</span>
                        Sair
                    </button>
                </div>
            </div>

            {/* Indicador de armazenamento */}
            <div className="p-6 border-t border-slate-200">
                <div className="flex flex-col gap-3">
                    <div className="flex gap-6 justify-between items-center">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-lg">cloud</span>
                            <p className="text-sm font-medium text-slate-700">Armazenamento</p>
                        </div>
                        <p className="text-xs text-slate-500 font-medium">75%</p>
                    </div>
                    {/* Barra de progresso */}
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-primary h-1.5 rounded-full shadow-sm" style={{ width: '75%' }}></div>
                    </div>
                    <p className="text-xs text-slate-500">7,5 GB de 10 GB usados</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;