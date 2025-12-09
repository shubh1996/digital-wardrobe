"use client";

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { WardrobeProvider } from '@/contexts/WardrobeContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from './Header';
import Navbar from './Navbar';
import AddItemModal from './AddItemModal';

const InnerLayout = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    // Modal State
    const [showAddModal, setShowAddModal] = useState(false);

    // Auth Protection
    useEffect(() => {
        if (!isAuthenticated && pathname !== '/login') {
            router.push('/login');
        }
    }, [isAuthenticated, pathname, router]);

    // If on login page, render only children (no layout shell)
    if (pathname === '/login') {
        return <>{children}</>;
    }

    // If not authenticated (and redirecting), show nothing or loading
    if (!isAuthenticated) return null;

    // --- Main App Logic ---

    const handleUploadClick = () => {
        setShowAddModal(true);
    };

    return (
        <>
            <Header />
            <main className="container">
                {children}
            </main>

            {/* Add Item Modal with Background Removal */}
            {showAddModal && (
                <AddItemModal onClose={() => setShowAddModal(false)} />
            )}

            <Navbar onUploadClick={handleUploadClick} />
        </>
    );
};

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <AuthProvider>
                <WardrobeProvider>
                    <InnerLayout>{children}</InnerLayout>
                </WardrobeProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
