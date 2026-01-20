/**
 * Página de Login e Registro
 * Permite autenticação de usuários existentes e criação de novas contas
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';

/**
 * Login - Componente de autenticação
 * Alterna entre modos de login e registro
 */
const Login: React.FC = () => {
    /** Estado para alternar entre login e registro */
    const [isRegistering, setIsRegistering] = useState(false);

    /** Estados do formulário */
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [enviando, setEnviando] = useState(false);

    const navigate = useNavigate();
    const { login, registrar, autenticado, erro, limparErro, carregando } = useAuth();

    // Redireciona se já estiver autenticado
    useEffect(() => {
        if (autenticado && !carregando) {
            navigate('/');
        }
    }, [autenticado, carregando, navigate]);

    // Limpa erro ao trocar de modo
    useEffect(() => {
        limparErro();
    }, [isRegistering, limparErro]);

    /**
     * Processa o envio do formulário de autenticação
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setEnviando(true);

        let sucesso = false;
        if (isRegistering) {
            sucesso = await registrar(nome, email, senha);
        } else {
            sucesso = await login(email, senha);
        }

        setEnviando(false);
        if (sucesso) {
            navigate('/');
        }
    };

    return (
        <div className="flex h-screen w-full bg-white font-display">
            {/* Coluna esquerda: Formulário */}
            <div className="w-full lg:w-1/2 flex flex-col p-8 md:p-12 lg:p-16 justify-between overflow-y-auto">
                {/* Logo */}
                <div className="flex items-center gap-2 text-primary font-bold text-xl select-none">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                        <span className="material-symbols-outlined text-xl">photo_library</span>
                    </div>
                    PixelCloud
                </div>

                <div className="max-w-md w-full mx-auto my-auto py-10">
                    <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
                        {isRegistering ? 'Crie sua conta' : 'Bem-vindo de volta'}
                    </h1>
                    <p className="text-slate-500 mb-8 text-base">
                        {isRegistering
                            ? 'Comece a organizar suas memórias hoje mesmo.'
                            : 'Acesse sua biblioteca de fotos e álbuns inteligentes.'}
                    </p>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors font-semibold text-slate-700 text-sm">
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                            Google
                        </button>
                        <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors font-semibold text-slate-700 text-sm">
                            <span className="material-symbols-outlined text-xl">apple</span>
                            Apple
                        </button>
                    </div>

                    <div className="relative mb-8">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold tracking-wider">Ou continue com e-mail</span></div>
                    </div>

                    {/* Alerta de erro */}
                    {erro && (
                        <Alert variant="destructive" className="mb-4">
                            <AlertDescription>{erro}</AlertDescription>
                        </Alert>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        {isRegistering && (
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-semibold text-slate-700">Nome Completo</label>
                                <input
                                    type="text"
                                    placeholder="Seu nome"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-400"
                                    required
                                />
                            </div>
                        )}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold text-slate-700">E-mail</label>
                            <input
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-400"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold text-slate-700">Senha</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-400"
                                required
                                minLength={6}
                            />
                        </div>

                        {!isRegistering && (
                            <div className="flex justify-between items-center text-sm mt-1">
                                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                                    <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
                                    Lembrar de mim
                                </label>
                                <a href="#" className="text-primary font-bold hover:underline">Esqueceu a senha?</a>
                            </div>
                        )}

                        <Button type="submit" size="lg" className="w-full mt-2 rounded-lg shadow-lg">
                            {isRegistering ? 'Criar Conta' : 'Entrar na Plataforma'}
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-600">
                        {isRegistering ? 'Já tem uma conta?' : 'Não tem uma conta?'}
                        <Button
                            variant="link"
                            onClick={() => setIsRegistering(!isRegistering)}
                            className="ml-1 p-0 h-auto font-bold"
                        >
                            {isRegistering ? 'Fazer Login' : 'Cadastre-se grátis'}
                        </Button>
                    </p>
                </div>

                {/* Footer simple */}
                <div className="text-xs text-slate-400 text-center lg:text-left select-none">
                    © 2024 PixelCloud Inc. Todos os direitos reservados.
                </div>
            </div>

            {/* Right Column: Hero Image */}
            <div className="hidden lg:block w-1/2 bg-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6qtfmMQhEieRLJeg0ki-XYAxHXVDCrBHhYtSrf7DcToubR4LVz2tHPGBIJnEhBGuTJUHXvkcgYU-BYtRAJw1lUTY7sklFNnG50nNOQA8V3J73JqHJpUiCTrDNE49fUQssyPtO1MiFo-3pnnlcj_Ax9oP_NOPHDxnGB9S1r21_m6NVs4P0AOTX3PVapyQyCAvn5PeDPmEv-0Y_rHCHKyV-LKEx_QmvMYxhHwT8-ePvQC8LlSlWuFDqdIhfYOrRsUo-4p6S-vHQYGqX"
                        className="w-full h-full object-cover opacity-80"
                        alt="Paisagem inspiradora"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-16">
                    <div className="max-w-lg text-white">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold mb-6 text-white">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            Novas Coleções Inteligentes
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight">Capture momentos, guarde memórias.</h2>
                        <p className="text-lg text-white/80 font-medium leading-relaxed">
                            A plataforma mais segura e elegante para suas fotos e vídeos, com organização automática potencializada por IA.
                        </p>

                        <div className="flex items-center gap-4 mt-8">
                            <div className="flex -space-x-3">
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=1" alt="User" />
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=5" alt="User" />
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=8" alt="User" />
                                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 text-white text-xs font-bold flex items-center justify-center">+2k</div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-bold text-sm">Junte-se à comunidade</span>
                                <span className="text-white/60 text-xs">Fotógrafos e criadores visuais</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Login;
