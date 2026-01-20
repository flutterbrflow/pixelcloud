import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Gallery from './pages/Gallery';
import MediaView from './pages/MediaView';
import Albums from './pages/Albums';
import Upload from './pages/Upload';
import Login from './pages/Login';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // MediaView and Upload take over the full screen or overlay
    const location = useLocation();
    
    // MediaView is a true fullscreen overlay that shouldn't render sidebar/header
    if (location.pathname.startsWith('/view')) {
        return <>{children}</>;
    }
    
    // Upload is an overlay but inside the app structure? 
    // In our previous design it was a full screen overlay.
    // If it's a route, let's keep it simple.

    return (
        <div className="flex h-screen w-full bg-background-light">
            <Sidebar />
            <div className="flex-1 flex flex-col h-full min-w-0 relative">
                {/* Conditionally render Header based on route */}
                {location.pathname !== '/upload' && <Header />}
                {children}
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <HashRouter>
            <Routes>
                {/* Public Route */}
                <Route path="/login" element={<Login />} />
                
                {/* Protected Routes */}
                <Route path="/*" element={
                    <MainLayout>
                        <Routes>
                            <Route path="/" element={<Gallery />} />
                            <Route path="/albums" element={<Albums />} />
                            <Route path="/upload" element={<Upload />} />
                            <Route path="/view/:id" element={<MediaView />} />
                            {/* Redirect unknown routes to gallery */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </MainLayout>
                } />
            </Routes>
        </HashRouter>
    );
};

export default App;
