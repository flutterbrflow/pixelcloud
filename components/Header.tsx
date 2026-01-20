/**
 * Componente de cabeçalho da aplicação
 * Exibe barra de busca, controles de visualização, botão de upload e avatar do usuário
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { CURRENT_USER } from '../constants';
import { Button } from '@/components/ui/button';

/**
 * Header - Cabeçalho principal da aplicação
 * Renderizado em todas as páginas exceto Login e MediaView
 */
const Header: React.FC = () => {
    return (
        <header className="h-20 shrink-0 flex items-center justify-between px-8 bg-surface-light/80 backdrop-blur-md border-b border-slate-200 z-10">
            {/* Campo de busca */}
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                    </div>
                    <input
                        className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg leading-5 bg-slate-100 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm transition-all focus:bg-white focus:shadow-sm"
                        placeholder="Pesquisar fotos, lugares, datas..."
                        type="text"
                    />
                </div>
            </div>

            {/* Controles à direita */}
            <div className="flex items-center gap-4 ml-4">
                {/* Alternância de visualização em grade */}
                <div className="flex bg-slate-100 rounded-lg p-1 gap-1">
                    <Button variant="secondary" size="icon" className="h-8 w-8 bg-white shadow-sm text-primary">
                        <span className="material-symbols-outlined text-[20px]">grid_view</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-700">
                        <span className="material-symbols-outlined text-[20px]">view_comfy</span>
                    </Button>
                </div>

                {/* Botão de upload */}
                <Button asChild size="lg" className="rounded-lg shadow-lg">
                    <Link to="/upload" className="gap-2">
                        <span className="material-symbols-outlined text-[20px]">cloud_upload</span>
                        <span>Enviar</span>
                    </Link>
                </Button>

                {/* Avatar do usuário */}
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden ml-2 border-2 border-transparent hover:border-primary transition-colors cursor-pointer">
                    <img
                        alt="Retrato do perfil do usuário"
                        className="w-full h-full object-cover"
                        src={CURRENT_USER.avatar}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
