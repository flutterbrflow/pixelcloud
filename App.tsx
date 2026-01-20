/**
 * Componente principal da aplicação PixelCloud
 * Gerencia o roteamento, autenticação e layout base da aplicação
 */
import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Gallery from './pages/Gallery';
import MediaView from './pages/MediaView';
import Albums from './pages/Albums';
import Upload from './pages/Upload';
import Login from './pages/Login';

/**
 * Componente de rota protegida
 * Redireciona para login se não autenticado
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { autenticado, carregando } = useAuth();

    // Mostra loading enquanto verifica autenticação
    if (carregando) {
        return (
            <div className="flex items-center justify-center h-screen bg-background-light">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-slate-500 text-sm">Carregando...</p>
                </div>
            </div>
        );
    }

    // Redireciona para login se não autenticado
    if (!autenticado) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

/**
 * Layout principal da aplicação
 * Renderiza a estrutura com Sidebar e Header para páginas protegidas
 * @param children - Conteúdo da página a ser renderizado
 */
const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();

    // MediaView usa tela cheia, não renderiza sidebar/header
    if (location.pathname.startsWith('/view')) {
        return <>{children}</>;
    }

    return (
        <div className="flex h-screen w-full bg-background-light">
            <Sidebar />
            <div className="flex-1 flex flex-col h-full min-w-0 relative">
                {/* Header é ocultado na página de upload */}
                {location.pathname !== '/upload' && <Header />}
                {children}
            </div>
        </div>
    );
};

/**
 * Componente raiz da aplicação
 * Define todas as rotas disponíveis no sistema
 */
const App: React.FC = () => {
    return (
        <AuthProvider>
            <HashRouter>
                <Routes>
                    {/* Rota pública - Autenticação */}
                    <Route path="/login" element={<Login />} />

                    {/* Rotas protegidas - Requerem autenticação */}
                    <Route path="/*" element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Routes>
                                    <Route path="/" element={<Gallery />} />
                                    <Route path="/albums" element={<Albums />} />
                                    <Route path="/upload" element={<Upload />} />
                                    <Route path="/view/:id" element={<MediaView />} />
                                    {/* Redireciona rotas desconhecidas para a galeria */}
                                    <Route path="*" element={<Navigate to="/" replace />} />
                                </Routes>
                            </MainLayout>
                        </ProtectedRoute>
                    } />
                </Routes>
            </HashRouter>
        </AuthProvider>
    );
};

export default App;
