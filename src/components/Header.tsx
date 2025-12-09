"use client";

import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './Header.module.css';

export default function Header() {
    const { theme, setTheme } = useTheme();
    const [showThemeMenu, setShowThemeMenu] = useState(false);

    const themes = [
        { id: 'dark', name: 'Dark', icon: '🌙', color: '#6366f1' },
        { id: 'light', name: 'Light', icon: '☀️', color: '#4f46e5' },
        { id: 'warm', name: 'Warm', icon: '🔥', color: '#f59e0b' },
        { id: 'cool', name: 'Cool', icon: '❄️', color: '#0ea5e9' },
    ];

    const currentTheme = themes.find(t => t.id === theme) || themes[0];

    return (
        <header className={`${styles.header} glass`}>
            <div className={styles.container}>
                <h1 className={styles.logo}>
                    Wardrobe<span className={styles.ai}>AI</span>
                </h1>

                <div className={styles.actions}>
                    <button
                        className={styles.themeButton}
                        onClick={() => setShowThemeMenu(!showThemeMenu)}
                    >
                        <span className={styles.themeIcon}>{currentTheme.icon}</span>
                    </button>

                    {showThemeMenu && (
                        <>
                            <div
                                className={styles.overlay}
                                onClick={() => setShowThemeMenu(false)}
                            />
                            <div className={styles.themeMenu}>
                                {themes.map((t) => (
                                    <button
                                        key={t.id}
                                        className={`${styles.themeOption} ${theme === t.id ? styles.active : ''}`}
                                        onClick={() => {
                                            setTheme(t.id as any);
                                            setShowThemeMenu(false);
                                        }}
                                    >
                                        <span className={styles.themeOptionIcon}>{t.icon}</span>
                                        <span>{t.name}</span>
                                        {theme === t.id && <span className={styles.check}>✓</span>}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    <button className={styles.profileButton}>
                        <div className={styles.avatar}>S</div>
                    </button>
                </div>
            </div>
        </header>
    );
}
