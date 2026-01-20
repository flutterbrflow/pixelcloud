/**
 * Contexto de Autenticação
 * Gerencia estado do usuário logado e funções de login/logout
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
    Usuario,
    login as apiLogin,
    registrar as apiRegistrar,
    setToken,
    removeToken
} from '@/lib/api';

/**
 * Interface do contexto de autenticação
 */
interface AuthContextType {
    /** Usuário atualmente logado (null se não autenticado) */
    usuario: Usuario | null;
    /** Indica se está verificando autenticação */
    carregando: boolean;
    /** Indica se o usuário está autenticado */
    autenticado: boolean;
    /** Mensagem de erro da última operação */
    erro: string | null;
    /** Função para realizar login */
    login: (email: string, senha: string) => Promise<boolean>;
    /** Função para realizar registro */
    registrar: (nome: string, email: string, senha: string) => Promise<boolean>;
    /** Função para realizar logout */
    logout: () => void;
    /** Limpa mensagem de erro */
    limparErro: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Provider de autenticação
 * Envolve a aplicação para fornecer contexto de auth
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    // Verifica se há usuário salvo no localStorage ao iniciar
    useEffect(() => {
        const usuarioSalvo = localStorage.getItem('pixelcloud_usuario');
        const tokenSalvo = localStorage.getItem('pixelcloud_token');

        // Só restaura a sessão se ambos existirem
        if (usuarioSalvo && tokenSalvo) {
            try {
                setUsuario(JSON.parse(usuarioSalvo));
            } catch {
                localStorage.removeItem('pixelcloud_usuario');
                localStorage.removeItem('pixelcloud_token');
            }
        } else {
            // Se um existe mas o outro não, limpa ambos
            localStorage.removeItem('pixelcloud_usuario');
            localStorage.removeItem('pixelcloud_token');
        }
        setCarregando(false);
    }, []);

    /**
     * Realiza login com email e senha
     */
    const login = useCallback(async (email: string, senha: string): Promise<boolean> => {
        setCarregando(true);
        setErro(null);

        try {
            const resposta = await apiLogin(email, senha);

            if (resposta.sucesso && resposta.dados) {
                const { usuario, token } = resposta.dados;
                setToken(token);
                setUsuario(usuario);
                localStorage.setItem('pixelcloud_usuario', JSON.stringify(usuario));
                setCarregando(false);
                return true;
            } else {
                setErro(resposta.erro?.mensagem || 'Erro ao fazer login');
                setCarregando(false);
                return false;
            }
        } catch {
            setErro('Erro de conexão. Tente novamente.');
            setCarregando(false);
            return false;
        }
    }, []);

    /**
     * Registra novo usuário
     */
    const registrar = useCallback(async (
        nome: string,
        email: string,
        senha: string
    ): Promise<boolean> => {
        setCarregando(true);
        setErro(null);

        try {
            const resposta = await apiRegistrar(nome, email, senha);

            if (resposta.sucesso && resposta.dados) {
                const { usuario, token } = resposta.dados;
                setToken(token);
                setUsuario(usuario);
                localStorage.setItem('pixelcloud_usuario', JSON.stringify(usuario));
                setCarregando(false);
                return true;
            } else {
                setErro(resposta.erro?.mensagem || 'Erro ao criar conta');
                setCarregando(false);
                return false;
            }
        } catch {
            setErro('Erro de conexão. Tente novamente.');
            setCarregando(false);
            return false;
        }
    }, []);

    /**
     * Realiza logout do usuário
     */
    const logout = useCallback(() => {
        removeToken();
        setUsuario(null);
        localStorage.removeItem('pixelcloud_usuario');
    }, []);

    /**
     * Limpa mensagem de erro
     */
    const limparErro = useCallback(() => {
        setErro(null);
    }, []);

    const value: AuthContextType = {
        usuario,
        carregando,
        autenticado: !!usuario,
        erro,
        login,
        registrar,
        logout,
        limparErro,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Hook para usar o contexto de autenticação
 */
export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
}
