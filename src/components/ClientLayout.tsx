"use client";

import React, { useRef, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { WardrobeProvider, useWardrobe } from '@/contexts/WardrobeContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Header from './Header';
import Navbar from './Navbar';
import styles from './ClientLayout.module.css';

const InnerLayout = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useAuth();
    const { addItem, categories } = useWardrobe();
    const pathname = usePathname();
    const router = useRouter();

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Upload State
    const [pendingFile, setPendingFile] = useState<File | null>(null);
    const [cleaning, setCleaning] = useState(false);
    const [category, setCategory] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const [showCategoryInput, setShowCategoryInput] = useState(false);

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
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setPendingFile(file);
            startCleaningProcess();
        }
    };

    const startCleaningProcess = () => {
        setCleaning(true);
        // Simulate AI cleaning
        setTimeout(() => {
            setCleaning(false);
        }, 2000);
    };

    const handleConfirm = async () => {
        if (pendingFile) {
            const finalCategory = showCategoryInput ? newCategory : category;
            if (!finalCategory) {
                alert("Please select or enter a category");
                return;
            }
            await addItem(pendingFile, finalCategory);
            setPendingFile(null);
            setCategory('');
            setNewCategory('');
            setShowCategoryInput(false);
        }
    };

    return (
        <>
            <Header />
            <main className="container">
                {children}
            </main>

            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                style={{ display: 'none' }}
            />

            {/* Upload/Cleaning Modal */}
            {pendingFile && (
                <div className={styles.modalBackdrop}>
                    <div className={`${styles.modal} glass-panel`}>
                        {cleaning ? (
                            <div className={styles.cleaningState}>
                                <div className={styles.spinner}></div>
                                <p>AI is removing background...</p>
                            </div>
                        ) : (
                            <div className={styles.confirmState}>
                                <h3 className="text-h1" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Almost There!</h3>
                                <img src={URL.createObjectURL(pendingFile)} className={styles.previewImage} />

                                <div className={styles.formGroup}>
                                    <label>Categorize</label>
                                    {!showCategoryInput ? (
                                        <select
                                            value={category}
                                            onChange={(e) => {
                                                if (e.target.value === 'new') {
                                                    setShowCategoryInput(true);
                                                    setCategory('');
                                                } else {
                                                    setCategory(e.target.value);
                                                }
                                            }}
                                            className={styles.input}
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                            <option value="new">+ Create New Tag</option>
                                        </select>
                                    ) : (
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <input
                                                className={styles.input}
                                                placeholder="New Category Name"
                                                value={newCategory}
                                                onChange={e => setNewCategory(e.target.value)}
                                                autoFocus
                                            />
                                            <button
                                                className={styles.cancelBtn}
                                                onClick={() => setShowCategoryInput(false)}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className={styles.actions}>
                                    <button className={styles.cancelBtn} onClick={() => setPendingFile(null)}>Discard</button>
                                    <button className="glass-button" onClick={handleConfirm} style={{ flex: 1 }}>
                                        Add to Wardrobe
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Navbar onUploadClick={handleUploadClick} />
        </>
    );
};

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <WardrobeProvider>
                <InnerLayout>{children}</InnerLayout>
            </WardrobeProvider>
        </AuthProvider>
    );
}
